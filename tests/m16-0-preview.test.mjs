import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { chromium } from 'playwright';
import { createRequestHandler } from '../tools/serve.mjs';
import { SAVE_KEY } from '../src/engine/state.js';

const server = createServer(createRequestHandler(process.cwd()));
let browser, base;
before(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  base = 'http://127.0.0.1:' + server.address().port + '/previews/';
  browser = await chromium.launch({channel:'chrome', headless:true});
});
after(async () => {
  await browser?.close();
  server.closeAllConnections();
  server.close();
});
async function open(t, width = 1280, file = 'the-night-watch.html', disableSound = false) {
  const page = await browser.newPage({viewport:{width,height:800},reducedMotion:'reduce'});
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', r => {if (!r.url().startsWith(new URL(base).origin + '/'))errors.push(r.url());});
  await page.addInitScript(([key, mute]) => {
    localStorage.setItem(key,'untouched');
    if(mute)window.AudioContext = undefined;
  }, [SAVE_KEY,disableSound]);
  t.after(async () => {
    const saved = await page.evaluate(key=>[localStorage.length,localStorage.getItem(key)],SAVE_KEY);
    await page.close();
    assert.deepEqual(errors,[]);
    assert.deepEqual(saved,[1,'untouched']);
  });
  await page.goto(base+file);
  return page;
}

test('IV · keyboard, wrong answer, retry, back, correct sequence, final notes and restart', async t => {
  const p = await open(t);
  const forward = () => p.press('#forward','Enter');
  const choose = n => p.locator('.choices button').nth(n).press('Enter');
  await p.keyboard.press('Tab');
  assert.equal(await p.evaluate(()=>document.activeElement.tagName),'SUMMARY');
  await p.keyboard.press('Tab');
  await p.keyboard.press('Enter');
  assert.match(await p.innerText('#feedback'),/Look at the room/);
  await choose(1);
  await forward();
  assert.match(await p.innerText('#title'),/bed/);
  await choose(0);
  await forward();
  await forward();
  await choose(2);
  await forward();
  for(const n of [0,1,2]) await choose(n);
  assert.match(await p.innerText('#feedback'),/Try once more/);
  await p.keyboard.press('Enter');
  for(const n of [1,2,0])await choose(n);
  assert.match(await p.innerText('#feedback'),/order I remember/);
  await forward();
  await p.click('#back');
  assert.match(await p.innerText('#activity'),/First light/);
  await forward();
  await choose(1);
  await forward();
  await choose(2);
  await forward();
  assert.equal(await p.locator('.paper p').count(),8);
  assert.match(await p.innerText('.paper'),/What made the whistle/);
  await forward();
  assert.equal(await p.locator('#entries p').count(),1);
  assert.equal(await p.locator('#back').isVisible(),false);
});

test('IV · mobile text-only route even when Web Audio is unavailable', async t => {
  const p = await open(t,320,'the-night-watch.html',true);
  for(let i=0;i<7;i++){
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
    if(i===3){
      await p.click('#cues button');
      assert.match(await p.innerText('#soundState'),/unavailable/);
    }
    await p.click('#forward');
  }
  assert.equal(await p.innerText('#title'),'At the door');
  assert.doesNotMatch(await p.innerText('.paper'),/My question/);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
});
test('IV · cues play on request, stop, replay and end on navigation', async t => {
  const p = await open(t,390);
  for(let i=0;i<3;i++)await p.click('#forward');
  for(const count of [1,1,2]){
    assert.equal(await p.isVisible('#stop'),false);
    assert.equal(await p.locator('#cues button').count(),count);
    for(let i=0;i<count;i++){
      const clip = p.locator('#cues button').nth(i);
      await clip.click();
      await p.click('#stop');
      await clip.click();
      await p.waitForSelector('#stop');
      assert.match(await p.innerText('#soundState'),/Playing/);
    }
    await p.click('#forward');
    assert.equal(await p.isVisible('#stop'),false);
  }
});
test('Listening comparison · ten local MP3 clips, sequence and manual stop', async t => {
  const p = await open(t,390,'poslech-srovnani.html');
  assert.equal(await p.locator('audio').count(),10);
  const durations = await p.locator('audio').evaluateAll(clips=>Promise.all(clips.map(c=>new Promise((resolve,reject)=>{
    c.onloadedmetadata=()=>resolve(c.duration);
    c.onerror=()=>reject(Error(c.src));
    c.load();
  }))));
  assert.ok(durations.every(n=>n>0));
  await p.locator('section button').first().click();
  await p.waitForFunction(()=>!document.querySelector('audio').paused);
  // The local static server can report Infinity until the stream ends.
  await p.locator('audio').first().evaluate(a=>{a.playbackRate=8;});
  await p.waitForFunction(()=>!document.querySelectorAll('audio')[1].paused,null,{timeout:10000});
  assert.match(await p.innerText('#now'),/16/);
  await p.click('#stop');
  assert.equal(await p.locator('audio').evaluateAll(clips=>clips.every(c=>c.paused)),true);
});
