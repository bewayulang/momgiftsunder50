// Fetches today's gifts from Amazon's Creators API and writes _site/. No dependencies; Node 20 or newer.
// Env: AMAZON_PARTNER_TAG (optional, replaces the built-in tag), AMAZON_CREDENTIAL_ID, AMAZON_CREDENTIAL_SECRET, AMAZON_CREDENTIAL_VERSION (default 3.1).
// Without credentials it still builds the site: affiliate search links, no prices.
import {readFile, writeFile, mkdir, copyFile} from 'node:fs/promises';

import {GIFTS, LIMIT} from './gifts.js';
import {GUIDES} from './guides.js';
import {guideIndex, guideLinks, guidePage} from './pages.mjs';
import {verifyTag, writePins} from './pins.mjs';

export const MIN = 20, PICK_FROM = 5;
const MARKET = 'www.amazon.com';
const TOKEN_URL = {
  '2.1': 'https://creatorsapi.auth.us-east-1.amazoncognito.com/oauth2/token',
  '3.1': 'https://api.amazon.com/auth/o2/token',
};
const RESOURCES = ['images.primary.large', 'itemInfo.title', 'offersV2.listings.price', 'offersV2.listings.availability',
  'offersV2.listings.condition', 'offersV2.listings.isBuyBoxWinner'];
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function post(fetcher, url, headers, body, pause) {
  for (let tries = 0; ; tries++) {
    let res, err;
    try { res = await fetcher(url, {method: 'POST', headers, body, signal: AbortSignal.timeout(20000)}); } catch (e) { err = e; }
    if (res?.ok) return res.json();
    const retry = err || res.status === 429 || res.status >= 500;
    if (retry && tries < 3) { await sleep(pause * 2 ** (tries + 1)); continue; }
    throw err ?? new Error(`${new URL(url).host} answered ${res.status}: ${(await res.text()).slice(0, 400)}`);
  }
}

async function authorize(fetcher, {id, secret, version}, pause) {
  const url = TOKEN_URL[version];
  if (!url) throw new Error(`Credential version ${version} is not a US one. Expected ${Object.keys(TOKEN_URL).join(' or ')}.`);
  const v3 = version.startsWith('3');
  const fields = {grant_type: 'client_credentials', client_id: id, client_secret: secret, scope: v3 ? 'creatorsapi::default' : 'creatorsapi/default'};
  const data = await post(fetcher, url, {'Content-Type': v3 ? 'application/json' : 'application/x-www-form-urlencoded'},
    v3 ? JSON.stringify(fields) : new URLSearchParams(fields).toString(), pause);
  if (!data.access_token) throw new Error('Amazon returned no access token');
  return `Bearer ${data.access_token}${v3 ? '' : `, Version ${version}`}`;
}

