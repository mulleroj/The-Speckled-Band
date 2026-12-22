// Run from the repository root. Read only. JSON on stdout.
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { createRequestHandler } from './serve.mjs';

const read = file => readFileSync(file, 'utf8');
const manifest = ['', 'ch05/'].flatMap(folder=>{
  const data = JSON.parse(read('assets/audio/case01/'+folder+'audio-runtime-manifest.json'));
  assert.equal(data.audioMomentCount,data.items.length);
  return data.items;
});
const previous = JSON.parse(read('artifacts/audio-runtime/M12_3_AUDIO_PROVENANCE_AUDIT.json')).items;
const selected = JSON.parse(read('artifacts/audio-runtime/M17_5_CH04_SELECTION.json')).items;
assert.equal(previous.length,123);
assert.equal(selected.length,30);
const final = JSON.parse(read('artifacts/audio-runtime/M18_2_CH05_SELECTION.json')).items;
assert.equal(final.length,23);
const records = [...previous,...selected,...final];
const provenance = new Map(records.map(row => [row.audioMomentId, row]));
const files = new Map();
function add(id, file, expected, status) {
  const sha256 = createHash('sha256').update(readFileSync(file)).digest('hex');
  assert.equal(sha256, expected, file);
  assert(!files.has(file), file);
  files.set(file, { id, file, status, sha256 });
}
assert.equal(manifest.length, 176);
assert.equal(records.length, manifest.length);
assert.equal(new Set(manifest.map(row => row.audioMomentId)).size, manifest.length);
for (const { audioMomentId: id, audioPath, text } of manifest) {
  const row = provenance.get(id);
  assert.equal(row.runtimePath, audioPath, id);
  assert.equal(row.approvedText, text, id);
  add(id, audioPath.slice(1), row.runtimeSha256, row.selectionStatus);
}
const qa = read('docs/M07_4_HELEN_AUDIO_ASSETS_QA.md').split('\n');
for (const n of [1, 2, 3]) {
  const id = 'ch01.testimony.helen.answer-0' + n;
  const name = id + '.v01.mp3';
  const line = qa.find(line => line.includes(name) && line.includes('AUTHOR APPROVED'));
  add(id, 'assets/audio/case01/ch01/testimony/' + name,
    line.match(/[A-F0-9]{64}/)[0].toLowerCase(), 'M07_4_AUTHOR_APPROVED');
}
const root = 'assets/audio/case01';
const inventory = readdirSync(root, {recursive:true}).filter(f => /\.mp3$/i.test(f))
  .map(f => root + '/' + f.replaceAll('\\', '/'));
assert.deepEqual(inventory.sort(), [...files.keys()].sort());
const server = createServer(createRequestHandler(process.cwd()));
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
let browser;
try {
  browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();
  const base = 'http://127.0.0.1:' + server.address().port;
  await page.goto(base + '/previews/m14.8-ch03-production/author-qa.html');
  const results = await page.evaluate(async rows => {
    const ctx = new OfflineAudioContext(1, 1, 44100);
    const db = x => Math.round(200 * Math.log10(x)) / 10;
    for (const row of rows) {
      const response = await fetch('/' + row.file);
      if (!response.ok) throw Error(row.id + ' HTTP ' + response.status);
      const data = await response.arrayBuffer();
      const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', data));
      if (Array.from(digest, n => n.toString(16).padStart(2, '0')).join('') !== row.sha256)
        throw Error('HTTP bytes differ for ' + row.id);
      const audio = await ctx.decodeAudioData(data);
      let energy = 0, peak = 0, fullScaleSamples = 0;
      for (let c = 0; c < audio.numberOfChannels; c++) {
        for (const sample of audio.getChannelData(c)) {
          energy += sample * sample;
          peak = Math.max(peak, Math.abs(sample));
          if (Math.abs(sample) >= 1) fullScaleSamples++;
        }
      }
      if (!Number.isFinite(energy) || !energy) throw Error('Invalid or silent ' + row.id);
      Object.assign(row, {
        durationMs: Math.round(audio.duration * 1000), channels: audio.numberOfChannels,
        peakDbfs: db(peak), rmsDbfs: db(Math.sqrt(energy / (audio.length * audio.numberOfChannels))),
        fullScaleSamples
      });
    }
    return rows;
  }, [...files.values()]);
  console.log(JSON.stringify({
    count: results.length, distinctHashes: new Set(results.map(r => r.sha256)).size,
    durationMs: results.reduce((sum, r) => sum + r.durationMs, 0),
    fullScaleFiles: results.filter(r => r.fullScaleSamples).length, items: results
  }, null, 2));
} finally {
  await browser?.close();
  server.closeAllConnections();
  server.close();
}
