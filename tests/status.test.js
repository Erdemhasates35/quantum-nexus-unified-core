import test from 'node:test';
import assert from 'node:assert/strict';
import { buildStatusSnapshot } from '../lib/status.js';

test('default status is explicit and non-operational', () => {
  const snapshot = buildStatusSnapshot(new Date('2026-12-01T00:00:00.000Z'));
  assert.equal(snapshot.status, 'setup-required');
  assert.equal(snapshot.readiness, 'not-ready');
  assert.equal(snapshot.telemetryConnected, false);
  assert.deepEqual(snapshot.agents, { configured: 0, running: 0 });
  assert.equal(snapshot.realizedPnlUsd, null);
  assert.equal(snapshot.executionEnabled, false);
  assert.equal(snapshot.dataSources.length, 0);
  assert.ok(snapshot.blockingItems.length >= 3);
});