// Keeps an Amazon item only if it is on theme, new, in stock and within the price limit.
export function usable(item, theme) {
  const title = item.itemInfo?.title?.displayValue, image = item.images?.primary?.large?.url;
  const offers = item.offersV2?.listings ?? [], offer = offers.find(o => o.isBuyBoxWinner) ?? offers[0];
  const money = offer?.price?.money;
  if (!title || !image || !money || offer.violatesMAP) return null;
  if (money.currency !== 'USD' || !(money.amount > 0 && money.amount <= LIMIT)) return null;
  if (/out.?of.?stock|unavailable/i.test(offer.availability?.type ?? '')) return null;
  if (offer.condition?.value && !/^new$/i.test(offer.condition.value)) return null;
  if (!new RegExp(theme.must, 'i').test(title)) return null;
  if (!/^https:\/\/www\.amazon\.com\//.test(item.detailPageURL ?? '') || !/^https:\/\//.test(image)) return null;
  return {id: theme.id, asin: item.asin, title, price: money.amount, url: item.detailPageURL, image};
}

// The day number decides which product each gift idea shows, so the products change daily
// but both runs on the same day agree.
export async function fetchGifts({themes = GIFTS, creds, tag, now = new Date(), fetcher = fetch, pause = 1200, log = console.log}) {
  const day = Math.floor(now / 864e5), auth = await authorize(fetcher, creds, pause);
  const gifts = [], seen = new Set();
  for (let i = 0; i < themes.length; i++) {
    const theme = themes[i];
    if (i) await sleep(pause); // new accounts are limited to about one request a second
    let data;
    try {
      data = await post(fetcher, 'https://creatorsapi.amazon/catalog/v1/searchItems',
        {'Content-Type': 'application/json', Authorization: auth, 'x-marketplace': MARKET},
        JSON.stringify({keywords: theme.query, partnerTag: tag, itemCount: 10, maxPrice: LIMIT * 100, minReviewsRating: 4,
          condition: 'New', resources: RESOURCES}), pause);
    } catch (e) {
      if (/ (401|403):/.test(e.message)) throw e; // bad keys or lost access: every other call would fail too
      log(`${theme.id}: ${e.message}`); continue;
    }
    const found = (data.searchResult?.items ?? []).map(x => usable(x, theme)).filter(x => x && !seen.has(x.asin)).slice(0, PICK_FROM);
    if (!found.length) { log(`${theme.id}: nothing suitable today`); continue; }
    const gift = found[day % found.length];
    seen.add(gift.asin); gifts.push(gift);
  }
  if (gifts.length < MIN) throw new Error(`Only ${gifts.length} gifts found, need ${MIN}. Leaving the current site in place.`);
  return gifts;
}

// Amazon refuses accounts without enough recent sales. That is expected, not a fault: publish without prices
// and try again next run, so live products switch on by themselves once the account qualifies.
export async function giftsOrNone(options) {
  try { return await fetchGifts(options); } catch (e) {
    if (!/AssociateNotEligible/.test(e.message)) throw e;
    (options.log ?? console.log)('Keys are fine, but Amazon says this account is not eligible yet (10 qualifying sales in 30 days). Building without prices.');
    return [];
  }
}

// The address search engines should list. GitHub supplies the current one, so this follows the custom domain by itself.
export function forSearch(html, address, now = new Date()) {
  const home = 'https://momgiftsunder50.com/', url = address ? address.replace(/^http:/, 'https:').replace(/\/*$/, '/') : home;
  if (html.split(home).length < 3) throw new Error('index.html has lost its canonical or og:url tag');
  const pages = [url, `${url}guides/`, ...GUIDES.map(g => `${url}guides/${g.slug}/`)], today = now.toISOString().slice(0, 10);
  return {url, html: html.replaceAll(home, url),
    robots: `User-agent: *\nAllow: /\n\nSitemap: ${url}sitemap.xml\n`,
    sitemap: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p, i) => `  <url><loc>${p}</loc>${i ? '' : `<lastmod>${today}</lastmod>`}</url>`).join('\n')}\n</urlset>\n`};
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const e = process.env, tag = e.AMAZON_PARTNER_TAG?.trim() || 'jamoe9006-20';
  const creds = {id: e.AMAZON_CREDENTIAL_ID?.trim(), secret: e.AMAZON_CREDENTIAL_SECRET?.trim(), version: e.AMAZON_CREDENTIAL_VERSION?.trim() || '3.1'};
  let items = [];
  if (creds.id && creds.secret) {
    items = await giftsOrNone({creds, tag});
  } else console.log('No Amazon credentials yet: building without live products or prices.');
  await mkdir('_site', {recursive: true});
  // A plain list inside the page, for search engines and before the script runs. The page replaces it.
  const {url, html, robots, sitemap} = forSearch(await readFile('index.html', 'utf8'), e.SITE_URL?.trim()), slot = '<div id="grid" class="grid"></div>';
  const list = '<ul id="guidelist"></ul>';
  if (!html.includes(slot) || !html.includes(list)) throw new Error('index.html has lost its grid or guide list');
  await writeFile('_site/index.html', verifyTag(html).replace(list, () => list.replace('><', `>${guideLinks()}<`)).replace(slot, () => slot.replace('></div>', `>${GIFTS.map(g => `<div><h3>${g.name}</h3><p>${g.text}</p></div>`).join('')}</div>`)));
  for (const f of ['gifts.js', 'guide.js', 'guide.css']) await copyFile(f, `_site/${f}`);
  await mkdir('_site/guides', {recursive: true});
  await writeFile('_site/guides/index.html', guideIndex(url));
  for (const g of GUIDES) {
    await mkdir(`_site/guides/${g.slug}`, {recursive: true});
    await writeFile(`_site/guides/${g.slug}/index.html`, guidePage(g, url, tag));
  }
  const pins = await writePins('_site', url);
  await writeFile('_site/robots.txt', robots);
  await writeFile('_site/sitemap.xml', sitemap);
  await writeFile('_site/products.json', JSON.stringify({tag, updated: new Date().toISOString(), items}));
  console.log(`Built _site with ${items.length} live gifts and ${GUIDES.length} guides and ${pins} Pinterest pins.`);
}
