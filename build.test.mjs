import test from 'node:test';
import assert from 'node:assert/strict';
import {fetchGifts, forSearch, giftsOrNone, usable} from './build.mjs';
import {GIFTS as themes, FILTERS} from './gifts.js';
import {GUIDES} from './guides.js';
import {capOf, guidePage} from './pages.mjs';
import {existsSync, readFileSync} from 'node:fs';
import {FEEDS, PINTEREST, feed, released, schedule, verifyTag} from './pins.mjs';

const SHOW = themes.length;
const creds = {id: 'x', secret: 'y', version: '3.1'};
const item = (asin, title, amount = 19.99, extra = {}) => ({asin, detailPageURL: `https://www.amazon.com/dp/${asin}?tag=t-20`,
  itemInfo: {title: {displayValue: title}}, images: {primary: {large: {url: `https://m.media-amazon.com/images/${asin}.jpg`}}},
  offersV2: {listings: [{isBuyBoxWinner: true, price: {money: {amount, currency: 'USD'}}, ...extra}]}});
const amazon = (calls = [], edit = x => x) => async (url, o) => {
  calls.push({url, ...o});
  if (url.includes('token')) return Response.json({access_token: 'T'});
  const t = themes.find(t => t.query === JSON.parse(o.body).keywords), word = t.must.split('|')[0].replace('.', ' ');
  return edit(Response.json({searchResult: {items: [0, 1, 2, 3, 4, 5].map(n => item(t.id + n, `Nice ${word} ${n}`, 10 + n))}}), t);
};
const run = (day, fetcher) => fetchGifts({themes, creds, tag: 't-20', now: new Date(day + 'T12:00Z'), fetcher, pause: 0, log() {}});

