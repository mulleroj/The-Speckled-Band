import fs from 'node:fs';
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome',headless:true});
import {createServer} from 'node:http';
import {createRequestHandler} from './serve.mjs';
const server = createServer(createRequestHandler());
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port+'/';
fs.mkdirSync('artifacts/classroom',{recursive:true});
const widths={reading:1280,correct:1280,wrong:390,unsure:768};
for(const kind of process.argv.length>2?process.argv.slice(2):Object.keys(widths)){
const width=widths[kind],school=kind!=='reading';
const page=await browser.newPage({viewport:{width,height:860},deviceScaleFactor:width>900?0.65:1,reducedMotion:'reduce'});
page.setDefaultTimeout(12000);
const samples=[],issues=[],played=[],req=[],screens=new Set(),out='artifacts/classroom/'+kind;
page.on('pageerror',e=>issues.push(e.message));
page.on('request',r=>req.push(new URL(r.url()).pathname));
page.on('response',r=>{if(r.status()>=400)issues.push([r.status(),r.url()])});
const btn=name=>page.getByRole('button',{name,exact:typeof name==='string'}).click();
const link=name=>page.getByRole('link',{name}).click();
const wait=sel=>page.waitForSelector(sel);
const choice=n=>page.locator('.night-task .choice').nth(n).click();
const next=()=>page.locator('nav .action').click();
const select=(i,n)=>page.locator('select').nth(i).selectOption(String(n));
const getSave=()=>page.evaluate(()=>{
 const id=new URLSearchParams(location.search).get('attempt');
 const prefix=id?'baker-street.school.v1.speckled-band.'+id+'.work.':'';
 return Object.fromEntries(Object.keys(localStorage).filter(k=>k.startsWith(prefix+'baker-street')).map(k=>[k.slice(prefix.length),k.includes('last-chapter')?localStorage[k]:JSON.parse(localStorage[k])]));
});
const key='baker-street-save:v2:case.speckled-band';
const scenes=new Set();
async function snap(){
 await page.waitForTimeout(70);
 const row=await page.evaluate(async()=>{
  const q=s=>document.querySelector(s);
  const a=q('.night-stage img,img.scene-art');
  const art=a?.getAttribute('src')||q('.stage-art')?.style.getPropertyValue('--scene-art-bg');
  if(a)await a.decode();
  const chapter=new URLSearchParams(location.search).get('chapter');
  const caption=q('#panelTitle,.ch03-production__visual h2')?.innerText;
  const bbox=s=>q(s).getBoundingClientRect();
  const meta=bbox('.scene-top'),image=bbox('.stage-art'),heading=bbox('.scene-heading'),panel=bbox('.story-panel');
  const layoutOK=meta.top>=image.bottom-1&&meta.bottom<=panel.bottom+1
    &&(innerWidth>930 ? heading.top>=image.top-1 && heading.bottom<=image.bottom+1 && image.right<=panel.left+1 :
    heading.top>=image.bottom-1 && heading.bottom<=panel.top+1);
  return {chapter,caption,art,alt:a?.alt,layoutOK,subtitle:q('#stageSubtitle').textContent,teacher:q('[aria-pressed][class*="mini-btn"]')?.innerText,
    text:document.body.innerText,over:document.documentElement.scrollWidth-innerWidth,
    audio:Array.from(document.querySelectorAll('.audio-playback-control'),el=>el.getClientRects().length?el.dataset.audioMomentId:null).filter(Boolean)};
 });
 if(!row.layoutOK||!row.subtitle)issues.push(['caption',row.caption]);
 if(row.over>0)issues.push(['overflow',row.caption,row.over]);
 samples.push(row);
 const id=row.chapter+'-'+row.caption;
 if(!scenes.has(id)){
  scenes.add(id);
  console.log(width,id,row.audio.length,row.over);
  if([1,7,13,22,28,31].includes(scenes.size)){
   await page.screenshot({path:out+'-'+scenes.size+'.jpg',quality:89});
  }
 }
 if(row.audio.length&&!played.some(x=>x[0]===id)){
  const b=page.locator('.audio-playback-control').first();
  await b.click();
  await page.waitForFunction(()=>document.querySelector('.audio-playback-control').innerText==='Pause audio');
  played.push([id,row.audio[0]]);
  await b.click();
 }
}
async function completeChapterOne(page) {
  await snap();await page.getByRole('button',{name:'Begin the investigation'}).click();
  await snap();await page.getByRole('button',{name:/Who is she, Holmes/}).click();
  await snap();await page.getByRole('button',{name:'Look at the glove'}).click();
  await snap();await page.getByRole('button',{name:'Examine the left sleeve'}).click();
  await snap();await page.getByRole('button',{name:'Watch her expression'}).click();
  await snap();await page.getByRole('button',{name:'Make a deduction'}).click();
  await snap();await page.getByRole('button',{name:'Continue to Holmes’s question'}).click();
  await snap();await page.getByRole('button',{name:'She came by train and travelled along a muddy road.'}).click();
  await snap();await page.getByRole('button',{name:/Hear the visitor’s story/}).click();
  await snap();await page.getByRole('button',{name:/Did Julia notice anything unusual/}).click();
  await snap();await page.getByRole('button',{name:/Tell us about Stoke Moran/}).click();
  await snap();await page.getByRole('button',{name:/What happened to your sister/}).click();
  await snap();await page.getByRole('button',{name:/Did Julia notice anything unusual/}).click();
  await page.getByRole('button',{name:'Play Helen’s answer',exact:true}).click();await page.getByText('Helen’s answer is playing.').waitFor();
  await snap();await page.getByRole('button',{name:/What did Julia say\?/}).click();
  await snap();await page.getByRole('button',{name:/Continue to Chapter II/}).waitFor();
}

async function completeChapterTwo(page) {
  const expectScene = async number => assert.equal(await page.locator('#panelOverline').textContent(),`Chapter II · Scene ${number}/6`);
  await page.getByRole("button",{name:/You may take your time/}).waitFor();await expectScene(1);
  await snap();await page.getByRole('button',{name:/You may take your time/}).click();
  await snap();await page.getByRole('button',{name:/The marks prove/}).click();
  await snap();await page.getByRole('button',{name:/Five marks are visible/}).click();
  await snap();await page.getByRole('button',{name:/Continue/}).click();
  await expectScene(2);
  await snap();await page.getByRole('button',{name:/The whistle caused Julia/}).click();
  await snap();await page.getByRole('button',{name:/The whistle and her last words/}).click();
  await snap();await page.getByRole('button',{name:/Continue/}).click();
  await expectScene(3);
  await snap();await page.getByRole('button',{name:/Say nothing/}).click();
  await snap();await page.getByRole('button',{name:/After Roylott leaves/}).click();
  await expectScene(4);
  await snap();await page.getByRole('button',{name:/A strong man must/}).click();
  await snap();await page.getByRole('button',{name:/Roylott bent the poker here/}).click();
  await snap();await page.getByRole('button',{name:/Wait for Holmes/}).click();
  await expectScene(5);
  await snap();await page.getByRole('button',{name:/The will proves/}).click();
  await snap();await page.getByRole('button',{name:/A daughter’s marriage could reduce the income/}).click();
  await btn('Examine the blue sheet');
  await page.locator('.case-pages .ink-quote').nth(1).click();
  await btn('Keep this line');
  if(school)await page.locator('.case-pages textarea').nth(1).fill('Roylott may lose money, but the will cannot prove a crime.');
  await btn('Close notebook');
  console.log('II · amount');
  await snap();await page.getByRole('button',{name:/Continue/}).click();
  await expectScene(6);
  await snap();await page.getByRole('button',{name:/What can we observe for ourselves/}).click();
}


try{
 await page.goto(base);
 assert.deepEqual(await getSave(),{});
 if(school){
   await page.locator('#classroomBtn').focus();
   await page.keyboard.press('Enter');
   await page.locator('.school-window input').first().fill('ST-21');
   await page.screenshot({path:out+'-setup.jpg'});
   await Promise.all([page.waitForURL(/attempt=/),btn('Start a new school attempt')]);
   await wait('.school-active');
 }
 if(!school){
   await page.locator('#openBook').click();
   await page.waitForSelector('#visualStage.art-approved');
 }
 await completeChapterOne(page);
const journal=page.locator('.case-pages');
const pin=async i=>{
 await journal.locator('.ink-quote').nth(i).click();
 await journal.getByRole('button',{name:'Keep this line',exact:true}).click();
};
const closeBook=async()=>{await btn('Close notebook');await journal.waitFor({state:'detached'});};
const enterNote=async(text)=>{
 await journal.locator('textarea').nth(1).fill(text);
 await btn('Board');
 await journal.locator('.ink-board select').first().selectOption({index:1});
 assert(await journal.locator('.ink-linked').count());
 await closeBook();
};
await btn('Compare the three accounts');
for(const i of [0,1,2]){
 await journal.locator('select').nth(i).selectOption({index:[3,1,2][i]});
 await btn('Keep this line');
}
await enterNote('Someone may be calling.');
console.log('I · 3 reports');
 await btn(/Continue to Chapter II/);
 await completeChapterTwo(page);
 await snap();
 await btn(/Continue to Chapter III/);
 await wait('.ch03-production');
 await snap();
 await btn('Continue to the house');
 await snap();
 await btn(/stay with you/i);
 await snap();
 await btn(/I can see scaffolding/i);
 await snap();
 await btn('Continue');
 await snap();
 await btn('Continue to the shutter test');
 await snap();
 const pins=page.locator('.field-pin');
 await pins.nth(1).click();
 await page.reload();await pins.first().waitFor();
 assert.equal(await pins.nth(1).innerText(),'Julia');
 await pins.nth(2).click();await pins.first().click();
 await btn('Check my map');
 await btn('Return to the story');
if(await page.getByRole('button',{name:'Find the evidence',exact:true}).count()){
 await btn('Find the evidence');
 await page.locator('[data-quote="ch03.s04.holmes.no-wire"]').click();
 await btn('Keep this line');await btn('My notes');
 assert.equal(await page.getByLabel('I thought …').inputValue(),'It calls someone.');
 await page.getByLabel('Now I think …').fill('The rope may not ring a bell.');
 await btn('My board');
 await page.locator('.ink-board select').selectOption({index:1});
 await btn('Close');
 console.log('notebook used');
}
 await snap();await btn('Continue');
 await snap();
 await btn('Note my first idea');
await page.getByLabel('I thought …').fill('It calls someone.');
await btn('Close');
await btn('Near the pillow');
 await btn('High on the right wall');
 await btn(/As Helen's belief/i);
 await btn('Return to the story');
if(await page.getByRole('button',{name:'Find the evidence',exact:true}).count()){
 await btn('Find the evidence');
 await page.locator('[data-quote="ch03.s04.holmes.no-wire"]').click();
 await btn('Keep this line');await btn('My notes');
 assert.equal(await page.getByLabel('I thought …').inputValue(),'It calls someone.');
 await page.getByLabel('Now I think …').fill('The rope may not ring a bell.');
 await btn('My board');
 await page.locator('.ink-board select').selectOption({index:1});
 await btn('Close');
 console.log('notebook used');
}
 await snap();await btn('Continue');
 await snap();
 for(const name of ['Continue to the saucer','Continue to the chair','Continue to the lash','Helen told me','I can see it','Still a question','I can see it','Return to the story']){
  await btn(name);await snap();
 }
 await btn('Check Helen’s memory');await pin(1);if(school)await journal.locator('textarea').nth(3).fill('What is inside the safe today?');
 await enterNote('Helen saw papers years ago. Today Watson sees a saucer on the closed safe.');await btn('Continue');await snap();
 await btn('Write a letter to myself');
 await journal.locator('textarea').first().fill('A lamp in the middle window.');
 await btn('Seal my letter');await closeBook();
 await btn(/How will we know when Helen is ready/i);await snap();
 await btn('Continue');await snap();
 const hist=(await getSave())[key].chapters;
 console.log('evidence',Object.entries(hist).map(([k,v])=>[k,v.completed,v.clues?.length]));
 for(const c of ['ch01','ch02','ch03'])assert(hist[c].completed);
 await link(/Continue to Chapter IV/);
 await wait('.night-stage img');
 for(const [i,choices] of [[1],[0],[],[2],[1,2,0],[1],[2]].entries()){
  await snap();
  for(const n of choices)await choice(n);
  if(i===2){
   await btn('Check the signal');
   assert.match(await journal.innerText(),/A lamp in the middle window/);await closeBook();
  }
  if(i===5){
   await btn('Compare the sounds');await pin(1);await pin(2);
   await journal.locator('textarea').nth(3).fill('What did Watson miss?');
   await enterNote('Someone may be calling an animal. I heard a whistle but could not see its cause.');
  }
  if(i===4){await page.reload();await wait('nav .action');}
  await next();
 }
 await snap();
 await link(/Continue to Chapter V/);
 await wait('.choice');
 await snap();
 await btn('Case File 0 this chapter');
 assert.equal(await page.locator('#caseDialog [data-record-id]').count(),18);
 await page.getByRole('tab',{name:'Evidence Board'}).click();
 assert.equal(await page.locator('#evidenceBoard [data-evidence-id]').count(),18);
 assert.doesNotMatch(await page.locator('#caseDialog').textContent(),/snake|adder|bitten|Roylott is dead/i);
 console.log('Case File',await page.locator('dialog details p').count(),await page.locator('dialog [data-evidence-id]').count());
 await page.keyboard.press('Escape');
 for(const n of [1,3,0,2])await choice(n);
 await next();await snap();
 if(!school){
   await btn('Add my investigation report');await journal.locator('textarea').first().fill('Reading Mode test');await closeBook();
   for(const [j,n] of [3,1,2].entries())await select(j,n);
   await next();await next();
   await wait('[data-content-id="ch05.s03.narrator.01"]');await snap();
   await next();await snap();await next();await snap();
   await btn('Review my account');await btn('Edit my account');await select(0,0);await btn('Submit my account');
   await page.reload();await wait('nav .action');
   assert.equal((await getSave())['baker-street.case01.ch05.v1.linked'].answers[0],0);
 }else{
   const first=kind==='correct'?0:kind==='wrong'?1:3;
   const own=[
     'I think Roylott sent a snake through the opening to hurt Helen.',
     'I think someone entered through the window while Helen was away.',
     'I cannot choose yet. We heard a sound but did not see its cause.'
   ][kind==='correct'?0:kind==='wrong'?1:2];
   const explanation=kind==='wrong'?'The mud shows that the path was wet. Someone could have left a mark outside the window.':
    kind==='correct'?'The opening leads to the other room. The rope could give an animal a way down.':
    'The whistle is a clue, but the sound alone cannot tell me what moved in the dark.';
   for(const [j,n] of [first,0,2].entries())await select(j,n);
   await btn('Save my original account and open the door');
   await wait('.school-gate .school-task');
   await btn('Open task 5');
   await journal.locator('textarea').first().fill(own);
   await journal.locator('textarea').nth(3).fill(explanation);
   await journal.locator('textarea').nth(4).fill('The shutters were closed. That makes entry from outside less likely.');
   await journal.locator('textarea').nth(5).fill('What did Holmes hit?');
   await journal.locator('summary').first().click();
   const clues=journal.locator('.ink-cutting').filter({has:page.getByRole('button',{name:'Attach',exact:true})});
   const attached=journal.locator('.ink-cutting').filter({hasText:'Attached · remove'});
   const wanted=kind==='correct'?['julia-room-ventilator','julia-room-bell-rope']:
     kind==='wrong'?['mud','bedroom-windows']:[/low, clear whistle/i,/could not see/i];
   for(const text of wanted){
     const clue=typeof text==='string'?journal.locator('[data-report-source="'+text+'"]'):clues.filter({hasText:text}).first();
     if(!await clue.count())throw Error('Cannot find evidence '+text+' '+(await clues.allInnerTexts()).join('|').slice(0,1500));
     await clue.getByRole('button',{name:'Attach',exact:true}).click();
   }
   await attached.first().locator('select').selectOption({index:1});
   await attached.last().locator('select').selectOption({index:kind==='wrong'?2:3});
   await closeBook();
   await page.reload();await wait('.school-gate');
   assert.equal(await page.locator('.school-gate .school-task').count(),0,await page.locator('.school-gate').innerText());
   const pdf=async name=>page.pdf({path:out+'-'+name+'.pdf',format:'A4',preferCSSPageSize:true});
   await btn('Export draft');
   assert(!req.some(p=>/ch05-ending|final-deduction\/0[345]|ch05\/audio-runtime/.test(p)));
   await pdf('draft');await page.keyboard.press('Escape');
   await btn('Save my original account and open the door');
   await wait('[data-content-id="ch05.s03.narrator.01"]');await snap();
   const readOriginal=()=>page.evaluate(()=>localStorage[Object.keys(localStorage).find(k=>k.endsWith('.original'))]);
   const original=await readOriginal();
   assert.equal(JSON.parse(original).report[0].value,own);
   await next();await snap();await next();await snap();
   await btn('Preview my PDF');await pdf('before');await page.keyboard.press('Escape');
   await btn('My original deduction · My reflection');
   const modal=page.locator('.school-window[open]');
   await modal.locator('summary').click();await modal.getByText(/Roylott used the snake/).waitFor();
   await modal.locator('textarea').fill(kind==='wrong'?'Holmes could not open the shutters. I changed my mind because the opening connected the rooms.':'The fixed bed confirmed that the exact place mattered. Příliš žluťoučký kůň úpěl ďábelské ódy.');
   await modal.getByRole('button',{name:'Preview my PDF'}).click();await pdf('final');
   await page.keyboard.press('Escape');await page.keyboard.press('Escape');await page.reload();
   await wait('.night-task select');assert.equal(await readOriginal(),original);
   assert.equal(await page.getByText('Edit my account').count(),0);
   assert.equal(await page.evaluate(()=>localStorage.getItem('baker-street-save:v2:case.speckled-band')),null);
 }
 assert.equal(scenes.size,31);
 assert.deepEqual(issues,[]);
 console.log(kind,'finished',scenes.size,'played',played.length,'issues',issues);
}catch(e){
 console.error(e.message.slice(0,1600),page.url(),(await page.locator('body').innerText()).slice(-720));process.exitCode=1;
}finally{
 fs.writeFileSync(out+'.json',JSON.stringify({samples,issues,played,req},null,2));
 await page.close();
}
}
await browser.close();server.close();
