const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const root = path.resolve(__dirname, '..');
const storageKey = 'baker-street-save:v2:case.speckled-band';
const pageUrl = 'http://m02.test/?read';
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let browser;

before(async () => {
  const executablePath = process.env.BROWSER_EXECUTABLE;
  const options = executablePath ? { executablePath } : process.platform === 'win32' ? { channel: 'chrome' } : {};
  browser = await chromium.launch({ headless: true, ...options });
});

after(async () => {
  if (browser) await browser.close();
});

async function openFresh(options = {}) {
  const context = await browser.newContext(options);
  await serveLocalApp(context);
  const page = await context.newPage();
  await page.goto(pageUrl);
  return { context, page };
}

test('legacy JavaScript is not rendered below the footer on desktop or mobile', async () => {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const { context, page } = await openFresh({ viewport });
    const visibleText = await page.locator('body').innerText();
    assert.doesNotMatch(visibleText, /storageKey|evidenceCatalog|function\s+restore\s*\(/);
    const footerBounds = await page.locator('footer').boundingBox();
    const bodyBounds = await page.locator('body').boundingBox();
    assert.ok(footerBounds && bodyBounds);
    assert.ok(Math.abs(footerBounds.y + footerBounds.height - bodyBounds.height) <= 1, 'footer should end the page');
    await context.close();
  }
});

async function serveLocalApp(context) {
  await context.route('http://m02.test/**', route => {
    const url = new URL(route.request().url());
    if (url.pathname === '/' || url.pathname === '/index.html') return route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: html });
    const file = path.resolve(root, `.${decodeURIComponent(url.pathname)}`);
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return route.fulfill({ status: 404, body: 'Not found' });
    const contentType = file.endsWith('.js') ? 'text/javascript; charset=utf-8' : file.endsWith('.json') ? 'application/json; charset=utf-8' : file.endsWith('.png') ? 'image/png' : file.endsWith('.mp3') ? 'audio/mpeg' : 'application/octet-stream';
    return route.fulfill({ status: 200, contentType, body: fs.readFileSync(file) });
  });
}

test('Chapter I Evidence Board hides unacquired ticket and mud text before observations', async () => {
  const { context, page } = await openFresh({ viewport: { width: 390, height: 844 } });
  try {
    await page.locator('#caseBtn').click();
    await page.getByRole('tab', { name: 'Evidence Board' }).click();
    const board = page.locator('#evidenceBoard .connection-board');
    assert.equal(await board.locator('.connection-card').count(), 0);
    assert.doesNotMatch(await board.innerText(), /A return train ticket|Fresh mud on a sleeve|small ticket is partly visible|Fresh mud marks are visible/i);
    assert.match(await board.innerText(), /No evidence connections are available yet/);
    const overflow = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
    assert.ok(overflow.width <= overflow.client, `mobile board overflows horizontally: ${JSON.stringify(overflow)}`);
  } finally { await context.close(); }
});

test('approved awakening artwork loads within the shared stage on desktop and mobile', async () => {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const { context, page } = await openFresh({ viewport });
    const assetPath = '/assets/visual/variants/scenes/baker-street/scene.case01.ch01-s02.sudden-awakening__v01__approved.png';
    const responses=[];
    page.on('response',response=>responses.push(response));
    try {
      assert.equal(await page.locator('#prototypeArt').isVisible(), false, 'the approved entry scene replaces the prototype artwork');
      await page.locator('#awakeningArt').evaluate(image=>image.decode());
      const entryResponse = await page.evaluate(async()=>{const response=await fetch('/assets/visual/variants/scenes/baker-street/scene.case01.ch01-entry.room-that-waits__v01__approved.png');return {status:response.status,type:response.headers.get('content-type')};});
      assert.equal(entryResponse.status,200);
      assert.match(entryResponse.type,/image\/png/);
      await page.getByRole('button', { name: 'Begin the investigation' }).click();
      await page.locator('#awakeningArt').evaluate(image=>image.decode());
      const response = responses.find(response=>response.url().endsWith(assetPath));
      assert.ok(response);
      assert.equal(response.status(), 200);
      assert.equal(response.headers()['content-type'], 'image/png');
      const visual = await page.locator('#awakeningArt').evaluate(image => ({
        visible: !image.hidden, loaded: image.complete && image.naturalWidth === 1536 && image.naturalHeight === 1024,
        fit: getComputedStyle(image).objectFit, position: getComputedStyle(image).objectPosition,
        stage: (() => { const rect = document.querySelector('#visualStage').getBoundingClientRect(); return { width: rect.width, height: rect.height }; })()
      }));
      assert.equal(visual.visible, true);
      assert.equal(visual.loaded, true);
      assert.equal(visual.fit, 'cover');
      assert.deepEqual(await page.locator('#prototypeArt').evaluate(node => ({ hidden:node.hidden, display:getComputedStyle(node).display })), { hidden:true, display:'none' });
      assert.equal(await page.locator('#panelTitle').textContent(), 'Watson’s Bedroom');
      assert.equal(await page.locator('#artCredit').count(), 0, 'the technical production caption is not rendered');
      assert.doesNotMatch(await page.locator('body').innerText(), /Approved scene illustration · v01/);
      assert.ok(visual.stage.width > 0 && visual.stage.height > 0);
      if (viewport.width === 390) assert.ok(visual.stage.width < 520, 'mobile stage uses the compact scene layout');
      await page.getByRole('button', { name: /Teacher Mode: OFF/ }).click();
      assert.equal(await page.locator('#teacherNote').isVisible(), true);
      await page.getByRole('button', { name: /Case File/ }).click();
      await page.getByRole('tab', { name: 'Evidence Board' }).click();
      assert.equal(await page.getByRole('tab', { name: 'Evidence Board' }).getAttribute('aria-selected'), 'true');
      await page.getByRole('button', { name: 'Close ×' }).click();
      await page.reload();
      await page.locator('#awakeningArt').evaluate(image => image.decode());
      assert.equal(await page.locator('#panelTitle').textContent(), 'Watson’s Bedroom', 'the saved scene restores after reload');
      assert.equal(await page.getByRole('button', { name: /Teacher Mode: ON/ }).getAttribute('aria-pressed'), 'true');
      await page.getByRole('button', { name: /Who is she, Holmes/ }).click();
      assert.ok((await page.locator('#awakeningArt').getAttribute('src')).endsWith('scene.case01.ch01-s03.first-observations__v01__approved.png'), 'scene navigation selects the observations illustration');
      assert.equal(await page.locator('#prototypeArt').isVisible(), false, 'the next approved illustration appears after scene navigation');
      assert.equal(await page.locator('#artCredit').count(), 0, 'the technical production caption is not rendered after navigation');
      assert.doesNotMatch(await page.locator('body').innerText(), /Approved scene illustration · v01/);
    } finally { await context.close(); }
  }
});

