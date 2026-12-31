// Swaps the drawings for today's Amazon products when build.mjs has fresh ones. Prices are never shown past 24 hours.
const DAY = 24 * 36e5;
try {
  const res = await fetch('../../products.json', {cache: 'no-store'}), data = await res.json(), age = Date.now() - Date.parse(data.updated);
  const cap = +document.querySelector('main').dataset.cap;
  if (age < DAY) {
    let shown = 0;
    for (const card of document.querySelectorAll('article')) {
      const item = data.items.find(x => x.id === card.dataset.id);
      if (!item || item.price > cap || !item.url.startsWith('https://www.amazon.com/')) continue;
      const make = (tag, props) => Object.assign(document.createElement(tag), props);
      card.querySelector('.art').replaceChildren(make('img', {src: item.image, alt: item.title, loading: 'lazy'}), make('span', {className: 'price', textContent: '$' + item.price.toFixed(2)}));
      card.querySelector('h3').after(make('span', {className: 'real', textContent: item.title}));
      card.querySelector('.btn').href = item.url;
      shown++;
    }
    if (shown) {
      const when = new Date(data.updated).toLocaleString([], {month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short'});
      document.querySelector('#asof').textContent = `Amazon prices as of ${when}.`;
      document.querySelector('#legal').hidden = false;
      setTimeout(() => location.reload(), DAY - age);
    }
  }
} catch {} // the page is complete without live products
