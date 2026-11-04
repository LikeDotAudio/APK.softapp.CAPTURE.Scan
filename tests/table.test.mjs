// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
// THE ONE TABLE (ROAD-3494): the scan log registers as APKTable 'scan-history',
// run from js/scan-table.js against the vendored apk-table in a stub DOM.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { loadApkTable, runInShim, rowsOf } = require('./apk-table-shim.cjs');
const APP = new URL('..', import.meta.url).pathname;

test('the scan log is APKTable scan-history, a decoded string is text', () => {
  const { window, document } = loadApkTable(APP + 'vendor/apk-table/apk-table.js');
  runInShim(window, APP + 'js/scan-table.js');
  const t = window.scanTable(document.createElement('div'));
  assert.equal(window.APKTable.get('scan-history'), t);
  t.setRows([{ time: '10:00', format: 'qr_code', code: '<b>x</b>', source: 'camera' }, { time: '10:01', miss: true, source: 'a.jpg' }]);
  assert.deepEqual(rowsOf(t), [['10:00', 'QR_CODE', '<b>x</b>', 'camera'], ['10:01', '—', 'no QR / DataMatrix / Code 128 found', 'a.jpg']]);
});

test('index.html loads the vendored table and draws no <table> itself', () => {
  const html = fs.readFileSync(APP + 'index.html', 'utf8');
  assert.match(html, /vendor\/apk-table\/apk-table\.js/);
  assert.doesNotMatch(html, /<table|createElement\(['"]table/);
});
