const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createServer } = require('node:http');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const root = path.resolve(__dirname, '..');
const fixture = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/m14-2/save-v3-stage1.json'), 'utf8'));
const completedWithHistory = {
  ...fixture.existingChapterIAndII,
  activeChapterId:'ch02',
  chapters:{ ...fixture.existingChapterIAndII.chapters, ch02:fixture.completedChapterII.chapters.ch02 }
};

test('the shared player manifest retains all 70 approved Chapter III moment IDs and scene paths', async () => {
  const { chapterThree } = await import('../src/content/ch03.js');
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'assets/audio/case01/audio-runtime-manifest.json'), 'utf8'));
  const items = manifest.items.filter(item => item.chapterId === 'ch03');
  assert.equal(items.length, 70);
  assert.equal(new Set(items.map(item => item.audioMomentId)).size, 70);
  const storyTexts = Object.values(chapterThree.story).flat().map(block => block.text);
  const responseTexts = Object.values(chapterThree.dialogueChoiceGroups).flatMap(group => group.choices.flatMap(choice => [choice.text, choice.reply].filter(Boolean)));
  const approvedAudioTexts = new Set([...storyTexts, ...responseTexts]);
  assert.equal(new Set(items.map(item => item.text)).size, 70);
  for (const item of items) assert.ok(approvedAudioTexts.has(item.text), `approved Chapter III copy for ${item.audioMomentId}`);
  for (const item of items) {
    assert.ok(chapterThree.sceneIds.includes(item.sceneId), item.audioMomentId);
    assert.ok(item.audioMomentId.startsWith(`${item.sceneId.split('.').slice(0, 2).join('.')}.`), item.audioMomentId);
    assert.equal(item.audioPath, `/assets/audio/case01/ch03/story/${item.audioMomentId}.mp3`);
  }
});

test('M14.6 linked route requires Chapter II and keeps rehearsal on loopback', async () => {
  const main = fs.readFileSync(path.join(root, 'src/main.js'), 'utf8');
  const manifest = fs.readFileSync(path.join(root, 'src/content/case.js'), 'utf8');
  const routes = fs.readFileSync(path.join(root, 'src/content/scene-registry.js'), 'utf8');
  assert.match(main, /devProduction/);
  assert.match(main, /stored\.chapters\?\.ch02\?\.completed === true/);
  assert.match(manifest, /id: 'ch03',[\s\S]*?status: 'linked', entrySceneId: null, sceneIds: \[\]/);
  assert.doesNotMatch(routes, /chapterThree|ch03\.s0[1-6]/);
});

