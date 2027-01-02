// Writes ../pins.json from the copy below plus gifts.js and guides.js. Run: node pins/tools/copy.mjs && node pins/tools/render.mjs
import {existsSync,readFileSync,writeFileSync} from 'node:fs';
import {GIFTS} from '../../gifts.js';
import {GUIDES} from '../../guides.js';
const GU=Object.fromEntries(GUIDES.map(g=>[g.slug,{desc:g.desc,n:g.picks.length,gifts:g.picks.map(p=>p[0])}])),G=Object.fromEntries(GIFTS.map(g=>[g.id,g]));
const M='Gifts for Mom',D='Mother’s Day Gift Ideas',F='Funny Gifts for Mom',X='Christmas Gifts for Mom';
// slug: [board, topic, grid headline, grid title, hero gift, hero headline, shout, hero title]
const C={
'mothers-day-gifts-under-50':[D,'Mother’s Day gifts','Mother’s Day gifts that beat last-minute flowers','Mother’s Day Gifts Under $50 That Beat Last-Minute Flowers','herb','Skip the bouquet. Give her one she can cook with.','Better than roses!','Mother’s Day Gift Idea: A Bouquet She Can Cook With'],
'first-mothers-day-gifts':[D,'first Mother’s Day gifts','Gifts for her first Mother’s Day','First Mother’s Day Gifts Under $50 for a Brand New Mom','eyemask','First Mother’s Day gifts that help her rest','Do not disturb.','First Mother’s Day Gifts That Actually Let Her Rest'],
'gifts-for-mom-who-wants-nothing':[M,'gifts for a mom who wants nothing','Small gifts for the mom who wants nothing','Small, Personal Gifts for the Mom Who Wants Nothing','recipe','She said nothing. She meant something small.','You shouldn’t have.','Mom Says She Wants Nothing? Try One of These Small Gifts'],
'funny-gifts-for-mom':[F,'funny gifts for mom','Funny gifts for mom that are simply, wonderfully odd','Funny Gifts for Mom Under $50: Goats, Ducks and Chicken Socks','goat','Funny gifts mom will actually keep','AAAAAH!','Funny Gifts for Mom She Will Actually Keep (Under $50)'],
'gifts-for-new-moms':[M,'gifts for new moms','Everyone brings something for the baby. Bring her these.','Gifts for New Moms Under $50 (Not for the Baby)','slippers','Gifts for the new mom, not the baby','Five more minutes.','New Mom Gifts That Are Just for Her, All Under $50'],
'gifts-for-grandma':[M,'gifts for Grandma','Gifts for Grandma that aren’t another ornament','Thoughtful Gifts for Grandma Under $50','journal','Gifts for Grandma that get her telling stories','Well, back then...','Gifts for Grandma That Get Her Telling Stories'],
'gifts-for-mother-in-law':[M,'mother-in-law gifts','Mother-in-law gifts that are hard to get wrong','Mother-in-Law Gifts Under $50 That Are Hard to Get Wrong','dish','Tasteful gifts for your mother-in-law','Oh, how lovely.','Tasteful Mother-in-Law Gift Ideas Under $50'],
'gifts-for-stepmom':[M,'gifts for a stepmom or bonus mom','Gifts for a stepmom or bonus mom','Gifts for a Stepmom or Bonus Mom Under $50','prop','Stepmom gifts that say enough, not too much','You remembered!','Warm, Low-Pressure Stepmom Gifts Under $50'],
'gifts-for-mom-who-has-everything':[M,'gifts for the mom who has everything','Gifts for the mom who has everything','Gifts for the Mom Who Has Everything, Under $50','board','She has everything. She doesn’t have this.','Oh, my heart!','A Gift for the Mom Who Has Everything: Her Family Recipe, Engraved'],
'long-distance-gifts-for-mom':[M,'long-distance gifts for mom','Gifts to mail a mom who lives far away','Long-Distance Gifts for Mom That Survive the Mail','duck','Mail her something worth calling about','Why are there ducks?','Gifts for a Mom Who Lives Far Away (Under $50)'],
'birthday-gifts-for-mom':[M,'birthday gifts for mom','Birthday gifts about her, not the house','Birthday Gifts for Mom Under $50 That Are All About Her','karaoke','Birthday gifts for the mom who knows every word','One more song!','Fun Birthday Gifts for Mom Under $50'],
'gifts-for-mom-under-25':[M,'gifts for mom under $25','Gifts for mom under $25 that don’t look it','Gifts for Mom Under $25 That Don’t Look Like It','butter','The good version of a small thing','Ooh, fancy.','Nice Gifts for Mom on a $25 Budget'],
'gifts-for-mom-under-15':[M,'gifts for mom under $15','Small gifts for mom under $15','Gifts for Mom Under $15 That Feel Bigger','mushroom','Gifts for mom under $15 with real charm','How cute is that?','Cute, Cheap Gifts for Mom Under $15'],
'gifts-for-moms-who-garden':[M,'gifts for moms who garden','Gifts for moms who garden','Gifts for Moms Who Garden, All Under $50','hori','The garden tool she’ll find reasons to carry','I can dig it!','Gardening Gifts for Mom: Start With a Hori Hori Knife'],
'gifts-for-moms-who-cook':[M,'gifts for moms who cook','Kitchen gifts for moms who love to cook','Kitchen Gifts for Moms Who Love to Cook (Under $50)','garlic','Gifts for the mom who never measures garlic','Smells amazing!','Cooking Gifts for Mom She Will Use, Not Just Display'],
'gifts-for-moms-who-read':[M,'gifts for moms who read','Gifts for moms who read (not another book)','Gifts for Moms Who Love to Read That Aren’t Books','necklight','Gifts for moms who read past bedtime','One more chapter.','Bookish Gifts for Mom Under $50'],
'gifts-for-crafty-moms':[M,'gifts for crafty moms','Gifts for crafty moms (not more yarn)','Gifts for Crafty Moms Under $50 (No Yarn Required)','embroidery','Craft kits for the mom who makes things','I made that!','Craft Kits for Mom: Easy Gift Ideas Under $50'],
'relaxing-gifts-for-mom':[M,'relaxing gifts for mom','Relaxing gifts for a tired mom','Relaxing Gifts for a Tired Mom, Under $50','foot','Give her an hour off and a warm foot soak','Ahhhh.','At-Home Spa Gifts for an Exhausted Mom'],
'gifts-for-moms-with-arthritis':[M,'gifts for moms with arthritis or sore hands','Gifts for moms with arthritis or sore hands','Gifts for Moms With Arthritis or Sore Hands','jar','Kind, practical gifts for sore hands','No twisting!','Easy-on-the-Hands Gifts for Mom Under $50'],
'sentimental-gifts-for-mom':[M,'sentimental gifts for mom','Sentimental gifts that earn the happy tears','Sentimental Gifts for Mom That Earn the Happy Tears','letters','The gift she’ll read twice and keep forever','I’m not crying.','Meaningful Gift for Mom: Fill-In Letters in Your Own Words'],
'clutter-free-gifts-for-mom':[M,'clutter-free gifts for mom','Clutter-free gifts that get used up','Clutter-Free Gifts for Mom That Get Used Up','steam','A gift that’s gone in a week, on purpose','Nothing to dust!','Consumable Gifts for Mom Who Doesn’t Want More Stuff'],
'practical-gifts-for-mom':[M,'practical gifts for mom','Practical gifts nicer than she’d buy herself','Practical Gifts for Mom That Are Nicer Than She’d Buy','tracker','Practical gifts for mom, no chores attached','Found my keys!','Useful Gifts for Mom Under $50 (No Chores Attached)'],
'weird-gifts-for-mom':[F,'weird gifts for mom','Weird gifts for moms who can take it','Weird Gifts for Mom Under $50','croissant','Oh honey... what is it?','It glows?!','The Strangest Gifts for Mom, Starting With a Glowing Croissant'],
'things-to-do-with-mom-gifts':[M,'gifts to do together with your mom','Gifts you and mom can do together','Gifts to Do Together With Your Mom (Under $50)','puzzle','For the mom who just wants to see you','Is this an edge piece?','Quality Time Gifts for Mom: Activities for Two'],
'gifts-for-moms-who-travel':[M,'gifts for moms who travel','Gifts for moms who travel','Travel Gifts for Mom Under $50','cubes','Gifts for the mom who’s always packing','Already packed!','Light, Packable Gifts for Moms Who Travel'],
'gifts-for-moms-who-love-coffee-and-tea':[M,'gifts for moms who love coffee or tea','Coffee and tea gifts that aren’t another mug','Gifts for Coffee and Tea Moms (Not Another Mug)','warmer','Gifts for the mom whose coffee is always cold','Still hot!','A Gift for the Mom Whose Coffee Always Goes Cold'],
'get-well-gifts-for-mom':[M,'get well gifts for mom','Get well gifts for a terrible patient','Get Well Gifts for Mom Under $50','blanket','Make resting look like her idea','I’m fine, really.','Cozy Get Well Gifts for a Mom Who Won’t Rest'],
'retirement-gifts-for-mom':[M,'retirement gifts for mom','Retirement gifts that start something new','Retirement Gifts for Mom Under $50','map','Retirement gifts for a mom with big plans','Where to next?','Retirement Gifts for a Mom Ready to Travel'],
'christmas-gifts-for-mom':[X,'Christmas gifts for mom','Christmas gifts she didn’t have to wrap herself','Christmas Gifts for Mom Under $50','pickle','Hide the pickle. Start a tradition.','Found it!','Funny Christmas Tradition for Mom: The Glass Pickle Ornament'],
'stocking-stuffers-for-mom':[X,'stocking stuffers for mom','Stocking stuffers for the mom who fills everyone else’s','Stocking Stuffers for Mom, Who Always Fills Everyone Else’s','scissors','Don’t let mom’s stocking be the empty one','Ooh, for me?','Small Stocking Stuffers for Mom She Will Really Use'],
};
// slug: [quote, meaning, mood, gift, title]
const TR={
'mothers-day-gifts-under-50':['Flowers are fine.','Flowers are lovely. Add one thing that is still around in June.','1','herb','Mom Says Flowers Are Fine? Mother’s Day Gifts to Add'],
'first-mothers-day-gifts':['The baby is my gift.','Sweet, and true. She would still like a rest and something just for her.','2','eyemask','What to Get Her for Her First Mother’s Day'],
'gifts-for-mom-who-wants-nothing':['Oh, don’t get me anything.','Get her something. Small, personal, and she will bring it up for years.','0','letters','What to Get a Mom Who Says She Wants Nothing (Under $50)'],
'clutter-free-gifts-for-mom':['I don’t need more stuff.','This one is true. Give her something that gets eaten, soaked in or grown.','1','seeds','Mom Doesn’t Need More Stuff? Give Her One of These'],
'relaxing-gifts-for-mom':['I’m fine. Just tired.','She is not fine. She needs an hour, a warm thing and a closed door.','2','steam','Mom Says She’s Fine, Just Tired? Gifts That Help Her Rest'],
'practical-gifts-for-mom':['Something useful.','She means it. She also wants it to be nicer than the one she would buy.','3','butter','Mom Asked for Something Useful? Nicer Everyday Gifts'],
'things-to-do-with-mom-gifts':['I just want to see you.','Bring a gift that needs two people, and then stay.','3','cards','Mom Just Wants to See You? Gifts That Need Two People'],
'weird-gifts-for-mom':['You know me. Surprise me!','A trap, but a fun one. Go odd and commit to it.','5','croissant','Mom Said Surprise Me? Odd Gifts to Commit To'],
'get-well-gifts-for-mom':['It’s just a little cold.','She should be lying down. Bring food, a blanket and zero errands.','2','blanket','Mom Won’t Admit She’s Sick? Get Well Gifts That Help'],
'long-distance-gifts-for-mom':['You don’t have to call.','Call. And mail her something strange enough to talk about.','0','duck','Gifts to Mail When Mom Says You Don’t Have to Call'],
'gifts-for-mom-who-has-everything':['I already have one.','She has three. Give her something that gets eaten, grown or written.','1','letters','Mom Already Has One? Gifts for the Mom Who Has Everything'],
'gifts-for-new-moms':['We have all we need.','For the baby, yes. Bring something that is just for her.','2','slippers','What New Moms Really Want: Gifts Just for Her'],
'gifts-for-mother-in-law':['Oh, you shouldn’t have.','You should have. Keep it tasteful, useful and free of screaming goats.','0','butter','What to Get a Mother-in-Law Who Says You Shouldn’t Have'],
'birthday-gifts-for-mom':['It’s just another birthday.','It is her day, not Mother’s Day. Get something about what she likes.','0','nook','Mom Says It’s Just Another Birthday? Gift Ideas Under $50'],
'stocking-stuffers-for-mom':['I did all the stockings.','Hers is the empty one. Start there.','0','dish','The Stocking Mom Forgot Is Hers: Stuffers Under $50'],
};
const BG=['#ffd23f','#ff9ec4','#bfe3f5','#d3c6fa','#c9ecd0'],HB=['#c9ecd0','#bfe3f5','#ffd96a','#ffb7d2','#d3c6fa'];
// Pale drawings that would vanish on a similar background get a fixed one.
const FIX={croissant:'#d3c6fa',board:'#bfe3f5',letters:'#bfe3f5',butter:'#ffb7d2',dish:'#c9ecd0',herb:'#ffd96a',hori:'#ffd96a',necklight:'#d3c6fa',slippers:'#ffd96a',goat:'#bfe3f5',duck:'#bfe3f5',garlic:'#ffd96a',blanket:'#ffd96a',cubes:'#ffd96a',steam:'#d3c6fa',warmer:'#ffb7d2',foot:'#ffd96a',eyemask:'#ffb7d2',pickle:'#ffb7d2'};
const SAY={five:'a five-year one-line-a-day journal',letters:'a fill-in “Letters to my mom” book',journal:'a “Tell me your story” journal',duck:'a hundred tiny ducks',nessie:'a Loch Ness ladle',butter:'a French butter crock',wine:'a glass that holds a whole bottle',paint:'a paint-by-numbers kit',scissors:'five-blade herb scissors',oyster:'a grow-your-own mushroom kit'};
const nm=id=>{if(SAY[id])return SAY[id];const n=G[id].name.toLowerCase();return /s$/.test(n)?n:(/^[aeiou]/.test(n)?'an ':'a ')+n};
const list=a=>a.slice(0,-1).map(nm).join('; ').replace(/; /g,', ')+' and '+nm(a.at(-1));
const money=s=>s==='gifts-for-mom-under-15'?'$15':s==='gifts-for-mom-under-25'?'$25':'$50';
const GRID={'mothers-day-gifts-under-50':['herb','journal','feeder','foot','prop','goat']};
const who=s=>s==='gifts-for-mother-in-law'?'your mother-in-law':/new-moms|first-/.test(s)?'a new mom':'mom';
const kinds={translator:[],grid:[],hero:[]};
Object.entries(C).forEach(([s,[board,topic,gh,gt,hg,hh,shout,ht]],i)=>{const g=GU[s],six=GRID[s]||g.gifts.slice(0,6),$=money(s),link=`https://momgiftsunder50.com/guides/${s}/`,base={guide:s,link,board,season:board===X?'hold-until-september':'any'};
 const need=id=>{if(!g.gifts.includes(id))throw Error(`${id} is not in ${s}`);return id};six.forEach(need);
 const usually=$==='$50'?'All under $50':`Usually ${$} or less`;
 kinds.grid.push({slug:s+'-grid',template:'grid',...base,bg:BG[i%5],headline:gh,gifts:six,badge:usually,cta:`See all ${g.n} picks`,title:gt,
  description:`${g.desc} Ideas include ${list(six.slice(0,4))}. Each of the ${g.n} picks comes with a tip for making it better.`,
  alt:`Grid of six illustrated ${topic}: ${list(six)}.`});
 kinds.hero.push({slug:s+'-'+hg,template:'hero',...base,bg:FIX[hg]||HB[i%5],headline:hh,gift:need(hg),shout,caption:G[hg].text,cta:`${g.n} ${$==='$50'?'gifts under $50':'small gifts to see'}`,title:ht,
  description:`${G[hg].name}: ${G[hg].text[0]+G[hg].text.slice(1)} See it with ${g.n-1} more ${topic}${/\$/.test(topic)?'':', all under $50'}, including ${list(g.gifts.filter(x=>x!==hg).slice(-3))}.`,
  alt:`Illustration of ${nm(hg)} with a speech bubble reading “${shout}” under the headline “${hh}”`});
 if(TR[s]){const [q,means,mood,gift,title]=TR[s];kinds.translator.push({slug:s+'-translator',template:'translator',...base,bg:['#ff9ec4','#bfe3f5','#d3c6fa'][kinds.translator.length%3],kicker:`When ${who(s)} says`,quote:`“${q}”`,means,mood,gift:need(gift),cta:`See ${g.n} gift ideas`,title,
  description:`When ${who(s)} says “${q.replace(/\.$/,'')}${/[!?]$/.test(q)?'':','}” here is what she means: ${means} See ${g.n} ${topic}, all under $50, such as ${list(g.gifts.filter(x=>x!==gift).slice(1,4))}.`,
  alt:`Illustration of a woman in red glasses saying “${q}” with a yellow box translating what she means: ${means}`})}});
