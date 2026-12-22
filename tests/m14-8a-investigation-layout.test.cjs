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

test('M15.2 field notes keep M14.8A geometry, touch and keyboard access through all three activities', async t => {
  const browser = await chromium.launch({ headless:true, ...(process.platform === 'win32' ? { channel:'chrome' } : {}) });
  const serverModule = await import('../tools/serve.mjs');
  const server = createServer(serverModule.createRequestHandler(root));
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  t.after(async () => { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); await browser.close(); });

  const context = await browser.newContext({ viewport:{width:1280,height:900}, hasTouch:true });
  await context.addInitScript(save => {
    if (!localStorage.getItem('baker-street-save:v2:case.speckled-band')) {
      localStorage.setItem('baker-street-save:v2:case.speckled-band', JSON.stringify(save));
    }
  }, completedWithHistory);
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:${server.address().port}/?chapter=ch03&devProduction=ch03`);
  await page.locator('.ch03-production').waitFor();
  await page.getByRole('button', { name:'Continue to the house' }).click();
  await page.getByRole('button', { name:/stay with you/i }).click();
  await page.getByRole('button', { name:/I can see scaffolding/i }).click();
  await page.getByRole('button', { name:'Continue' }).click();

  await page.getByRole('button',{name:'Continue to the shutter test'}).click();
  const click = name => page.getByRole('button',{name,exact:typeof name==='string'}).click();
  const room = page.locator('.field-notes');
  const save = () => page.evaluate(() => JSON.parse(localStorage.getItem('baker-street-save:v2:case.speckled-band')));
  const inspectRoom = async (count) => {
    await room.waitFor();
    await room.locator('img').evaluate(image=>image.decode());
    for (const width of [320,390,768,930,931,1280,1920]) {
      await page.setViewportSize({width,height:900});
      const stats = await room.evaluate(element=>{
        const frame=element.querySelector('.field-frame').getBoundingClientRect();
        const img=element.querySelector('img');
        return {
          ratio:frame.width/frame.height, width:frame.width, natural:img.naturalWidth,
          imageWidth:img.getBoundingClientRect().width, overflow:element.scrollWidth-element.clientWidth,
          documentOverflow:document.documentElement.scrollWidth-innerWidth,
          controls:[...element.querySelectorAll('.field-frame button')].map(button=>{
            const r=button.getBoundingClientRect();
            const x=r.left+r.width/2, y=r.top+r.height/2;
            return {width:r.width,height:r.height,inside:x>=frame.left&&x<=frame.right&&y>=frame.top&&y<=frame.bottom};
          })
        };
      });
      assert.ok(stats.width>0 && stats.width<stats.natural && Math.abs(stats.ratio-1.5)<.02, JSON.stringify(stats));
      assert.ok(Math.abs(stats.width-stats.imageWidth)<1 && stats.overflow<=1 && stats.documentOverflow<=1,JSON.stringify(stats));
      assert.equal(stats.controls.length,count);
      assert.ok(stats.controls.every(r=>r.inside && r.width>=44 && r.height>=44),JSON.stringify(stats));
      assert.equal(await room.locator('details button').count(),count);
    }
    await page.setViewportSize({width:390,height:844});
  };

  await inspectRoom(3);
  const clueIds=(await save()).chapters.ch03.clues;
  const pins=room.locator('.field-pin');
  await pins.first().tap();
  await pins.nth(1).tap();
  await pins.last().tap();
  await click('Check my map');
  assert.match(await room.locator('.field-feedback').innerText(),/Helen move/);
  await click('Try again');
  await pins.nth(1).tap();
  assert.match(await room.locator('.field-heading p').innerText(),/Helen’s former room/);
  await page.reload();
  await room.waitFor();
  assert.equal(await pins.nth(1).innerText(),'Julia');
  assert.match(await room.locator('.field-heading p').innerText(),/Helen’s former room/);
  await room.locator('summary').first().click();
  await room.locator('details button').nth(2).focus();
  await page.keyboard.press('Enter');
  await pins.first().tap();
  await click('Check my map');
  assert.deepEqual((await save()).chapters.ch03.clues,clueIds);
  await click('Return to the story');
  await click('Continue');

  await inspectRoom(4);
  await click('At the fireplace');
  assert.match(await room.locator('.field-feedback').innerText(),/pillow/);
  await click('Give me a hint');
  await click('Give me a hint');
  assert.equal(await room.locator('.field-area.hint').count(),1);
  await page.reload();
  await room.waitFor();
  assert.equal(await room.locator('.field-area.hint').count(),1);
  await room.locator('.field-area').nth(2).tap();
  await page.reload();
  await room.waitFor();
  assert.match(await room.locator('h3').innerText(),/Follow/);
  await room.locator('summary').first().click();
  await room.locator('details button').last().focus();
  await page.keyboard.press('Enter');
  await click(/As a fact Holmes/);
  assert.match(await room.locator('.field-feedback').innerText(),/not pulled/);
  await click(/As Helen.s belief/);
  await page.reload();
  await click('Return to the story');
  await click('Continue');
  for(const name of ['saucer','chair','lash']){
    assert.equal(await room.isVisible(),false,'future objects stay hidden');
    await click('Continue to the '+name);
  }
  await inspectRoom(0);
  await click('I can see it');
  assert.equal(await room.locator('.field-record p').count(),0);
  await click('Helen told me');
  const before=await save();
  await page.reload();
  await room.waitFor();
  assert.equal(await room.locator('.field-record p').count(),1);
  assert.deepEqual(await save(),before,'restore never grants a clue or writes progress');
  for(const response of ['I can see it','Still a question','I can see it']) await click(response);
  assert.equal(await room.locator('.field-record p').count(),4);
  await click('Return to the story');
  await click('Continue');
  assert.equal((await save()).chapters.ch03.clues.length,7);
  assert.equal((await save()).chapters.ch03.sceneId,'ch03.s06.before-nightfall');
  await context.close();
});
