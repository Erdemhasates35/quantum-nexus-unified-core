export function buildStatusSnapshot(now = new Date()) {
  return {
    status: 'setup-required',
    readiness: 'not-ready',
    telemetryConnected: false,
    agents: { configured: 0, running: 0 },
    realizedPnlUsd: null,
    executionEnabled: false,
    dataSources: [],
    checkedAt: now.toISOString(),
    blockingItems: [
      'Backend telemetry is not connected',
      'No agent worker is registered',
      'No verified execution adapter is configured',
      'No realized-PnL ledger is connected',
    ],
  };
}
