// Pinterest: releases the pins in pins/pins.json one a day, as one RSS feed per board. build.mjs calls writePins().
import {readFile, writeFile, mkdir, copyFile, stat} from 'node:fs/promises';

export const PINTEREST = {
  start: '2027-01-02', // first day of posting. null switches the pins off. Do not change it once pins are going out.
  verify: '',  // the content="..." value of the p:domain_verify tag Pinterest gives you
};
export const FEEDS = {
  'Gifts for Mom': 'gifts-for-mom', 'Mother’s Day Gift Ideas': 'mothers-day',
  'Funny Gifts for Mom': 'funny', 'Christmas Gifts for Mom': 'christmas',
};
const DAY = 864e5, HOLD = '09-15'; // Christmas pins wait for this date, then go out weekly
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);

// Gives every pin its release date. Each board's first pin goes out on day one, so every feed has something in it when you connect it.
export function schedule(pins, start) {
  const first = Date.parse(start + 'T00:00Z');
  if (!/^\d{4}-\d\d-\d\d$/.test(start) || Number.isNaN(first)) throw new Error(`PINTEREST.start must look like 2027-01-15, not ${start}`);
  const hold = Math.max(first, Date.parse(`${start.slice(0, 4)}-${HOLD}T00:00Z`)), boards = new Set();
  let day = 0, week = 0;
  return [...pins].sort((a, b) => a.order - b.order).map(p => {
    if (p.season !== 'any') return {...p, date: new Date(hold + 7 * DAY * week++)};
    if (!boards.has(p.board)) { boards.add(p.board); return {...p, date: new Date(first)}; }
    return {...p, date: new Date(first + DAY * ++day)};
  });
}

export const released = (pins, start, now = new Date()) => start ? schedule(pins, start).filter(p => p.date <= now) : [];

// pins: released pins of one board, each with the byte size of its image. Every item has its own link, since several pins share a guide.
export const feed = (board, pins, site) => `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>${esc(board)} | MomGiftsUnder50</title><link>${site}</link><description>${esc(board)}, all from MomGiftsUnder50.com</description>
${[...pins].sort((a, b) => b.date - a.date).map(p => `<item><title>${esc(p.title)}</title><link>${site}guides/${p.guide}/?pin=${p.slug}</link><guid isPermaLink="false">${p.slug}</guid><pubDate>${p.date.toUTCString()}</pubDate><description>${esc(p.description)}</description><enclosure url="${site}pins/${p.slug}.png" length="${p.size}" type="image/png"/></item>`).join('\n')}
</channel></rss>
`;

export const verifyTag = (html, code = PINTEREST.verify) => code ? html.replace('<meta name="viewport"', () => `<meta name="p:domain_verify" content="${esc(code)}">\n<meta name="viewport"`) : html;

// Copies only released images, so later pins are not on the site early.
export async function writePins(out, site, {start = PINTEREST.start, now = new Date()} = {}) {
  const due = released(JSON.parse(await readFile('pins/pins.json', 'utf8')), start, now);
  if (!due.length) return 0;
  await mkdir(`${out}/pins`, {recursive: true});
  for (const p of due) { const f = `pins/img/${p.slug}.png`; p.size = (await stat(f)).size; await copyFile(f, `${out}/pins/${p.slug}.png`); }
  for (const [board, name] of Object.entries(FEEDS)) {
    const mine = due.filter(p => p.board === board);
    if (mine.length) await writeFile(`${out}/pins/${name}.xml`, feed(board, mine, site));
  }
  return due.length;
}