test('all six Chapter I scene illustrations map to their runtime IDs and load over the browser fixture', async () => {
  const sceneAssets = [
    ['ch01.entry','scene.case01.ch01-entry.room-that-waits__v01__approved.png'],
    ['ch01.awakening','scene.case01.ch01-s02.sudden-awakening__v01__approved.png'],
    ['ch01.observations','scene.case01.ch01-s03.first-observations__v01__approved.png'],
    ['ch01.deduction','scene.case01.ch01-deduction.first-deduction__v01__approved.png'],
    ['ch01.testimony','scene.case01.ch01-testimony.helen-lifts-veil__v01__approved.png'],
    ['ch01.closing','scene.case01.ch01-closing.silent-reaction__v01__approved.png']
  ];
  for(const viewport of [{width:1440,height:900},{width:1920,height:1080},{width:1024,height:768},{width:390,height:844}]){
    const {context,page}=await openFresh({viewport});
    const inspected=[];const responses=[];page.on('response',response=>responses.push(response));
    const inspect=async (sceneId,file)=>{
      await page.locator('#awakeningArt').evaluate(image=>image.decode());
      inspected.push(await page.locator('#awakeningArt').evaluate((image,expected)=>{const box=element=>{const r=element.getBoundingClientRect();return {left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height};};return {sceneId:expected.sceneId,src:image.getAttribute('src'),alt:image.alt,loaded:image.complete&&image.naturalWidth===1536&&image.naturalHeight===1024,position:getComputedStyle(image).objectPosition,fit:getComputedStyle(image).objectFit,mask:getComputedStyle(image).maskImage,imageBox:box(image),stageBox:box(document.querySelector('#visualStage')),titleBox:box(document.querySelector('#stageTitle'))};},{sceneId}));
      assert.equal(await page.locator('#artCredit').count(),0,`${sceneId} does not render the technical production caption`);
      assert.doesNotMatch(await page.locator('body').innerText(),/Approved scene illustration · v01/);
      const response=responses.find(item=>item.url().endsWith(file));
      if(!response){const result=await page.evaluate(async asset=>{const item=await fetch(`/assets/visual/variants/scenes/baker-street/${asset}`);return {status:item.status,type:item.headers.get('content-type')};},file);assert.equal(result.status,200,`${sceneId} asset response`);assert.match(result.type,/image\/png/);}
      else {assert.equal(response.status(),200,`${sceneId} asset response`);assert.match(response.headers()['content-type'],/image\/png/);}
      const dimensions=await page.evaluate(()=>({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
      assert.equal(dimensions.scroll,dimensions.client,`${sceneId} has no horizontal overflow at ${viewport.width}px`);
    };
    try {
      await inspect(...sceneAssets[0]);
      await page.getByRole('button',{name:'Begin the investigation'}).click(); await inspect(...sceneAssets[1]);
      await page.getByRole('button',{name:/Who is she, Holmes/}).click(); await inspect(...sceneAssets[2]);
      await page.getByRole('button',{name:'Look at the glove'}).click(); await page.getByRole('button',{name:'Examine the left sleeve'}).click();
      await page.getByRole('button',{name:'Make a deduction'}).click();
      await page.getByRole('button',{name:'Continue to Holmes’s question'}).click(); await inspect(...sceneAssets[3]);
      await page.getByRole('button',{name:'She came by train and travelled along a muddy road.'}).click();
      await page.getByRole('button',{name:/Hear the visitor’s story/}).click(); await inspect(...sceneAssets[4]);
      await page.getByRole('button',{name:/Did Julia notice anything unusual/}).click(); await page.getByRole('button',{name:/Tell us about Stoke Moran/}).click();
      await page.getByRole('button',{name:/What happened to your sister/}).click(); await page.getByRole('button',{name:/What did Julia say\?/}).click(); await inspect(...sceneAssets[5]);
      assert.equal(inspected.length,6);
      for(let i=0;i<sceneAssets.length;i++){
        assert.equal(inspected[i].sceneId,sceneAssets[i][0]);
        assert.ok(inspected[i].src.endsWith(sceneAssets[i][1]));
        assert.equal(inspected[i].loaded,true);
        assert.equal(inspected[i].fit,'cover');
        if(viewport.width>930){
          const item=inspected[i];
          assert.ok(Math.abs(item.stageBox.width/item.stageBox.height-1.5)<0.01,`${item.sceneId} uses a 3:2 desktop stage`);
          assert.ok(Math.abs(item.imageBox.width-item.stageBox.width)<1,`${item.sceneId} art spans the desktop stage width`);
          assert.ok(Math.abs(item.imageBox.height-item.stageBox.height)<1,`${item.sceneId} art fills the desktop stage height`);
          assert.ok(item.titleBox.top<item.imageBox.bottom&&item.titleBox.bottom>item.imageBox.top,`${item.sceneId} title overlays the illustration`);
          assert.equal(item.mask,'none',`${item.sceneId} has no experimental image-edge mask`);
        }
      }
      assert.equal(await page.locator('#prototypeArt').isVisible(),false);
    } finally {await context.close();}
  }
});

test('desktop sticky stage keeps its place beside long reading panels without changing document overflow', async () => {
  for (const viewport of [{width:1440,height:900},{width:1024,height:768}]) {
    for (const target of ['observations','testimony']) {
      const {context,page}=await openFresh({viewport});
      try {
        await page.getByRole('button',{name:'Begin the investigation'}).click();
        await page.getByRole('button',{name:/Who is she, Holmes/}).click();
        if(target==='testimony'){
          await page.getByRole('button',{name:'Look at the glove'}).click();
          await page.getByRole('button',{name:'Examine the left sleeve'}).click();
          await page.getByRole('button',{name:'Make a deduction'}).click();
          await page.getByRole('button',{name:'Continue to Holmes’s question'}).click();
          await page.getByRole('button',{name:'She came by train and travelled along a muddy road.'}).click();
          await page.getByRole('button',{name:/Hear the visitor’s story/}).click();
        }
        const stage=page.locator('#visualStage'),story=page.locator('#storyPanel');
        assert.equal(await stage.evaluate(node=>getComputedStyle(node).position),'sticky');
        const before=await page.evaluate(()=>({height:document.documentElement.scrollHeight,width:document.documentElement.scrollWidth}));
        await page.evaluate(()=>scrollTo(0,Math.min(260,document.documentElement.scrollHeight-innerHeight)));
        const result=await page.evaluate(()=>{const s=document.querySelector('#visualStage').getBoundingClientRect(),p=document.querySelector('#storyPanel').getBoundingClientRect();return {scrollY,scrollHeight:document.documentElement.scrollHeight,scrollWidth:document.documentElement.scrollWidth,clientWidth:document.documentElement.clientWidth,stage:{top:s.top,bottom:s.bottom,right:s.right,height:s.height},story:{top:p.top,left:p.left}};});
        assert.ok(result.scrollY>0,`${target} can scroll vertically`);
        assert.ok(Math.abs(result.stage.top-12)<1,`${target} stage sticks below the viewport edge`);
        assert.ok(result.stage.bottom<=viewport.height,`${target} stage fits within the viewport`);
        assert.ok(result.stage.right<=result.story.left,`${target} stage does not overlap the reading panel`);
        assert.equal(result.scrollWidth,result.clientWidth,`${target} has no horizontal overflow`);
        assert.equal(result.scrollHeight,before.height,`${target} sticky positioning adds no document height`);
        await stage.evaluate(node=>node.style.position='static');
        assert.equal(await page.evaluate(()=>document.documentElement.scrollHeight),before.height,`${target} document height matches the non-sticky layout`);
      } finally {await context.close();}
    }
  }
});

test('mobile keeps the approved non-sticky scene layout', async () => {
  const {context,page}=await openFresh({viewport:{width:390,height:844}});
  try {
    await page.getByRole('button',{name:'Begin the investigation'}).click();
    await page.getByRole('button',{name:/Who is she, Holmes/}).click();
    const layout=await page.evaluate(()=>({position:getComputedStyle(document.querySelector('#visualStage')).position,stageWidth:document.querySelector('#visualStage').getBoundingClientRect().width,scrollWidth:document.documentElement.scrollWidth,clientWidth:document.documentElement.clientWidth}));
    assert.notEqual(layout.position,'sticky');
    assert.ok(layout.stageWidth<=390);
    assert.equal(layout.scrollWidth,layout.clientWidth);
  } finally {await context.close();}
});

test('sticky stage is disabled when the desktop viewport is shorter than the panel', async () => {
  const {context,page}=await openFresh({viewport:{width:1440,height:500}});
  try {
    const layout=await page.evaluate(()=>({position:getComputedStyle(document.querySelector('#visualStage')).position,stageHeight:document.querySelector('#visualStage').getBoundingClientRect().height,viewportHeight:innerHeight}));
    assert.equal(layout.position,'relative');
    assert.ok(layout.stageHeight>layout.viewportHeight,'the 3:2 panel is taller than this short viewport');
  } finally {await context.close();}
});

async function reachObservations(page, reply) {
  await page.getByRole('button', { name: 'Begin the investigation' }).click();
  await page.getByRole('button', { name: reply }).click();
  assert.match(await page.locator('#panelTitle').textContent(), /Woman in Black/);
}

async function solveDeduction(page) {
  await page.getByRole('button', { name: 'Look at the glove' }).click();
  await page.getByRole('button', { name: 'Examine the left sleeve' }).click();
  assert.equal(await page.getByRole('button', { name: 'Make a deduction' }).isDisabled(), false);
  await page.getByRole('button', { name: 'Make a deduction' }).click();
  await page.getByRole('button', { name:'Continue to Holmes’s question' }).click();
}

async function interviewAndClose(page) {
  await page.getByRole('button', { name: /Did Julia notice anything unusual/ }).click();
  await page.getByRole('button', { name: /Tell us about Stoke Moran/ }).click();
  await page.getByRole('button', { name: /What happened to your sister/ }).click();
  await page.getByRole('button', { name: /What did Julia say\?/ }).click();
}

test('both Watson replies lead to the same clue-free, solvable observation scene', async () => {
  const a = await openFresh();
  const b = await openFresh();
  try {
    await reachObservations(a.page, /Who is she, Holmes/);
    await reachObservations(b.page, /Give me a moment/);
    assert.equal(await a.page.locator('#badge').textContent(), '0');
    assert.equal(await b.page.locator('#badge').textContent(), '0');
    assert.equal(await a.page.getByRole('button', { name: 'Make a deduction' }).isDisabled(), true);
    assert.equal(await b.page.getByRole('button', { name: 'Make a deduction' }).isDisabled(), true);
  } finally { await a.context.close(); await b.context.close(); }
});

test('full chapter path supports retry, three questions in any order, seven unique clues, and Case File', async () => {
  const { context, page } = await openFresh();
  const requests = [];
  page.on('request', request => requests.push(request.url()));
  try {
    await reachObservations(page, /Give me a moment/);
    await page.getByRole('button', { name: 'Look at the glove' }).click();
    await page.getByRole('button', { name: 'Examine the left sleeve' }).click();
    await page.getByRole('button', { name: 'Watch her expression' }).click();
    await page.getByRole('button', { name: 'Look at the glove' }).click();
    assert.equal(await page.locator('#badge').textContent(), '3');
    await page.getByRole('button', { name: 'Make a deduction' }).click();
    await page.getByRole('button', { name:'Continue to Holmes’s question' }).click();
    await page.getByRole('button', { name: 'She must be hiding a crime.' }).click();
    assert.match(await page.locator('#feedback').textContent(), /Try again/);
    await page.getByRole('button', { name: 'She came by train and travelled along a muddy road.' }).click();
    assert.match(await page.locator('#feedback').textContent(), /reasonable inference/);
    await page.getByRole('button', { name: /Hear the visitor’s story/i }).click();
    await interviewAndClose(page);
    assert.match(await page.locator('#panelTitle').textContent(), /Words She Cannot Forget/);
    assert.equal(await page.locator('#badge').textContent(), '7');
    await page.locator('#caseBtn').click();
    assert.equal(await page.getByRole('dialog').getByRole('heading', { name: 'Dr Watson’s Case File' }).count(), 1);
    assert.equal(await page.locator('#caseJournalPanel .evidence-item').count(), 7);
    assert.doesNotMatch(await page.locator('#storyCopy').innerText(), /the snake|the killer|the solution/i);
    assert.deepEqual(requests.filter(url => !url.startsWith('http://m02.test/')), []);
  } finally { await context.close(); }
});

test('Helen testimony presents the approved transcripts and optional mapped audio without duplicating evidence', async () => {
  const { context, page } = await openFresh({ viewport:{width:390,height:844} });
  await page.addInitScript(() => {
    const NativeAudio=window.Audio;
    window.__helenAudioInstances=[];
    window.Audio=function(...args){const instance=new NativeAudio(...args);window.__helenAudioInstances.push(instance);return instance;};
    window.Audio.prototype=NativeAudio.prototype;
  });
  await page.reload();
  const consoleErrors=[];page.on('pageerror',error=>consoleErrors.push(error.message));
  const answers={
    family:{question:/Tell us about Stoke Moran/,transcript:'I live at Stoke Moran, in an old country house. Julia and I lived there with our stepfather, Dr Grimesby Roylott. He often gets angry. I am afraid of him.',file:'answer-01.v01.mp3',id:'family'},
    sister:{question:/What happened to your sister/,transcript:'Julia was going to get married. But she died suddenly, just before the wedding. We still do not know why.',file:'answer-02.v01.mp3',id:'sister'},
    whistle:{question:/Did Julia notice anything unusual/,transcript:'Julia told me that she had heard a low whistle on several nights. She did not know where it came from.',file:'answer-03.v01.mp3',id:'whistle'}
  };
  try {
    await reachObservations(page,/Give me a moment/);await solveDeduction(page);
    await page.getByRole('button',{name:'She came by train and travelled along a muddy road.'}).click();
    await page.getByRole('button',{name:/Hear the visitor’s story/}).click();
    assert.equal(await page.locator('.helen-answer:not([hidden])').count(),0,'no answer appears before its question is selected');
    for(const [index,answer] of [answers.family,answers.sister,answers.whistle].entries()){
      const question=page.getByRole('button',{name:answer.question});
      await question.click();
      const row=question.locator('..');
      const panel=row.locator('.helen-answer');
      assert.equal(await panel.isVisible(),true);
      assert.equal(await question.getAttribute('aria-expanded'),'true');
      assert.equal(await question.getAttribute('aria-controls'),await panel.getAttribute('id'));
      assert.equal(await question.evaluate(el=>el.nextElementSibling.id),await panel.getAttribute('id'),'answer is directly below its question');
      assert.equal(await page.locator('.helen-answer:not([hidden])').count(),1,'only one answer is expanded');
      assert.equal(await panel.locator('.helen-transcript').innerText(),answer.transcript);
      assert.equal(await panel.locator('.helen-audio-controls button').count(),3);
      assert.equal(await question.evaluate(el=>document.activeElement===el),true,'opening an answer leaves keyboard focus on its question');
      assert.equal(await page.locator('#badge').textContent(),String(index+3),'only the selected answer evidence is recorded alongside the two observations');
      assert.match(await panel.locator('.helen-audio-status').innerText(),/not been played/);
      const audioResponse=await page.evaluate(async file=>{const response=await fetch(`/assets/audio/case01/ch01/testimony/ch01.testimony.helen.${file}`);return {status:response.status,type:response.headers.get('content-type'),bytes:(await response.arrayBuffer()).byteLength};},answer.file);
      assert.equal(audioResponse.status,200);assert.match(audioResponse.type,/audio\/mpeg/);assert.ok(audioResponse.bytes>0);
      assert.equal(await page.getByRole('button',{name:/What did Julia say\?/}).isDisabled(),index<2,'only the existing three question actions gate closing; playback is not required');
      if(index===0){
        assert.equal(await page.evaluate(()=>window.__helenAudioInstances.length),0,'audio does not autoplay after question selection');
        await page.getByRole('button',{name:'Play Helen’s answer',exact:true}).click();
        await page.waitForFunction(()=>window.__helenAudioInstances.length===1&&(!window.__helenAudioInstances[0].paused||document.querySelector('.helen-audio-status').textContent.includes('unavailable')));
        const audioState=await page.evaluate(()=>({paused:window.__helenAudioInstances[0].paused,source:window.__helenAudioInstances[0].getAttribute('src')}));
        assert.equal(audioState.paused,false,'explicit Play starts the selected clip');
        assert.match(audioState.source,/answer-01\.v01\.mp3$/);
        await page.getByRole('button',{name:/What happened to your sister/}).click();
        const stopped=await page.evaluate(()=>({paused:window.__helenAudioInstances[0].paused,source:window.__helenAudioInstances[0].getAttribute('src')}));
        assert.deepEqual(stopped,{paused:true,source:null},'changing answers stops and releases the prior clip');
        assert.equal(await page.locator('.helen-answer:not([hidden])').count(),1);
        assert.equal(await page.getByRole('button',{name:/Tell us about Stoke Moran/}).getAttribute('aria-expanded'),'false');
        assert.equal(await page.locator('.helen-question-item').nth(0).locator('.helen-answer').isVisible(),false);
        assert.equal(await page.locator('.helen-question-item').nth(1).locator('.helen-answer').isVisible(),true);
        assert.match(await page.locator('.helen-question-item').nth(0).locator('.n').innerText(),/✓/,'previous question retains its completion check');
        assert.equal(await page.getByRole('button',{name:/Tell us about Stoke Moran/}).evaluate(el=>el.classList.contains('is-expanded')),false);
        assert.equal(await page.getByRole('button',{name:/What happened to your sister/}).evaluate(el=>el.classList.contains('is-expanded')),true,'expanded styling is independent of completion');
        await page.getByRole('button',{name:/Tell us about Stoke Moran/}).click();
      }else{
        await panel.getByRole('button',{name:'Play Helen’s answer',exact:true}).click();
        await page.waitForFunction(({index})=>window.__helenAudioInstances.length===index+1&&(!window.__helenAudioInstances[index].paused||document.querySelector('.helen-audio-status').textContent.includes('unavailable')),{index},{timeout:5000});
        assert.match(await page.evaluate(index=>window.__helenAudioInstances[index].getAttribute('src'),index),new RegExp(answer.file.replaceAll('.','\\.')),'Play selects the MP3 mapped to this question');
        await panel.getByRole('button',{name:'Pause Helen’s answer',exact:true}).click();
        assert.equal(await page.evaluate(index=>window.__helenAudioInstances[index].paused,index),true,'Pause stops the selected clip');
        await panel.getByRole('button',{name:/Replay Helen’s answer/}).click();
        await page.waitForFunction(index=>!window.__helenAudioInstances[index].paused||document.querySelector('.helen-audio-status').textContent.includes('unavailable'),index,{timeout:5000});
        assert.match(await page.evaluate(index=>window.__helenAudioInstances[index].getAttribute('src'),index),new RegExp(answer.file.replaceAll('.','\\.')),'Replay keeps the same mapped MP3');
      }
    }
    await page.getByRole('button',{name:/Tell us about Stoke Moran/}).click();
    await page.getByRole('button',{name:/Tell us about Stoke Moran/}).click();
    assert.equal(await page.locator('#badge').textContent(),'5','reasking a question does not duplicate its evidence');
    const save=await page.evaluate(()=>JSON.parse(localStorage.getItem('baker-street-save:v2:case.speckled-band')));
    assert.equal(save.version,3);assert.deepEqual(save.chapters.ch01.interviews,['family','sister','whistle']);
    await page.reload();
    assert.equal(await page.locator('.helen-answer:not([hidden]) .helen-transcript').innerText(),answers.whistle.transcript,'reload restores the most recent transcript from existing interview state');
    const audioButtons=page.locator('.helen-answer:not([hidden]) .helen-audio-controls button');
    await audioButtons.first().focus();assert.equal(await audioButtons.first().evaluate(el=>document.activeElement===el),true);
    const layout=await page.evaluate(()=>({scrollWidth:document.documentElement.scrollWidth,clientWidth:document.documentElement.clientWidth,controls:[...document.querySelectorAll('.helen-answer:not([hidden]) .helen-audio-controls button')].map(b=>b.getBoundingClientRect().height)}));
    assert.ok(layout.scrollWidth<=layout.clientWidth,'mobile testimony controls do not cause horizontal overflow');assert.ok(layout.controls.every(height=>height>=44),'audio controls meet a 44px touch target');
    assert.deepEqual(consoleErrors,[]);
  } finally { await context.close(); }
});

test('direct evidence connection is keyboard operable, provisional, skippable, and saved separately on the Evidence Board', async () => {
  const { context, page } = await openFresh({ viewport:{width:1440,height:1000} });
  try {
    await reachObservations(page,/Give me a moment/);
    await page.getByRole('button',{name:'Look at the glove'}).click();
    await page.getByRole('button',{name:'Examine the left sleeve'}).click();
    await page.getByRole('button',{name:'Make a deduction'}).click();
    await page.getByRole('button',{name:/Teacher Mode: OFF/}).click();
    assert.equal(await page.locator('#teacherNote').isVisible(),false,'Teacher Mode does not expose the original deduction hint before the optional activity is passed or skipped');
    assert.equal(await page.getByRole('button',{name:'She came by train and travelled along a muddy road.'}).count(),0,'Holmes’s answer choices are held until the optional link activity is passed or skipped');
    assert.doesNotMatch(await page.locator('#storyCopy').innerText(),/Well, Watson\?|What do the ticket and the mud tell you/);
    const ticketButton=page.getByRole('button',{name:'A return train ticket'});
    const mudButton=page.getByRole('button',{name:'Fresh mud on a sleeve'});
    assert.equal(await ticketButton.locator('.connection-card-description').innerText(),"A small ticket is partly visible in Helen's glove.");
    assert.equal(await mudButton.locator('.connection-card-description').innerText(),"Fresh mud marks are visible on Helen's left sleeve.");
    assert.doesNotMatch(await page.locator('.connection-scene').innerText(),/supports travel by train|may have travelled along a muddy road/i,'the activity cards expose observations only before Holmes’s question');
    await ticketButton.focus();await page.keyboard.press('Enter');
    assert.equal(await ticketButton.getAttribute('aria-pressed'),'true');
    assert.equal(await page.locator('.connection-cards.has-link').count(),0,'one selected card does not create a link');
    assert.equal(await page.locator('.connection-fields,.connection-select').count(),0,'no relationship or classification form is shown');
    assert.equal(await page.getByRole('button',{name:'She came by train and travelled along a muddy road.'}).count(),0);
    await mudButton.focus();await page.keyboard.press('Enter');
    assert.equal(await page.locator('.connection-cards.has-link').count(),1,'the card pair is visibly connected');
    assert.match(await page.locator('.connection-scene').innerText(),/question to verify/i);
    let envelope=await page.evaluate(()=>JSON.parse(localStorage.getItem('baker-street-save:v2:case.speckled-band')));
    assert.equal(envelope.version,3);
    assert.equal(envelope.chapters.ch01.activityState['ch01.activity.connect-evidence'].links.length,1);
    assert.deepEqual(envelope.chapters.ch01.clues,['ticket','mud']);
    assert.equal(envelope.chapters.ch01.answer,null);
    assert.equal(envelope.chapters.ch01.activityState['ch01.activity.connect-evidence'].links[0].status,'question-to-verify');
    assert.equal(await page.locator('.connection-fields,.connection-select').count(),0);
    assert.match(await page.locator('#storyCopy').innerText(),/What do the ticket and the mud tell you/);
    assert.equal(await page.locator('#teacherNote').isVisible(),true,'the existing Teacher Mode note appears with Holmes’s original question');
    assert.equal(await page.getByRole('button',{name:'She came by train and travelled along a muddy road.'}).count(),1);
    assert.equal(await page.locator('#feedback').isVisible(),false,'the link receives no correctness feedback');
    await page.reload();
    assert.equal(await page.locator('.connection-scene [data-linked-evidence-id="ticket"]').count(),1);
    assert.equal(await page.locator('.connection-scene [data-linked-evidence-id="mud"]').count(),1);
    await page.locator('#caseBtn').click();
    await page.getByRole('tab',{name:'Evidence Board'}).click();
    const boardConnection=page.locator('.connection-board');
    assert.match(await boardConnection.innerText(),/A return train ticket[\s\S]*Fresh mud on a sleeve/);
    assert.match(await boardConnection.innerText(),/question to verify/i);
    assert.match(await boardConnection.innerText(),/separate from the evidence/i);
    await boardConnection.getByRole('button',{name:'Remove working link'}).click();
    assert.equal(await page.locator('.connection-board').getByText('No working links have been saved.').count(),1);
    assert.equal(await page.locator('#evidenceBoard .board-evidence[data-evidence-id="ticket"]').count(),1);
    assert.equal(await page.locator('#evidenceBoard .board-evidence[data-evidence-id="mud"]').count(),1);
    envelope=await page.evaluate(()=>JSON.parse(localStorage.getItem('baker-street-save:v2:case.speckled-band')));
    assert.equal(envelope.chapters.ch01.activityState?.['ch01.activity.connect-evidence'],undefined);
    assert.deepEqual(envelope.chapters.ch01.clues,['ticket','mud'],'removing a link does not remove the evidence');
  } finally { await context.close(); }
});

test('evidence connection step can be skipped before Holmes’s unchanged question', async () => {
  const { context, page } = await openFresh({ viewport:{width:390,height:844} });
  try {
    await reachObservations(page,/Give me a moment/);
    await page.getByRole('button',{name:'Look at the glove'}).click();
    await page.getByRole('button',{name:'Examine the left sleeve'}).click();
    await page.getByRole('button',{name:'Make a deduction'}).click();
    assert.equal(await page.getByRole('button',{name:'She came by train and travelled along a muddy road.'}).count(),0);
    await page.getByRole('button',{name:/Skip this step/}).click();
    assert.equal(await page.getByRole('button',{name:'She came by train and travelled along a muddy road.'}).count(),1);
    const overflow=await page.evaluate(()=>({width:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
    assert.ok(overflow.width<=overflow.client,`mobile page overflows horizontally: ${JSON.stringify(overflow)}`);
  } finally { await context.close(); }
});

test('mobile touch can make a direct evidence link with generous card targets and no overflow', async () => {
  const { context, page } = await openFresh({ viewport:{width:390,height:844}, hasTouch:true });
  try {
    await reachObservations(page,/Give me a moment/);
    await page.getByRole('button',{name:'Look at the glove'}).click();
    await page.getByRole('button',{name:'Examine the left sleeve'}).click();
    await page.getByRole('button',{name:'Make a deduction'}).click();
    const ticket=page.getByRole('button',{name:'A return train ticket'});
    const mud=page.getByRole('button',{name:'Fresh mud on a sleeve'});
    assert.ok((await ticket.boundingBox()).height>=48);
    assert.ok((await mud.boundingBox()).height>=48);
    await ticket.tap();await mud.tap();
    assert.equal(await page.locator('.connection-cards.has-link').count(),1);
    assert.match(await page.locator('.connection-scene').innerText(),/question to verify/i);
    assert.equal(await page.getByRole('button',{name:'She came by train and travelled along a muddy road.'}).count(),1);
    const overflow=await page.evaluate(()=>({width:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
    assert.ok(overflow.width<=overflow.client,`mobile page overflows horizontally: ${JSON.stringify(overflow)}`);
  } finally { await context.close(); }
});

test('progress and Teacher Mode restore after reload; toggling does not change clues', async () => {
  const { context, page } = await openFresh();
  try {
    await reachObservations(page, /Give me a moment/);
    await page.getByRole('button', { name: 'Look at the glove' }).click();
    await page.getByRole('button', { name: 'Examine the left sleeve' }).click();
    await page.getByRole('button', { name: 'Make a deduction' }).click();
    await page.getByRole('button', { name:'Continue to Holmes’s question' }).click();
    await page.getByRole('button', { name: 'She came by train and travelled along a muddy road.' }).click();
    await page.getByRole('button', { name: /Hear the visitor’s story/ }).click();
    await page.getByRole('button', { name: /Teacher Mode: OFF/ }).click();
    assert.equal(await page.locator('#badge').textContent(), '2');
    await page.reload();
    assert.match(await page.locator('#panelTitle').textContent(), /Terrible Family Secret/);
    assert.equal(await page.getByRole('button', { name: /Teacher Mode: ON/ }).getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('#badge').textContent(), '2');
    assert.doesNotMatch(await page.locator('#teacherNote').innerText(), /correct inference|came by train and travelled/i);
    await page.getByRole('button', { name: /Teacher Mode: ON/ }).click();
    assert.equal(await page.getByRole('button', { name: /Teacher Mode: OFF/ }).getAttribute('aria-pressed'), 'false');
    assert.equal(await page.locator('#badge').textContent(), '2');
  } finally { await context.close(); }
});

test('invalid saved state rewinds safely and cannot expose a later clue', async () => {
  const context = await browser.newContext();
  await serveLocalApp(context);
  const page = await context.newPage();
  try {
    await page.goto(pageUrl);
    await page.evaluate(({ key, value }) => localStorage.setItem(key, JSON.stringify(value)), { key: storageKey, value: { format: 'baker-street-save', version: 2, caseId: 'case.speckled-band', chapterId: 'ch01', teacherMode: true, progress: { sceneId: 'ch01.closing', answer: 'correct', clues: ['ticket', 'mud', 'lastwords'], interviews: ['family'] } } });
    await page.reload();
    assert.match(await page.locator('#panelTitle').textContent(), /Terrible Family Secret/);
    assert.equal(await page.locator('#badge').textContent(), '2');
    assert.equal(await page.getByRole('button', { name: /Teacher Mode: ON/ }).getAttribute('aria-pressed'), 'true');
    await page.getByRole('button', { name: /Case File/ }).click();
    assert.doesNotMatch(await page.locator('#evidenceList').innerText(), /final words/i);
    await page.evaluate(key => localStorage.setItem(key, '{not json'), storageKey);
    await page.reload();
    assert.match(await page.locator('#panelTitle').textContent(), /An Early Visitor/);
  } finally { await context.close(); }
});

test('M01 saves migrate to v3 per-chapter stable IDs while preserving safe progress and Teacher Mode', async () => {
  const context = await browser.newContext();
  await serveLocalApp(context);
  const page = await context.newPage();
  try {
    await page.goto(pageUrl);
    await page.evaluate(() => localStorage.setItem('sherlock-speckled-band-ch01-v1', JSON.stringify({ scene: 4, teacher: true, approach: 'ready', clues: ['ticket','mud','fear','family'], interviews: ['family'], answer: 'correct', feedback: '' })));
    await page.reload();
    assert.match(await page.locator('#panelTitle').textContent(), /Terrible Family Secret/);
    assert.equal(await page.locator('#badge').textContent(), '4');
    assert.equal(await page.getByRole('button', { name: /Teacher Mode: ON/ }).getAttribute('aria-pressed'), 'true');
    const migrated = await page.evaluate(() => JSON.parse(localStorage.getItem('baker-street-save:v2:case.speckled-band')));
    assert.equal(migrated.version, 3);
    assert.equal(migrated.chapters.ch01.sceneId, 'ch01.testimony');
    assert.equal(await page.evaluate(() => localStorage.getItem('sherlock-speckled-band-ch01-v1') !== null), true);
  } finally { await context.close(); }
});

test('chapter menu enables Chapter II and preserves the Chapter I reading state', async () => {
  const { context, page } = await openFresh();
  try {
    await page.getByRole('button', { name: 'Chapters' }).click();
    assert.equal(await page.getByRole('dialog', { name: 'Choose a chapter' }).getByRole('button', { name: /Chapter 1/ }).isDisabled(), false);
    assert.equal(await page.getByRole('dialog').getByRole('button', { name: /Chapter 2/ }).isDisabled(), false);
    for (const chapter of ['Chapter 3','Chapter 4','Chapter 5']) assert.equal(await page.getByRole('dialog').getByRole('button', { name: new RegExp(chapter) }).isDisabled(), true);
    await page.getByRole('button', { name: /Chapter 1/ }).click();
    assert.match(await page.locator('#panelTitle').textContent(), /An Early Visitor/);
  } finally { await context.close(); }
});

test('blocked storage does not prevent the book opening or progression', async () => {
  const context = await browser.newContext();
  await serveLocalApp(context);
  await context.addInitScript(() => Object.defineProperty(window, 'localStorage', { configurable: true, get() { throw new DOMException('Blocked', 'SecurityError'); } }));
  const page = await context.newPage();
  try {
    await page.goto(pageUrl);
    await page.getByRole('button', { name: 'Begin the investigation' }).click();
    assert.match(await page.locator('#panelTitle').textContent(), /Watson’s Bedroom/);
  } finally { await context.close(); }
});

test('core text and control color pairs meet WCAG AA contrast for normal text', async () => {
  const { context, page } = await openFresh();
  try {
    await reachObservations(page, /Give me a moment/);
    const pairs = await page.evaluate(() => {
      const pair = selector => {
        const style = getComputedStyle(document.querySelector(selector));
        return { selector, foreground: style.color, background: style.backgroundColor };
      };
      return [pair('body'), pair('.brand-txt small'), pair('.choice'), pair('.instruction'), pair('.footnote'), pair('.mini-btn')];
    });
    await page.getByRole('button', { name: 'Look at the glove' }).click();
    await page.getByRole('button', { name: /Case File/ }).click();
    await page.getByRole('tab', { name: 'Evidence Board' }).click();
    const boardPairs = await page.evaluate(() => {
      const effectiveBackground = element => {
        for (let current = element; current; current = current.parentElement) {
          const color = getComputedStyle(current).backgroundColor;
          if (color !== 'rgba(0, 0, 0, 0)' && color !== 'transparent') return color;
        }
        return getComputedStyle(document.body).backgroundColor;
      };
      return ['.case-tab[aria-selected="true"]','.case-tab[aria-selected="false"]','.board-intro','.board-section h3','.board-evidence','.board-evidence b','.board-evidence p','.evidence-type']
        .map(selector => { const element=document.querySelector(selector);const style=getComputedStyle(element);return {selector,foreground:style.color,background:effectiveBackground(element)}; });
    });
    const luminance = color => {
      const channels = color.match(/[\d.]+/g).slice(0, 3).map(value => Number(value) / 255).map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
      return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
    };
    for (const item of [...pairs,...boardPairs]) {
      const values = [luminance(item.foreground), luminance(item.background)].sort((a, b) => b - a);
      const ratio = (values[0] + 0.05) / (values[1] + 0.05);
      assert.ok(ratio >= 4.5, `${item.selector} contrast is ${ratio.toFixed(2)}:1`);
    }
  } finally { await context.close(); }
});

test('restart paths both require confirmation and preserve the Teacher Mode setting', async () => {
  const { context, page } = await openFresh();
  try {
    await reachObservations(page, /Give me a moment/);
    await page.getByRole('button', { name: 'Look at the glove' }).click();
    await page.getByRole('button', { name: 'Examine the left sleeve' }).click();
    await page.getByRole('button', { name: 'Watch her expression' }).click();
    await page.getByRole('button', { name: /Teacher Mode: OFF/ }).click();
    page.once('dialog', dialog => dialog.dismiss());
    await page.getByRole('button', { name: /Restart/ }).click();
    assert.match(await page.locator('#panelTitle').textContent(), /Woman in Black/);
    assert.equal(await page.locator('#badge').textContent(), '3');
    await solveDeduction(page);
    await page.getByRole('button', { name: 'She came by train and travelled along a muddy road.' }).click();
    await page.getByRole('button', { name: /Hear the visitor’s story/ }).click();
    await interviewAndClose(page);
    page.once('dialog', dialog => dialog.dismiss());
    await page.getByRole('button', { name: 'Play Chapter I again' }).click();
    assert.match(await page.locator('#panelTitle').textContent(), /Words She Cannot Forget/);
    assert.equal(await page.locator('#badge').textContent(), '7');
    page.once('dialog', dialog => dialog.accept());
    await page.getByRole('button', { name: 'Play Chapter I again' }).click();
    assert.match(await page.locator('#panelTitle').textContent(), /An Early Visitor/);
    assert.equal(await page.locator('#badge').textContent(), '0');
    assert.equal(await page.getByRole('button', { name: /Teacher Mode: ON/ }).getAttribute('aria-pressed'), 'true');
  } finally { await context.close(); }
});

test('keyboard navigation, case dialog Escape, small mobile layout, and reduced motion', async () => {
  const context = await browser.newContext({ viewport: { width: 375, height: 812 }, reducedMotion: 'reduce' });
  await serveLocalApp(context);
  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  const noOverflow = async () => {
    const size = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scrollWidth: document.documentElement.scrollWidth, viewport: innerWidth, media: matchMedia('(max-width:930px)').matches, offenders: [...document.querySelectorAll('body *')].map(el => ({ tag: el.tagName, id: el.id, className: el.className, right: Math.round(el.getBoundingClientRect().right), width: Math.round(el.getBoundingClientRect().width) })).filter(el => el.right > innerWidth + 1).slice(0,10) }));
    assert.equal(size.scrollWidth, size.width, JSON.stringify(size));
  };
  const tab = () => page.keyboard.press('Tab');
  const enter = () => page.keyboard.press('Enter');
  const tabUntil = async pattern => {
    const seen = [];
    for (let i = 0; i < 18; i++) {
      const focused = await page.evaluate(() => ({ tag: document.activeElement.tagName, text: document.activeElement.innerText || document.activeElement.textContent || '' }));
      seen.push(`${focused.tag}:${focused.text}`);
      if (focused.tag === 'BUTTON' && pattern.test(focused.text)) return;
      await tab();
    }
    assert.fail(`Keyboard focus did not reach ${pattern}; saw ${seen.join(' -> ')}`);
  };
  try {
    await page.goto(pageUrl);
    await tabUntil(/Begin the investigation/i);
    assert.match(await page.evaluate(() => document.activeElement.textContent), /Begin the investigation/);
    await enter();
    assert.equal(await page.evaluate(() => document.activeElement.id), 'panelTitle');
    assert.match(await page.locator('#panelTitle').textContent(), /Watson’s Bedroom/);
    await noOverflow();
    await tabUntil(/Who is she, Holmes/); await enter();
    assert.match(await page.locator('#panelTitle').textContent(), /A Woman in Black/);
    await tabUntil(/Look at the glove/); await enter();
    assert.equal(await page.evaluate(() => document.activeElement.innerText.includes('Look at the glove')), true);
    await noOverflow();
    await tabUntil(/Examine the left sleeve/); await enter();
    await tabUntil(/Watch her expression/); await enter();
    await noOverflow();
    await tabUntil(/Make a deduction/i); await enter();
    assert.match(await page.locator('#panelTitle').textContent(), /What Can You Conclude/);
    await tabUntil(/CONTINUE TO HOLMES’S QUESTION/i); await enter();
    await tabUntil(/She came by train and travelled along a muddy road/); await enter();
    assert.equal(await page.evaluate(() => document.activeElement.classList.contains('action')), true);
    await noOverflow();
    await enter();
    await tabUntil(/Tell us about Stoke Moran/); await enter();
    await tabUntil(/What happened to your sister/); await enter();
    await tabUntil(/Did Julia notice anything unusual/); await enter();
    await tabUntil(/What did Julia say\?/i); await enter();
    assert.match(await page.locator('#panelTitle').textContent(), /Words She Cannot Forget/);
    await noOverflow();
    await tabUntil(/Review Watson’s Case File/i); await enter();
    assert.equal(await page.locator('#caseDialog').evaluate(el => el.open), true);
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#caseDialog').evaluate(el => el.open), false);
    assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Review Watson’s Case File');
    assert.equal(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches), true);
    await noOverflow();
    assert.deepEqual(pageErrors, []);
  } finally { await context.close(); }
});