// Mix the styles so the same guide never appears back to back; seasonal pins go last.
const sets=[kinds.hero,kinds.grid.slice(10).concat(kinds.grid.slice(0,10)),kinds.translator],all=[];
// Mother's Day pins lead the queue, spaced out with other guides.
const queue=sets.flat(),md=queue.filter(p=>p.board===D),xm=queue.filter(p=>p.board===X);
const rest=[];for(let i=0;i<30;i++)[sets[0][i],sets[1][i],i%2?sets[2][((i-1)/2+5)%15]:null].forEach(p=>p&&p.board!==D&&p.board!==X&&rest.push(p));
while(rest.length||md.length){if(md.length)all.push(md.shift());all.push(...rest.splice(0,3))}
all.push(...[0,1,2,3,4].map(i=>[xm.find(p=>/stuffers.*scissors/.test(p.slug)),xm.find(p=>/christmas.*pickle/.test(p.slug)),xm.find(p=>/stuffers.*grid/.test(p.slug)),xm.find(p=>/christmas.*grid/.test(p.slug)),xm.find(p=>/stuffers.*translator/.test(p.slug))][i]));for(let i=1;i<68;i++)if(all[i].guide===all[i-1].guide){const c=(x,y)=>all[x].guide===all[y].guide;[all[i],all[i+1]]=[all[i+1],all[i]];if(c(i,i-1)||c(i+1,i+2))[all[i+1],all[i+3]]=[all[i+3],all[i+1]]}
// Pins already in pins.json keep their place in the queue; new ones join the end.
const FILE=new URL('../pins.json',import.meta.url),old=existsSync(FILE)?Object.fromEntries(JSON.parse(readFileSync(FILE)).map(p=>[p.slug,p.order])):{};
let next=Math.max(0,...Object.values(old));all.forEach(p=>p.order=old[p.slug]??++next);all.sort((a,b)=>a.order-b.order);
for(const k of ['title','slug','description']){const s=new Set(all.map(p=>p[k]));if(s.size!==all.length)throw Error('Duplicate '+k)}
writeFileSync(FILE,JSON.stringify(all,null,1));console.log(all.length,'pins',Object.entries(kinds).map(([k,v])=>k+' '+v.length).join(', '));
all.forEach((p,i)=>{if(i&&all[i-1].guide===p.guide)console.log('back to back',p.slug)});