test('Chromium production route renders S01–S06, grants seven source events once, and restores without dispatch', async t => {
  const browser = await chromium.launch({ headless:true, ...(process.platform === 'win32' ? { channel:'chrome' } : {}) });
  const serverModule = await import('../tools/serve.mjs');
  const server = createServer(serverModule.createRequestHandler(root));
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  t.after(async () => { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); await browser.close(); });
  const context = await browser.newContext({ viewport:{width:390,height:844}, hasTouch:true, isMobile:true });
  await context.addInitScript(save => { if (!localStorage.getItem('baker-street-save:v2:case.speckled-band')) localStorage.setItem('baker-street-save:v2:case.speckled-band', JSON.stringify(save)); }, completedWithHistory);
  await context.addInitScript(() => {
    window.audioEvents = [];
    window.confirmResult = false;
    window.confirmMessages = [];
    window.confirm = message => { window.confirmMessages.push(message); return window.confirmResult; };
    window.Audio = class {
      constructor(src) { this.src=src; this.dataset={}; this.paused=true; this.listeners={}; window.audioEvents.push({event:'create',src}); }
      play() { window.audioEvents.push({event:'play',src:this.src,id:this.dataset.audioMomentId}); if (window.failAudio) return Promise.reject(new Error('simulated playback failure')); this.paused=false; return Promise.resolve(); }
      pause() { this.paused=true; window.audioEvents.push({event:'pause',src:this.src}); this.listeners.pause?.(); }
      addEventListener(name,fn) { this.listeners[name]=fn; }
      removeAttribute(name) { if(name==='src') this.src=''; }
      load() { window.audioEvents.push({event:'release',src:this.src}); }
    };
  });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:${server.address().port}/?chapter=ch03&devProduction=ch03`);
  const rootView = page.locator('.ch03-production');
  await rootView.waitFor();
  const ids = [];
  const recordScene = async () => ids.push(await page.locator('.ch03-production__visual h2').innerText());
  await recordScene();
  await page.getByRole('button', { name:/Play audio:/ }).first().click();
  const firstAudio = (await page.evaluate(() => window.audioEvents)).find(item => item.event === 'play');
  assert.match(firstAudio.id, /^ch03\.s01\./, 'production audio keeps its approved Audio Moment ID');
  await page.getByRole('button', { name:'Continue to the house' }).click();
  assert.ok((await page.evaluate(() => window.audioEvents)).some(item => item.event === 'pause' && item.src.includes('/ch03/')), 'scene changes stop active audio');
  await recordScene();
  await page.evaluate(() => { window.failAudio = true; });
  await page.getByRole('button', { name:/Play audio:/ }).first().click();
  assert.match(await page.locator('.audio-playback-status[role="status"]').innerText(), /text remains available/i, 'audio failure leaves the story text available');
  await page.evaluate(() => { window.failAudio = false; });
  await page.getByRole('button', { name:/stay with you/i }).click();
  await page.getByRole('button', { name:/I can see scaffolding/i }).click();
  await page.getByRole('button', { name:'Continue' }).click();
  await recordScene();
  let save = async () => JSON.parse(await page.evaluate(() => localStorage.getItem('baker-street-save:v2:case.speckled-band')));
  let saved = await save();
  assert.deepEqual(saved.chapters.ch03.clues, ['bedroom-windows','room-order-report']);
  assert.equal(await page.locator('.field-notes').isVisible(),false);
  await page.getByRole('button', { name:/^Case File [0-9]+ this chapter$/ }).click();
  await page.getByRole('tab', {name:'Evidence Board'}).click();
  assert.equal(await page.locator('.board-evidence[data-evidence-id="bedroom-windows"], .board-evidence[data-evidence-id="room-order-report"]').count(), 2);
  assert.ok(await page.locator('.board-evidence[data-evidence-id]').count() > 2, 'read-only Chapter I and II history is included');
  assert.equal(await page.locator('[data-evidence-id="bedroom-windows"] b').innerText(), 'The Lawn-Facing Windows');
  assert.equal(await page.locator('[data-evidence-id="bedroom-windows"] .evidence-type').innerText(), 'Observation');
  await page.getByRole('button', { name:'Close ×' }).click();
  await page.getByRole('button', { name:'Continue to the shutter test' }).click();
  const pins = page.locator('.field-pin');
  await pins.nth(1).click();
  saved = await save();
  assert.deepEqual(saved.chapters.ch03.clues, ['bedroom-windows','room-order-report','julia-room-shutters']);
  assert.deepEqual(saved.chapters.ch03.resume.explorationState.field.rooms,[null,'Julia',null]);
  await page.reload();
  await rootView.waitFor();
  assert.equal(await pins.nth(1).innerText(),'Julia');
  await pins.nth(2).click();
  await pins.first().click();
  await page.getByRole('button',{name:'Check my map'}).click();
  await page.getByRole('button',{name:'Return to the story',exact:true}).click();
  await page.reload();
  await rootView.waitFor();
  assert.equal(await page.locator('.ch03-production__visual h2').innerText(), 'The Three Windows');
  assert.equal(await page.getByRole('button', { name:'Continue' }).count(), 1, 'accepted S03 activity is restored');
  await page.getByRole('button', { name:'Continue' }).click();
  await recordScene();
  await page.getByRole('button',{name:'Near the pillow'}).click();
  await page.getByRole('button',{name:'High on the right wall'}).click();
  await page.getByRole('button', { name:/As Helen's belief/i }).click();
  await page.getByRole('button',{name:'Return to the story',exact:true}).click();
  await page.reload();
  await rootView.waitFor();
  assert.equal(await page.locator('.ch03-production__visual h2').innerText(), 'Unusual Details');
  assert.equal(await page.getByRole('button', { name:'Continue' }).count(), 1, 'accepted S04 activity is restored');
  await page.getByRole('button', { name:'Continue' }).click();
  await recordScene();
  await page.getByRole('button', { name:'Continue to the saucer' }).click();
  await page.getByRole('button', { name:'Continue to the chair' }).click();
  await page.getByRole('button', { name:'Continue to the lash' }).click();
  for (const name of ['Helen told me','I can see it','Still a question','I can see it','Return to the story']) {
    await page.getByRole('button',{name,exact:true}).click();
  }
  await page.reload();
  await rootView.waitFor();
  assert.equal(await page.locator('.ch03-production__visual h2').innerText(), "Roylott's Room");
  assert.equal(await page.getByRole('button', { name:'Continue' }).count(), 1, 'accepted S05 activity is restored');
  await page.getByRole('button', { name:'Continue' }).click();
  await recordScene();
  await page.getByRole('button', { name:/How will we know when Helen is ready/i }).click();
  await page.getByRole('button', { name:'Continue' }).click();
  assert.deepEqual(ids, ['Arrival at Leatherhead','The Old Manor','The Three Windows','Unusual Details',"Roylott's Room",'Before Nightfall']);
  saved = await save();
  assert.deepEqual(saved.chapters.ch03.clues, [
    'bedroom-windows','room-order-report','julia-room-shutters','julia-room-bell-rope',
    'julia-room-ventilator','roylott-room-milk-saucer','roylott-room-looped-lash'
  ]);
  assert.equal(new Set(saved.chapters.ch03.clues).size, 7);
  assert.equal(saved.chapters.ch03.completed, true);
  assert.equal(saved.chapters.ch02.completed, true);
  assert.ok(saved.chapters.ch01, 'Chapter I history remains present');
  assert.equal(saved.activeChapterId, 'ch02', 'chapter-local checkpoint does not change the public active chapter');
  await page.getByRole('button', { name:/^Case File [0-9]+ this chapter$/ }).click();
  await page.getByRole('tab', {name:'Evidence Board'}).click();
  const chapterThreeCards = await page.locator('.board-evidence[data-evidence-id]').evaluateAll(cards => cards
    .filter(card => ['bedroom-windows','room-order-report','julia-room-shutters','julia-room-bell-rope','julia-room-ventilator','roylott-room-milk-saucer','roylott-room-looped-lash'].includes(card.dataset.evidenceId))
    .map(card => [card.dataset.evidenceId, card.querySelector('b').textContent, card.querySelector('.evidence-type').textContent])
    .sort(([left], [right]) => left.localeCompare(right)));
  assert.deepEqual(chapterThreeCards, [
    ['bedroom-windows','The Lawn-Facing Windows','Observation'],
    ['room-order-report',"Helen's Room Order",'Testimony'],
    ['julia-room-shutters','The Shutter Test',"Holmes's Test"],
    ['julia-room-bell-rope','The Bell Rope','Observation & Test'],
    ['julia-room-ventilator','The Small Ventilator','Observation & Identification'],
    ['roylott-room-milk-saucer','The Saucer of Milk','Observation'],
    ['roylott-room-looped-lash','The Looped Lash','Observation']
  ].sort(([left], [right]) => left.localeCompare(right)));
  await page.getByRole('button', { name:'Close ×' }).click();
  const beforeCancel = await page.evaluate(() => localStorage.getItem('baker-street-save:v2:case.speckled-band'));
  await page.getByRole('button', { name:'Restart Chapter III' }).focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => localStorage.getItem('baker-street-save:v2:case.speckled-band')), beforeCancel, 'cancelled restart performs no save write');
  assert.match((await page.evaluate(() => window.confirmMessages)).at(-1), /Chapter I and II records will remain/);
  await page.evaluate(() => { window.confirmResult = true; });
  await page.getByRole('button', { name:'Restart Chapter III' }).tap();
  saved = await save();
  assert.deepEqual(saved.chapters.ch03.clues, [], 'confirmed restart clears only Chapter III evidence');
  assert.equal(saved.chapters.ch03.sceneId, 'ch03.s01.arrival-leatherhead');
  assert.equal(saved.chapters.ch03.completed, false);
  assert.deepEqual(saved.chapters.ch01, completedWithHistory.chapters.ch01, 'Chapter I history is preserved');
  assert.deepEqual(saved.chapters.ch02, completedWithHistory.chapters.ch02, 'Chapter II history is preserved');
  assert.equal(saved.activeChapterId, 'ch02');
  assert.equal(await page.evaluate(() => document.activeElement?.textContent), 'Arrival at Leatherhead', 'restart returns focus to the S01 heading');
  const clueCountBeforeReload = saved.chapters.ch03.clues.length;
  await page.reload();
  await rootView.waitFor();
  assert.equal((await save()).chapters.ch03.clues.length, clueCountBeforeReload, 'reload after restart dispatches no new evidence');
  await context.close();
});

test('a direct Chapter III request without completed Chapter II falls back to the public runtime', async t => {
  const browser = await chromium.launch({ headless:true, ...(process.platform === 'win32' ? { channel:'chrome' } : {}) });
  const serverModule = await import('../tools/serve.mjs');
  const server = createServer(serverModule.createRequestHandler(root));
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  t.after(async () => { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); await browser.close(); });
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${server.address().port}/?chapter=ch03&devProduction=ch03`);
  await page.waitForSelector('#panelTitle');
  assert.equal(await page.locator('.ch03-production').count(), 0);
  assert.equal(await page.locator('#panelTitle').innerText(), 'An Early Visitor');
});
