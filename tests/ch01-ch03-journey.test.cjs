const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const { createServer } = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const root = require('node:path').resolve(__dirname, '..');
let browser;
let baseUrl;
let gameUrl;
let stopLauncherServer = false;

before(async () => {
  browser = await chromium.launch({ headless:true, ...(process.platform==='win32'?{channel:'chrome'}:{}) });
  if (process.env.AUTHOR_PLAYTEST_BASE_URL) {
    baseUrl = new URL(process.env.AUTHOR_PLAYTEST_BASE_URL).origin;
    gameUrl = `${baseUrl}/?chapter=ch01&devPreview=ch03`;
  } else if (process.platform === 'win32') {
    const launcher = path.join(root, 'tools', 'start-full-game-author-playtest.ps1');
    const stopLauncher = path.join(root, 'tools', 'stop-full-game-author-playtest.ps1');
    const pidFile = path.join(os.tmpdir(), 'the-speckled-band-author-playtest.pid');
    const previousRecord = fs.existsSync(pidFile) ? fs.readFileSync(pidFile, 'utf8') : null;
    const started = spawnSync('powershell.exe', [
      '-NoLogo', '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', launcher, '-NoBrowser'
    ], { cwd:root, encoding:'utf8', timeout:30000 });
    if (started.error) throw started.error;
    assert.equal(started.status, 0, `Full-game launcher failed: ${started.stderr || started.stdout}`);
    const launchUrl = started.stdout.trim().split(/\r?\n/).filter(Boolean).at(-1);
    assert.ok(launchUrl, `Full-game launcher did not return a URL: ${started.stdout}`);
    baseUrl = new URL(launchUrl).origin;
    gameUrl = launchUrl;
    assert.notEqual(new URL(gameUrl).port, '4173', 'launcher isolates this full playtest from an older saved browser origin');
    const currentRecord = fs.existsSync(pidFile) ? fs.readFileSync(pidFile, 'utf8') : null;
    stopLauncherServer = Boolean(currentRecord && currentRecord !== previousRecord);
    process.env.AUTHOR_PLAYTEST_STOP_SCRIPT = stopLauncher;
  } else {
    const { createRequestHandler } = await import('../tools/serve.mjs');
    const { createServer } = require('node:http');
    const server = createServer(createRequestHandler(root));
    const testPort=Number(process.env.AUTHOR_PLAYTEST_TEST_PORT)||0;
    await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(testPort,'127.0.0.1',resolve);});
    baseUrl=`http://127.0.0.1:${server.address().port}`;
    gameUrl=`${baseUrl}/?chapter=ch01&devPreview=ch03`;
    globalThis.authorPlaytestTestServer = server;
  }
});

