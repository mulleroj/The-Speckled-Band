const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { createServer } = require('node:http');

const root = path.resolve(__dirname, '..');
const sha256 = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');

function readRuntime() {
  const parts = ['', 'ch05/'].map(folder=>JSON.parse(fs.readFileSync(
    path.join(root,'assets/audio/case01',folder,'audio-runtime-manifest.json'),'utf8')));
  for(const part of parts)assert.equal(part.audioMomentCount,part.items.length);
  assert.deepEqual(parts.map(p=>p.items.length),[157,19]);
  assert.ok(parts[0].items.every(r=>r.chapterId!=='ch05'||/^ch05\.s0[12]$/.test(r.sceneId)));
  assert.ok(parts[1].items.every(r=>/^ch05\.s0[345]$/.test(r.sceneId)));
  return {items:parts.flatMap(p=>p.items)};
}

test('runtime manifests match recordings for chapters II–V in story queues', () => {
  const runtime = readRuntime();
  const audit = JSON.parse(fs.readFileSync(path.join(root, 'artifacts/audio-runtime/M12_3_AUDIO_PROVENANCE_AUDIT.json'), 'utf8'));
  const iv = JSON.parse(fs.readFileSync(path.join(root, 'artifacts/audio-runtime/M17_2_CH04_SELECTION.json'), 'utf8'));
  const confirmed = JSON.parse(fs.readFileSync(path.join(root, 'artifacts/audio-runtime/M17_5_CH04_SELECTION.json'), 'utf8'));
  const pilot = new Set(iv.items.map(i=>i.audioMomentId));
  assert.deepEqual(confirmed.items.filter(i=>pilot.has(i.audioMomentId)),iv.items);
  const added = confirmed.items.filter(i=>!pilot.has(i.audioMomentId));
  const groups = Array.from({length:7},(_,i)=>added.filter(r=>r.audioMomentId.startsWith('ch04.s0'+(i+1)+'.')).map(r=>r.variant).join(''));
  assert.equal(confirmed.selectionCode,'IV BB ABBB BBABBA BABB BBA BBBB BBBB');
  assert.equal('IV '+groups.join(' '),confirmed.selectionCode);
  assert.equal(new Set(confirmed.items.map(i=>i.generationId)).size,30);
  assert.ok(confirmed.items.every(i=>i.selectionStatus==='AUTHOR_CONFIRMED'));
  for(const item of added) assert.equal(item.sourcePath,'artifacts/m17-3-ch04-voices/'+item.audioMomentId+'__'+item.variant+'.mp3');
  const final = JSON.parse(fs.readFileSync(path.join(root, 'artifacts/audio-runtime/M18_2_CH05_SELECTION.json'), 'utf8'));
  const selected = [1,2,3,4,5].map(i=>final.items.filter(r=>r.audioMomentId.startsWith('ch05.s0'+i+'.')).map(r=>r.variant).join(''));
  assert.equal(final.selectionCode,'V BB AB AABBBB BBABBBABBBA BB');
  assert.equal('V '+selected.join(' '),final.selectionCode);
  assert.equal(new Set(final.items.map(r=>r.generationId)).size,23);
  for(const item of final.items){
    assert.equal(item.selectionStatus,'AUTHOR_CONFIRMED');
    assert.equal(item.sourcePath,'artifacts/m18-1-ch05-voices/'+item.audioMomentId+'__'+item.variant+'.mp3');
  }
  const all = [...audit.items,...confirmed.items,...final.items];
  assert.equal(runtime.items.length,176);
  assert.deepEqual(iv.items.map(i=>[i.audioMomentId,i.variant]),[
    ['ch04.s01.narrator.01','A'],['ch04.s01.holmes.03','A'],['ch04.s01.watson.04','B']
  ]);
  assert.equal(new Set(iv.items.map(i=>i.generationId)).size,3);
  assert.ok(iv.items.every(i=>i.selectionStatus==='AUTHOR_CONFIRMED'));
  assert.equal(audit.items.length, 123);
  assert.equal(new Set(runtime.items.map(item => item.audioMomentId)).size, 176);
  assert.equal(new Set(runtime.items.map(item => item.audioPath)).size, 176);
  assert.deepEqual(runtime.items.map(item => item.audioMomentId), all.map(item => item.audioMomentId));
  const statuses = audit.items.reduce((counts, item) => counts.set(item.selectionStatus, (counts.get(item.selectionStatus) || 0) + 1), new Map());
  assert.deepEqual(Object.fromEntries(statuses), { VERIFIED_FINAL: 35, AUTHOR_CONFIRMED: 53, AUTHOR_REVIEW_SELECTION_ONLY: 35 });
  assert.deepEqual(audit.gameEventMappingSummary, {
    activePlayableMappings: 53,
    chapterThreeSourceMappings: 70,
    chapterThreeBlockedFromGameplay: 70,
    unmappedOrAmbiguous: 0,
    note: 'Source mappings follow the queue source text block and exact text. Chapter III mappings identify authored data only; they are not runtime gameplay links while Chapter III is planned.'
  });
  assert.equal(audit.items.filter(item => item.gameEventMapping?.status === 'LINKED_TO_ACTIVE_GAME_BLOCK').length, 53);
  assert.equal(audit.items.filter(item => item.gameEventMapping?.status === 'SOURCE_EVENT_IDENTIFIED_CHAPTER_PLANNED').length, 70);
  for (const [index, entry] of runtime.items.entries()) {
    const evidence = all[index];
    assert.equal(entry.text,evidence.approvedText);
    assert.ok(entry.audioMomentId.startsWith(entry.chapterId+'.'));
    assert.equal(evidence.runtimePath, entry.audioPath);
    assert.equal(evidence.runtimeSha256, evidence.sourceSha256);
    assert.equal(sha256(path.join(root, entry.audioPath.slice(1))), evidence.sourceSha256);
    assert.match(entry.audioPath, /^\/assets\/audio\/case01\/ch0[2345]\/story\//);
    assert.equal(entry.audioMomentId, evidence.audioMomentId);
  }
});

test('all 176 runtime audio paths return MP3 responses without 404s', async t => {
  const { createRequestHandler } = await import('../tools/serve.mjs');
  const runtime = readRuntime();
  const server = createServer(createRequestHandler(root));
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const base = `http://127.0.0.1:${server.address().port}`;
  for (const item of runtime.items) {
    const response = await fetch(new URL(item.audioPath, base));
    assert.equal(response.status, 200, item.audioMomentId);
    assert.match(response.headers.get('content-type'), /audio\/mpeg/, item.audioMomentId);
    assert.ok((await response.arrayBuffer()).byteLength > 0, item.audioMomentId);
  }
});
