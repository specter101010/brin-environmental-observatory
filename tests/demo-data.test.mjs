import test from 'node:test';
import assert from 'node:assert/strict';
import { demoDevices, demoRows } from '../src/data/demo.js';

test('dua alat simulasi memiliki histori tiga bulan yang berbeda', () => {
  const now = Date.parse('2026-11-26T01:00:00Z');
  const first = demoRows('1', now);
  const second = demoRows('2', now);
  const start = new Date(now);
  start.setUTCMonth(start.getUTCMonth() - 3);

  assert.deepEqual(demoDevices.map(device => device.name), ['Alat Bukit', 'Alat Indralaya']);
  assert.equal(first.length, second.length);
  assert.ok(first.length > 2000);
  assert.ok(Date.parse(first.at(-1).timestamp) <= start.getTime() + 3600000);
  assert.ok(Date.parse(first[0].timestamp) <= now);
  assert.ok(first.every((row, i) => !i || row.timestamp < first[i - 1].timestamp));
  assert.ok(first.every(row => Number.isFinite(row.suhu_dht) && Number.isFinite(row.voc_value)));
  assert.notEqual(first[0].suhu_dht, second[0].suhu_dht);
  assert.notEqual(first[0].id, second[0].id);
});