after(async () => {
  if(browser) await browser.close();
  const server = globalThis.authorPlaytestTestServer;
  if(server){server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
  if(stopLauncherServer && process.env.AUTHOR_PLAYTEST_STOP_SCRIPT) {
    const stopped = spawnSync('powershell.exe', [
      '-NoLogo', '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', process.env.AUTHOR_PLAYTEST_STOP_SCRIPT, '-Quiet'
    ], { cwd:root, encoding:'utf8', timeout:10000 });
    assert.equal(stopped.status, 0, `Could not stop the launcher-owned test server: ${stopped.stderr || stopped.stdout}`);
  }
});

async function completeChapterOne(page) {
  await page.getByRole('button',{name:'Begin the investigation'}).click();
  await page.getByRole('button',{name:/Who is she, Holmes/}).click();
  await page.getByRole('button',{name:'Look at the glove'}).click();
  await page.getByRole('button',{name:'Examine the left sleeve'}).click();
  await page.getByRole('button',{name:'Watch her expression'}).click();
  await page.getByRole('button',{name:'Make a deduction'}).click();
  await page.getByRole('button',{name:'Continue to Holmes’s question'}).click();
  await page.getByRole('button',{name:'She came by train and travelled along a muddy road.'}).click();
  await page.getByRole('button',{name:/Hear the visitor’s story/}).click();
  await page.getByRole('button',{name:/Did Julia notice anything unusual/}).click();
  await page.getByRole('button',{name:/Tell us about Stoke Moran/}).click();
  await page.getByRole('button',{name:/What happened to your sister/}).click();
  await page.getByRole('button',{name:/Did Julia notice anything unusual/}).click();
  await page.getByRole('button',{name:'Play Helen’s answer',exact:true}).click();
  await page.getByRole('button',{name:/What did Julia say\?/}).click();
  await page.getByRole('button',{name:/Continue to Chapter II/}).waitFor();
}

async function completeChapterTwo(page) {
  const expectScene = async number => assert.equal(await page.locator('#panelOverline').textContent(),`Chapter II · Scene ${number}/6`);
  await expectScene(1);
  await page.getByRole('button',{name:/You may take your time/}).click();
  await page.getByRole('button',{name:/The marks prove/}).click();
  await page.getByRole('button',{name:/Five marks are visible/}).click();
  await page.getByRole('button',{name:/Continue/}).click();
  await expectScene(2);
  await page.getByRole('button',{name:/The whistle caused Julia/}).click();
  await page.getByRole('button',{name:/The whistle and her last words/}).click();
  await page.getByRole('button',{name:/Continue/}).click();
  await expectScene(3);
  await page.getByRole('button',{name:/Say nothing/}).click();
  await page.getByRole('button',{name:/After Roylott leaves/}).click();
  await expectScene(4);
  await page.getByRole('button',{name:/A strong man must/}).click();
  await page.getByRole('button',{name:/Roylott bent the poker here/}).click();
  await page.getByRole('button',{name:/Wait for Holmes/}).click();
  await expectScene(5);
  await page.getByRole('button',{name:/The will proves/}).click();
  await page.getByRole('button',{name:/A daughter’s marriage could reduce the income/}).click();
  await page.getByRole('button',{name:/Continue/}).click();
  await expectScene(6);
  await page.getByRole('button',{name:/What can we observe for ourselves/}).click();
}

async function completeChapterThreePreview(page) {
  const scene=page.locator('dialog[aria-label="Chapter III developer preview"] [data-scene-id]');
  const ids=[];
  await scene.waitFor();
  ids.push(await scene.getAttribute('data-scene-id'));
  await page.getByRole('button',{name:/Continue to S02 preview/}).click();
  ids.push(await scene.getAttribute('data-scene-id'));
  await page.locator('[data-choice-id="ch03.s02.choice.stay-near"]').click();
  await page.locator('[data-choice-id="ch03.s02.source.proved"]').click();
  await page.locator('[data-choice-id="ch03.s02.source.helen-belief"]').click();
  await page.getByRole('button',{name:'Continue to S03 preview'}).click();
  ids.push(await scene.getAttribute('data-scene-id'));
  await page.getByRole('button',{name:'Continue to the shutter check'}).click();
  await page.locator('[data-choice-id="ch03.s03.order.helen-julia-roylott"]').click();
  await page.locator('[data-choice-id="ch03.s03.order.roylott-julia-helen"]').click();
  await page.getByRole('button',{name:'Continue to S04 preview'}).click();
  ids.push(await scene.getAttribute('data-scene-id'));
  await page.locator('[data-choice-id="ch03.s04.rope.observation"]').click();
  await page.locator('[data-choice-id="ch03.s04.rope.helen-belief"]').click();
  await page.getByRole('button',{name:'Continue to S05 preview'}).click();
  ids.push(await scene.getAttribute('data-scene-id'));
  await page.getByRole('button',{name:'Continue to the saucer'}).click();
  await page.getByRole('button',{name:'Continue to the chair'}).click();
  await page.getByRole('button',{name:'Continue to the lash'}).click();
  await page.locator('[data-choice-id="ch03.s05.objects.animal"]').click();
  await page.locator('[data-choice-id="ch03.s05.objects.solution"]').click();
  await page.locator('[data-choice-id="ch03.s05.objects.neutral"]').click();
  await page.getByRole('button',{name:'Continue to S06 preview'}).click();
  ids.push(await scene.getAttribute('data-scene-id'));
  assert.deepEqual(await page.locator('[data-evidence-id]').evaluateAll(nodes=>nodes.map(node=>node.dataset.evidenceId)),[
    'bedroom-windows','room-order-report','julia-room-shutters','julia-room-bell-rope',
    'julia-room-ventilator','roylott-room-milk-saucer','roylott-room-looped-lash'
  ]);
  await page.locator('[data-choice-id="ch03.s06.question.signal"]').click();
  await page.getByRole('button',{name:'Finish Chapter III preview'}).click();
  assert.match(await page.locator('dialog [role="status"]').filter({hasText:/Chapter III preview complete/}).innerText(),/Chapter III preview complete/);
  return ids;
}

test('Chromium HTTP journey preserves Chapter I evidence and dev flag through Chapter II into S01–S06', async (t) => {
  t.diagnostic(`Launcher URL tested: ${gameUrl}`);
  const context=await browser.newContext();
  const page=await context.newPage();
  const oldOriginServer=createServer((_request,response)=>response.writeHead(200,{'content-type':'text/html; charset=utf-8'}).end('<!doctype html><title>Earlier author session</title>'));
  await new Promise((resolve,reject)=>{oldOriginServer.once('error',reject);oldOriginServer.listen(0,'127.0.0.1',resolve);});
  const oldOrigin=`http://127.0.0.1:${oldOriginServer.address().port}/`;
  const priorChapterTwoSave=JSON.stringify({
    format:'baker-street-save',version:3,caseId:'case.speckled-band',activeChapterId:'ch02',teacherMode:false,
    chapters:{ch02:{sceneId:'ch02.s06.journey-begins',approach:'',clues:['helen-wrist-marks','roylott-threat','bent-poker','marriage-income'],interviews:[],answer:null,feedback:'',choices:{'ch02.s06.next-question':'ch02.s06.choice.what-can-we-see'},completed:true}}
  });
  await page.addInitScript(()=>{
    window.audioEvents=[];
    window.Audio=class {
      constructor(src){this.src=src;this.dataset={};this.paused=true;this.listeners={};this.onended=null;this.onerror=null;this.onpause=null;window.audioEvents.push({event:'create',src});}
      addEventListener(name,handler){this.listeners[name]=handler;}
      play(){this.paused=false;window.audioEvents.push({event:'play',src:this.src});return Promise.resolve();}
      pause(){this.paused=true;window.audioEvents.push({event:'pause',src:this.src});this.listeners.pause?.();}
      removeAttribute(name){if(name==='src')this.src='';}
      load(){window.audioEvents.push({event:'release',src:this.src});}
    };
  });
  try {
    await page.goto(oldOrigin);
    await page.evaluate(save=>localStorage.setItem('baker-street-save:v2:case.speckled-band',save),priorChapterTwoSave);
    await page.goto(gameUrl);
    assert.equal(await page.evaluate(()=>localStorage.getItem('baker-street-save:v2:case.speckled-band')),null,'fresh launcher origin cannot inherit an earlier Chapter II save');
    assert.equal(await page.locator('#panelTitle').innerText(),'An Early Visitor','the launcher opens the first Chapter I scene');
    await page.getByRole('button',{name:'Chapters'}).click();
    assert.equal(await page.getByRole('dialog').getByRole('button',{name:/Chapter 3/}).isDisabled(),true,'Chapter III stays planned in normal chapter selection');
    await page.getByRole('button',{name:'Close ×'}).click();
    await completeChapterOne(page);

    const ch01Save=JSON.parse(await page.evaluate(()=>localStorage.getItem('baker-street-save:v2:case.speckled-band')));
    assert.equal(ch01Save.chapters.ch01.completed,true);
    assert.deepEqual(new Set(ch01Save.chapters.ch01.clues),new Set(['ticket','mud','fear','family','sister','whistle','lastwords']));
    assert.ok((await page.evaluate(()=>window.audioEvents)).some(item=>item.event==='pause'),'Chapter I audio is stopped during its scene changes');

    await page.getByRole('button',{name:/Continue to Chapter II/}).click();
    await page.waitForURL(url=>url.searchParams.get('chapter')==='ch02'&&url.searchParams.get('devPreview')==='ch03');
    assert.equal(await page.locator('#panelTitle').innerText(),'The Hidden Bruises');
    assert.equal(await page.locator('#panelOverline').textContent(),'Chapter II · Scene 1/6','a new journey renders the first Chapter II scene, not only the correct chapter identity');
    assert.match(await page.locator('#storyCopy').innerText(),/The fire had burned low\. Miss Stoner sat very still/,'the approved first-scene narrative is visible');
    assert.doesNotMatch(await page.locator('#storyCopy').innerText(),/Holmes and I were travelling down to Stoke Moran/,'the ending narration is absent from entry');
    const ch02Start=JSON.parse(await page.evaluate(()=>localStorage.getItem('baker-street-save:v2:case.speckled-band')));
    assert.equal(ch02Start.activeChapterId,'ch02');
    assert.deepEqual(ch02Start.chapters.ch01.clues,ch01Save.chapters.ch01.clues,'Chapter I evidence is retained in chapter history');
    assert.equal(await page.locator('#badge').innerText(),'1','Chapter II applies its expected entry observation');
    await page.getByRole('button',{name:'Chapters'}).click();
    assert.equal(await page.getByRole('dialog').getByRole('button',{name:/Chapter 3/}).isDisabled(),true);
    await page.getByRole('button',{name:'Close ×'}).click();

    await completeChapterTwo(page);
    const completedCh02=JSON.parse(await page.evaluate(()=>localStorage.getItem('baker-street-save:v2:case.speckled-band')));
    assert.ok(completedCh02.chapters.ch02.clues.includes('helen-wrist-marks'));
    assert.equal(new Set(completedCh02.chapters.ch02.clues).size,completedCh02.chapters.ch02.clues.length,'Chapter II evidence is unique after completion');
    await page.getByRole('button',{name:/Play audio:/}).first().click();
    const beforePreview=await page.evaluate(()=>localStorage.getItem('baker-street-save:v2:case.speckled-band'));
    await page.getByRole('button',{name:/Continue to Chapter III S01/}).click();
    assert.equal(await page.locator('dialog[aria-label="Chapter III developer preview"] [data-scene-id]').getAttribute('data-scene-id'),'ch03.s01.arrival-leatherhead');
    const audioEvents=await page.evaluate(()=>window.audioEvents);
    assert.ok(audioEvents.some(item=>item.event==='pause'&&item.src?.includes('/ch02/')),'M13.9 entry stops the active Chapter II clip');
    const ch03ids=await completeChapterThreePreview(page);
    assert.deepEqual(ch03ids,[
      'ch03.s01.arrival-leatherhead','ch03.s02.old-manor','ch03.s03.three-windows',
      'ch03.s04.unusual-details','ch03.s05.roylott-room','ch03.s06.before-nightfall'
    ]);
    assert.equal(await page.evaluate(()=>localStorage.getItem('baker-street-save:v2:case.speckled-band')),beforePreview,'Chapter III remains isolated from save-v3 through S06');
    const finalSave=JSON.parse(beforePreview);
    assert.equal(finalSave.activeChapterId,'ch02');
    assert.equal(finalSave.chapters.ch01.completed,true);
    assert.deepEqual(finalSave.chapters.ch01.clues,ch01Save.chapters.ch01.clues);
    assert.equal('ch03' in finalSave.chapters,false);
    const auditPage=await context.newPage();
    await auditPage.goto(oldOrigin);
    assert.equal(await auditPage.evaluate(()=>localStorage.getItem('baker-street-save:v2:case.speckled-band')),priorChapterTwoSave,'the prior saved Chapter II history remains untouched on its original origin');
    await auditPage.close();
  } finally { await context.close();oldOriginServer.closeAllConnections();await new Promise(resolve=>oldOriginServer.close(resolve)); }
});