test('themes are unique and complete', () => {
  assert.equal(new Set(themes.map(t => t.id)).size, themes.length);
  for (const t of themes) {
    new RegExp(t.must); assert.ok(t.query && t.text && t.tip && t.card && t.art && t.score >= 1 && t.score <= 10 && t.price <= 50);
    for (const k in FILTERS) for (const tag of t[k].split(' ')) assert.ok(FILTERS[k].tags[tag], `${t.id}: ${tag}`);
  }
});
test('rejects wrong, expensive, used, hidden-price and unavailable products', () => {
  const t = themes.find(t => t.id === 'goat');
  assert.ok(usable(item('A', 'Screaming Goat', 50), t));
  assert.equal(usable(item('A', 'Screaming Goat', 50.01), t), null);
  assert.equal(usable(item('A', 'Rubber chicken'), t), null);
  assert.equal(usable(item('A', 'Goat', 9, {violatesMAP: true}), t), null);
  assert.equal(usable(item('A', 'Goat', 9, {condition: {value: 'Used'}}), t), null);
  assert.equal(usable(item('A', 'Goat', 9, {availability: {type: 'OUT_OF_STOCK'}}), t), null);
  assert.equal(usable({asin: 'A'}, t), null);
});
test('sends the documented request', async () => {
  const calls = []; await run('2027-01-01', amazon(calls));
  assert.equal(calls[1].url, 'https://creatorsapi.amazon/catalog/v1/searchItems');
  assert.equal(calls[1].headers.Authorization, 'Bearer T');
  assert.equal(calls[1].headers['x-marketplace'], 'www.amazon.com');
  assert.equal(JSON.parse(calls[1].body).partnerTag, 't-20');
});
test('same gifts all day, different gifts the next day', async () => {
  const ids = async d => (await run(d, amazon())).map(g => g.asin);
  const a = await ids('2027-01-01'), b = await ids('2027-01-01'), c = await ids('2027-01-02');
  assert.equal(a.length, SHOW); assert.deepEqual(a, b);
  assert.equal(c.filter(x => a.includes(x)).length, 0);
});
test('survives throttling and one bad search, stops on lost access or too few gifts', async () => {
  let n = 0; const f = amazon();
  assert.equal((await run('2027-01-01', (u, o) => ++n === 3 ? new Response('', {status: 429}) : f(u, o))).length, SHOW);
  assert.equal((await run('2027-01-01', amazon([], (r, t) => t.id === 'goat' ? new Response('bad', {status: 400}) : r))).length, SHOW - 1);
  await assert.rejects(run('2027-01-01', amazon([], () => new Response('AssociateNotEligible', {status: 403}))), /403/);
  await assert.rejects(run('2027-01-01', amazon([], () => Response.json({}))), /Only 0 gifts/);
});
test('an account that is not eligible yet gets a site without prices, but bad keys still fail', async () => {
  const go = (status, reason) => giftsOrNone({themes, creds, tag: 't-20', pause: 0, log() {},
    fetcher: amazon([], () => Response.json({reason}, {status}))});
  assert.deepEqual(await go(403, 'AssociateNotEligible'), []);
  await assert.rejects(go(401, 'InvalidToken'), /401/);
});
test('search tags and sitemap use the address the site is really at', () => {
  const page = '<link href="https://momgiftsunder50.com/"><meta content="https://momgiftsunder50.com/">';
  const now = forSearch(page, 'https://someone.github.io/site');
  assert.ok(!now.html.includes('momgiftsunder50.com') && now.sitemap.includes('<loc>https://someone.github.io/site/</loc>'));
  assert.ok(forSearch(page, 'http://momgiftsunder50.com').robots.includes('https://momgiftsunder50.com/sitemap.xml'));
});
test('every guide is a distinct, complete page with working links', () => {
  const site = 'https://example.com/', slugs = new Set(GUIDES.map(g => g.slug)), whys = GUIDES.flatMap(g => g.picks.map(p => p[1]));
  assert.equal(slugs.size, GUIDES.length);
  assert.equal(new Set(GUIDES.map(g => g.title)).size, GUIDES.length);
  assert.equal(new Set(whys).size, whys.length, 'a reason is repeated');
  for (const g of GUIDES) {
    assert.ok(g.desc.length <= 160 && g.intro.length > 100 && g.picks.length >= 8, g.slug);
    for (const [id] of g.picks) assert.ok(themes.find(t => t.id === id)?.price <= capOf(g), `${g.slug}: ${id}`);
    const html = guidePage(g, site, 't-20');
    assert.equal(html.match(/<h1>/g).length, 1);
    assert.equal(html.match(/amazon\.com\/s\?[^"]*tag=t-20"/g).length, g.picks.length);
    assert.ok(html.includes(`rel="canonical" href="${site}guides/${g.slug}/"`) && !/undefined|\[object/.test(html), g.slug);
    for (const [, to] of html.matchAll(/href="\.\.\/([a-z0-9-]+)\/"/g)) assert.ok(slugs.has(to), to);
  }
});
const PINS = JSON.parse(readFileSync('pins/pins.json', 'utf8'));
test('every pin is complete, distinct and links to a real guide', () => {
  for (const k of ['slug', 'title', 'description', 'order']) assert.equal(new Set(PINS.map(p => p[k])).size, PINS.length, k);
  for (const p of PINS) {
    assert.ok(GUIDES.some(g => g.slug === p.guide) && FEEDS[p.board] && existsSync(`pins/img/${p.slug}.png`), p.slug);
    assert.ok(p.title.length <= 100 && p.description.length <= 500 && /^[a-z0-9-]+$/.test(p.slug), p.slug);
  }
});
test('pins stay off until a start date, then go out one a day, with Christmas held back', () => {
  const on = d => released(PINS, '2027-01-15', new Date(d + 'T09:17Z')), any = PINS.filter(p => p.season === 'any');
  assert.equal(released(PINS, null).length, 0);
  assert.equal(on('2027-01-14').length, 0);
  assert.equal(on('2027-01-15').length, new Set(any.map(p => p.board)).size);
  assert.equal(on('2027-01-20').length - on('2027-01-19').length, 1);
  assert.equal(on('2027-09-14').length, any.length);
  assert.equal(on('2027-12-01').length, PINS.length);
  assert.throws(() => schedule(PINS, 'Jan 15'));
  if (PINTEREST.start) schedule(PINS, PINTEREST.start);
});
test('feeds escape text and give each pin its own link', () => {
  const due = released(PINS, '2027-01-15', new Date('2028-01-01')).map(p => ({...p, size: 1})), xml = feed('A & B', due, 'https://example.com/');
  const links = [...xml.matchAll(/<item>.*?<link>(.*?)<\/link>/g)].map(m => m[1]);
  assert.equal(new Set(links).size, PINS.length);
  assert.ok(xml.includes('A &amp; B') && !/&(?!amp;|lt;|gt;|quot;)/.test(xml));
  assert.ok(verifyTag('<meta name="viewport">', 'abc').includes('p:domain_verify" content="abc"'));
});
