const { after, before, test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const root = path.resolve(__dirname, '..');
let browser;
before(async () => { browser = await chromium.launch({ headless:true, ...(process.platform==='win32'?{channel:'chrome'}:{}) }); });
after(async () => { if(browser) await browser.close(); });

async function open(host, query) {
  const context=await browser.newContext();
  await context.route(`http://${host}/**`, route => {
    const url=new URL(route.request().url());
    if(url.pathname==='/'||url.pathname==='/index.html') return route.fulfill({status:200,contentType:'text/html; charset=utf-8',body:fs.readFileSync(path.join(root,'index.html'),'utf8')});
    const file=path.resolve(root,`.${decodeURIComponent(url.pathname)}`);
    if(!file.startsWith(root+path.sep)||!fs.existsSync(file)) return route.fulfill({status:404,body:'Not found'});
    const contentType=file.endsWith('.js')?'text/javascript; charset=utf-8':file.endsWith('.json')?'application/json; charset=utf-8':file.endsWith('.png')?'image/png':'application/octet-stream';
    return route.fulfill({status:200,contentType,body:fs.readFileSync(file)});
  });
  const page=await context.newPage();
  await page.addInitScript(()=>{
    window.audioEvents=[];
    window.Audio=class {
      constructor(src){this.src=src;this.dataset={};this.paused=true;this.onended=null;this.onerror=null;this.onpause=null;window.audioEvents.push({event:'create',src});}
      play(){this.paused=false;window.audioEvents.push({event:'play',src:this.src});return Promise.resolve();}
      pause(){this.paused=true;window.audioEvents.push({event:'pause',src:this.src});}
      removeAttribute(name){if(name==='src')this.src='';}
      load(){window.audioEvents.push({event:'release',src:this.src});}
    };
  });
  await page.goto(`http://${host}/?chapter=ch02${query}`);
  return {context,page};
}

async function completeChapterTwo(page) {
  await page.getByRole('button',{name:/You may take your time/}).click();
  await page.getByRole('button',{name:/The marks prove/}).click();
  await page.getByRole('button',{name:/Five marks are visible/}).click();
  await page.getByRole('button',{name:/Continue/}).click();
  await page.getByRole('button',{name:/The whistle caused Julia/}).click();
  await page.getByRole('button',{name:/The whistle and her last words/}).click();
  await page.getByRole('button',{name:/Continue/}).click();
  await page.getByRole('button',{name:/Say nothing/}).click();
  await page.getByRole('button',{name:/After Roylott leaves/}).click();
  await page.getByRole('button',{name:/A strong man must/}).click();
  await page.getByRole('button',{name:/Roylott bent the poker here/}).click();
  await page.getByRole('button',{name:/Wait for Holmes/}).click();
  await page.getByRole('button',{name:/The will proves/}).click();
  await page.getByRole('button',{name:/A daughter’s marriage could reduce the income/}).click();
  await page.getByRole('button',{name:/Continue/}).click();
  await page.getByRole('button',{name:/What can we observe for ourselves/}).click();
}

test('loopback developer bridge opens S01, stops Chapter II audio, preserves save, and returns safely', async () => {
  const {context,page}=await open('127.0.0.1','&devPreview=ch03');
  try {
    await completeChapterTwo(page);
    assert.equal(await page.locator('#panelTitle').innerText(),'The Journey Begins');
    const saveBefore=await page.evaluate(()=>localStorage.getItem('baker-street-save:v2:case.speckled-band'));
    const parsed=JSON.parse(saveBefore);
    assert.equal(parsed.activeChapterId,'ch02');
    assert.equal(parsed.chapters.ch02.completed,true);
    assert.equal('ch03' in parsed.chapters,false);
    const clueIds=parsed.chapters.ch02.clues;
    await page.getByRole('button',{name:/Play audio:/}).first().click();
    await page.getByRole('button',{name:/Continue to Chapter III S01/}).click();
    const scene=page.locator('dialog[aria-label="Chapter III developer preview"] [data-scene-id]');
    await scene.waitFor();
    assert.equal(await scene.getAttribute('data-scene-id'),'ch03.s01.arrival-leatherhead');
    assert.match(await scene.innerText(),/Leatherhead/);
    assert.ok((await page.evaluate(()=>window.audioEvents)).some(item=>item.event==='pause'),'Chapter II audio is stopped at entry');
    assert.equal(await page.evaluate(()=>localStorage.getItem('baker-street-save:v2:case.speckled-band')),saveBefore,'entering the preview does not mutate the production save');
    await page.getByRole('button',{name:'Return to completed Chapter II'}).click();
    assert.equal(await page.locator('#panelTitle').innerText(),'The Journey Begins');
    assert.equal(await page.evaluate(()=>localStorage.getItem('baker-street-save:v2:case.speckled-band')),saveBefore,'returning preserves Chapter II save exactly');
    assert.deepEqual(JSON.parse(await page.evaluate(()=>localStorage.getItem('baker-street-save:v2:case.speckled-band'))).chapters.ch02.clues,clueIds);
    await page.reload();
    assert.equal(await page.locator('#panelTitle').innerText(),'The Journey Begins','reload restores the completed Chapter II checkpoint');
    const afterReload=JSON.parse(await page.evaluate(()=>localStorage.getItem('baker-street-save:v2:case.speckled-band')));
    assert.equal(afterReload.activeChapterId,'ch02');
    assert.equal('ch03' in afterReload.chapters,false);
  } finally { await context.close(); }
});

test('Chapter III bridge is absent without the developer flag and on a non-loopback host', async () => {
  for (const [host,query] of [['127.0.0.1',''],['m04.test','&devPreview=ch03']]) {
    const {context,page}=await open(host,query);
    try {
      await completeChapterTwo(page);
      assert.equal(await page.getByRole('button',{name:/Continue to Chapter III S01/}).count(),0,`${host}${query} has no bridge`);
      assert.equal(JSON.parse(await page.evaluate(()=>localStorage.getItem('baker-street-save:v2:case.speckled-band'))).activeChapterId,'ch02');
    } finally { await context.close(); }
  }
});
