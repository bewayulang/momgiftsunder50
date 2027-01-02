// Draws every pin in ../pins.json to ../img/<slug>.png (1000x1500). Needs Playwright: npm i --no-save playwright && npx playwright install chromium
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {GIFTS} from '../../gifts.js';
const {chromium}=createRequire(import.meta.url)('playwright');
const at=f=>fileURLToPath(new URL(f,import.meta.url)),json=f=>JSON.parse(fs.readFileSync(at(f)));
const G=Object.fromEntries(GIFTS.map(g=>[g.id,g])),MOMS=json('moms.json'),FIELD=['#ffb7d2','#bfe3f5','#ffd96a','#ff9d7d','#d3c6fa','#c9ecd0'];
const font=(n,f,w)=>`@font-face{font-family:${n};font-weight:${w};src:url(data:font/ttf;base64,${fs.readFileSync(at(f)).toString('base64')})}`;
const gift=id=>{if(!G[id])throw Error('Unknown gift: '+id);return G[id]};
const art=id=>`<svg viewBox="0 0 120 120">${gift(id).art}</svg>`;
const css=font('Bagel','bagel.ttf',400)+font('Fig','fig600.ttf',600)+font('Fig','fig700.ttf',700)+`
*{box-sizing:border-box;margin:0}body{width:1000px;height:1500px;overflow:hidden;color:#3a0a1e;font:600 34px/1.35 Fig;display:flex;flex-direction:column}
h1,.b{font-family:Bagel;font-weight:400;line-height:1.06;text-wrap:balance}
.box{border:8px solid #3a0a1e;border-radius:38px;box-shadow:11px 14px 0 #3a0a1e}
.foot{margin-top:auto;background:#3a0a1e;color:#fff;height:112px;flex:none;display:grid;place-items:center;font:400 42px Bagel}
.cta{background:#d92a18;color:#fff;border-radius:99px;padding:20px 44px;font:700 38px/1.15 Fig;text-align:center}
.bub{background:#fff;position:relative;text-align:center}.bub:after{content:"";position:absolute;left:50%;bottom:-31px;width:44px;height:44px;background:#fff;border:solid #3a0a1e;border-width:0 8px 8px 0;transform:translateX(-50%) rotate(45deg)}
svg{display:block}body>*{flex:none}`;
const T={
 translator:p=>`<body style="background:${p.bg}"><div style="padding:56px 64px 0;text-align:center"><div class="b" style="font-size:60px;margin-bottom:26px">${p.kicker}</div><div id="q" class="box bub b" style="font-size:86px;padding:36px 30px 40px">${p.quote}</div></div>
 <svg id="mom" viewBox="40 -6 360 346" style="width:560px;height:538px;margin:auto auto 0;flex:none">${MOMS[p.mood]}</svg>
 <div class="box" style="background:#ffd23f;margin:-24px 64px 0;padding:30px 40px 36px;position:relative;text-align:center"><div class="b" style="font-size:48px;margin-bottom:10px">What she means:</div><p style="font-size:38px;text-wrap:balance">${p.means}</p></div>
 <div class="cta" style="margin:36px auto 34px">${p.cta}</div>`,
 grid:p=>`<body style="background:${p.bg}"><h1 style="font-size:84px;padding:44px 56px 0;text-align:center">${p.headline.replace(/[\w’]+(-[\w’]+)+/g,'<span style="white-space:nowrap">$&</span>')}</h1>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:30px 34px;padding:32px 62px 0 56px">${p.gifts.map((id,i)=>`<div class="box" style="background:#fff;overflow:hidden;border-width:7px;border-radius:30px;box-shadow:8px 10px 0 #3a0a1e"><div style="background:${FIELD[i%6]};height:180px;display:grid;place-items:center;border-bottom:7px solid #3a0a1e"><svg viewBox="0 0 120 120" style="height:166px">${gift(id).art}</svg></div><div style="height:72px;display:grid;place-items:center;font:700 29px/1.1 Fig;text-align:center;padding:0 8px">${gift(id).name}</div></div>`).join('')}</div>
 <div style="display:flex;justify-content:center;align-items:center;gap:30px;margin:auto"><span class="b" style="font-size:50px">${p.badge}</span><span class="cta">${p.cta}</span></div>`,
 hero:p=>`<body style="background:${p.bg}"><h1 style="font-size:106px;padding:58px 56px 0;text-align:center">${p.headline.replace(/[\w’]+(-[\w’]+)+/g,'<span style="white-space:nowrap">$&</span>')}</h1>
 <div class="box bub b" style="font-size:84px;padding:20px 46px 24px;margin:36px auto 0;color:#d92a18;transform:rotate(-4deg)">${p.shout}</div>
 <svg viewBox="0 0 120 120" style="width:590px;height:0;flex:1 1 0;min-height:0;margin:30px auto 0">${gift(p.gift).art}</svg>
 <p style="font-size:38px;text-align:center;padding:18px 80px 0;text-wrap:balance">${p.caption}</p><div class="cta" style="margin:28px auto 34px">${p.cta}</div>`};
(async()=>{fs.mkdirSync(at('../img'),{recursive:true});const b=await chromium.launch(),pg=await b.newPage({viewport:{width:1000,height:1500}});let bad=0;
for(const p of json('../pins.json')){await pg.setContent(`<!doctype html><style>${css}</style>${T[p.template](p)}<div class="foot">MomGiftsUnder50.com</div>`);
 if(p.template==='translator')await pg.evaluate(a=>{document.querySelector('#mom g g').innerHTML=a},gift(p.gift).art);
 await pg.evaluate(()=>document.fonts.ready);

 // Shrink the headline or quote until it is at most 3 lines (2 for quotes) and the page fits.
 const h=await pg.evaluate(t=>{const e=document.querySelector('h1,#q'),max=t==='translator'?2:3;let s=parseFloat(getComputedStyle(e).fontSize);
  const lines=()=>{const r=document.createRange();r.selectNodeContents(e);return Math.round(r.getBoundingClientRect().height/(s*1.06))};
  while(s>56&&(lines()>max||e.scrollWidth>e.clientWidth||document.body.scrollHeight>1500)){s-=2;e.style.fontSize=s+'px'}
  const c=[...document.querySelectorAll('.cta')].at(-1).getBoundingClientRect(),f=document.querySelector('.foot').getBoundingClientRect();
  const a=document.querySelector('body>svg');
  return lines()>max||f.bottom>1501||c.bottom>f.top-20||(t==='hero'&&a.clientHeight<430)||[...document.querySelectorAll('h1,.box,.cta')].some(x=>x.scrollWidth>x.clientWidth+1)?9999:document.body.scrollHeight},p.template);if(h>1500||p.title.length>100||p.description.length>500){bad=1;console.error('CHECK',p.slug,{h,title:p.title.length,description:p.description.length})}
 await pg.screenshot({path:at(`../img/${p.slug}.png`)});}console.log('rendered',fs.readdirSync(at('../img')).length)
await b.close();process.exit(bad)})();
