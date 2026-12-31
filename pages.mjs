// Turns guides.js into plain HTML pages that search engines can read without running any script.
import {GIFTS, LIMIT} from './gifts.js';
import {GUIDES} from './guides.js';

const by = Object.fromEntries(GIFTS.map(g => [g.id, g])), FIELD = ['#ffb7d2', '#bfe3f5', '#ffd96a', '#ff9d7d', '#d3c6fa'];
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
const svg = (g, i) => `<svg viewBox="0 0 120 120" aria-hidden="true" style="background:${FIELD[i % 5]}">${g.art}</svg>`;
const icon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath fill='%23e02d1b' d='M3 11h26v18H3z'/%3E%3Cpath fill='%23ffd23f' d='M13 11h6v18h-6zM16 11C2 9 9-3 16 11 23-3 30 9 16 11'/%3E%3C/svg%3E";
// Budget guides cap their Amazon searches and live products at their own limit.
export const capOf = guide => +(guide.slug.match(/under-(\d+)$/)?.[1] ?? LIMIT);

export function related(guide, count = 6) {
  const mine = new Set(guide.picks.map(p => p[0]));
  return GUIDES.filter(g => g !== guide).map(g => [g.picks.filter(p => mine.has(p[0])).length, g])
    .sort((a, b) => b[0] - a[0]).slice(0, count).map(x => x[1]);
}

const shell = ({title, desc, url, home, root, body, data, script = ''}) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<title>${esc(title)} | MomGiftsUnder50</title>
<meta name="description" content="${esc(desc)}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="article"><meta property="og:url" content="${url}">
<link rel="icon" href="${icon}">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Figtree:wght@400;600;700&display=swap">
<link rel="stylesheet" href="${root}guide.css">
<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
</head><body>
<nav><a class="logo" href="${root}">MomGiftsUnder50</a><a href="${root}#find">Find a gift</a><a href="${root}guides/">Gift guides</a></nav>
${body}
<footer class="band"><p>As an Amazon Associate, MomGiftsUnder50.com earns from qualifying purchases.</p><p id="legal" hidden>Product prices and availability are accurate as of the date/time indicated and are subject to change. Any price and availability information displayed on Amazon.com at the time of purchase will apply to the purchase of this product.</p><p><a href="${root}">MomGiftsUnder50.com</a>. Call your mother.</p></footer>
${script}</body></html>
`;
const crumbs = (site, ...rest) => ({'@type': 'BreadcrumbList', itemListElement: [['Home', site], ['Gift guides', site + 'guides/'], ...rest]
  .map(([name, item], i) => ({'@type': 'ListItem', position: i + 1, name, item}))});
const tile = (g, i, to) => `<a class="tile" href="${to}"><span class="trio">${g.picks.slice(0, 3).map((p, n) => svg(by[p[0]], i + n)).join('')}</span><b>${esc(g.title)}</b></a>`;

export function guidePage(guide, site, tag) {
  const cap = capOf(guide), url = `${site}guides/${guide.slug}/`, root = '../../';
  const link = g => esc(`https://www.amazon.com/s?k=${encodeURIComponent(g.query)}&rh=p_36%3A-${cap * 100}${tag ? '&tag=' + encodeURIComponent(tag) : ''}`);
  return shell({title: guide.title, desc: guide.desc, url, root, script: `<script type="module" src="${root}guide.js"></script>\n`,
    data: {'@context': 'https://schema.org', '@graph': [crumbs(site, [guide.title, url]),
      {'@type': 'ItemList', name: guide.title, itemListElement: guide.picks.map(([id], i) => ({'@type': 'ListItem', position: i + 1, name: by[id].name}))}]},
    body: `<header class="band"><div><p><a href="${root}">Home</a> / <a href="../">Gift guides</a></p><h1>${esc(guide.title)}</h1><p class="intro">${esc(guide.intro)}</p></div>
<div class="pics">${guide.picks.slice(0, 4).map(([id], i) => svg(by[id], i)).join('')}</div></header>
<main data-cap="${cap}"><section class="band"><h2>${guide.picks.length} gifts we would pick</h2>
<p class="fine">We earn a commission if you buy through these links. These are ideas we like, not products we have tested, so check recent reviews before you order. <span id="asof"></span></p>
<div class="grid">${guide.picks.map(([id, why], i) => { const g = by[id]; return `<article data-id="${id}"><div class="art">${svg(g, i)}</div>
<h3>${esc(g.name)}</h3><p><b>Why it suits her:</b> ${esc(why)}</p><p><b>Make it better:</b> ${esc(g.tip)}</p><a class="btn" href="${link(g)}" target="_blank" rel="noopener sponsored" aria-label="Find it on Amazon: ${esc(g.name)}">Find it on Amazon</a></article>`; }).join('\n')}</div></section>
<section class="band asks"><h2>Before you choose</h2>${guide.asks.map(([q, a]) => `<div><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('')}</section>
<section class="band"><h2>More gift guides</h2><div class="tiles">${related(guide).map((g, i) => tile(g, i, `../${g.slug}/`)).join('')}</div></section></main>`});
}

export function guideIndex(site) {
  const title = 'Gift guides for every kind of mom';
  return shell({title, desc: `${GUIDES.length} short gift guides for moms, grandmas, mothers-in-law and more, with every gift $${LIMIT} or less.`, url: site + 'guides/', root: '../',
    data: {'@context': 'https://schema.org', '@graph': [crumbs(site)]},
    body: `<header class="band solo"><div><p><a href="../">Home</a></p><h1>${title}</h1><p class="intro">Pick the one that sounds like her. Every gift is usually $${LIMIT} or less.</p></div></header>
<main><section class="band"><div class="tiles">${GUIDES.map((g, i) => tile(g, i, `${g.slug}/`)).join('')}</div></section></main>`});
}

export const guideLinks = () => GUIDES.map(g => `<li><a href="guides/${g.slug}/">${esc(g.title.replace(/,? under \$50$/, ''))}</a></li>`).join('');
