'use client';

import { useEffect, useState } from 'react';

type StatusSnapshot = {
  status: string;
  readiness: string;
  telemetryConnected: boolean;
  agents: { configured: number; running: number };
  realizedPnlUsd: number | null;
  executionEnabled: boolean;
  dataSources: string[];
  checkedAt: string;
  blockingItems: string[];
};

const fallback: StatusSnapshot = {
  status: 'setup-required',
  readiness: 'not-ready',
  telemetryConnected: false,
  agents: { configured: 0, running: 0 },
  realizedPnlUsd: null,
  executionEnabled: false,
  dataSources: [],
  checkedAt: '',
  blockingItems: ['Backend telemetry is not connected', 'No agent worker is registered', 'No verified execution adapter is configured'],
};

export default function QuantumNexusOmega() {
  const [snapshot, setSnapshot] = useState<StatusSnapshot>(fallback);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const refresh = async () => {
      try {
        const response = await fetch('/api/health', { cache: 'no-store' });
        if (!response.ok) throw new Error(`Health endpoint returned ${response.status}`);
        const data = (await response.json()) as StatusSnapshot;
        if (active) { setSnapshot(data); setError(''); }
      } catch (e) {
        if (active) setError(e instanceof Error ? e.message : String(e));
      } finally {
        if (active) setLoading(false);
      }
    };
    void refresh();
    const timer = window.setInterval(() => void refresh(), 15000);
    return () => { active = false; window.clearInterval(timer); };
  }, []);

  const card = { background: '#0b1020', border: '1px solid #20314b', borderRadius: 14, padding: 24, minWidth: 220 };
  const label = { color: '#7e96b7', fontSize: 12, letterSpacing: 2, marginBottom: 10 };
  const value = { color: '#e5f5ff', fontSize: 30, fontWeight: 700 as const };

  return (
    <main style={{ minHeight: '100vh', background: '#050914', color: '#e5f5ff', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', padding: '48px 20px' }}>
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>
        <header style={{ borderBottom: '1px solid #20314b', paddingBottom: 28, marginBottom: 28 }}>
          <p style={{ color: '#5ce1d3', letterSpacing: 4, fontSize: 11 }}>QUANTUM NEXUS / CONTROL PLANE</p>
          <h1 style={{ fontSize: 'clamp(28px,5vw,48px)', margin: '12px 0', color: '#a78bfa' }}>Quantum Nexus OS</h1>
          <p style={{ color: '#9db0ca', maxWidth: 720, lineHeight: 1.7 }}>Operasyonel durum paneli. Yalnızca bağlı servislerden doğrulanmış telemetri gösterilir; veri yoksa tahmini kâr veya sahte ajan sayısı üretilmez.</p>
          <div style={{ display: 'inline-flex', gap: 10, alignItems: 'center', marginTop: 12, padding: '8px 12px', border: '1px solid #9b6b2b', borderRadius: 99, color: '#ffc66d', fontSize: 12 }}>
            <span>●</span> {loading ? 'CHECKING' : snapshot.status.toUpperCase()}
          </div>
        </header>

        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))', gap: 14 }}>
          <article style={card}><div style={label}>REGISTERED AGENTS</div><div style={value}>{snapshot.agents.running} / {snapshot.agents.configured}</div><p style={{ color: '#8195b2', fontSize: 12 }}>Live worker telemetry only</p></article>
          <article style={card}><div style={label}>REALIZED NET PNL</div><div style={value}>{snapshot.realizedPnlUsd == null ? 'NOT CONNECTED' : '$' + snapshot.realizedPnlUsd.toFixed(2)}</div><p style={{ color: '#8195b2', fontSize: 12 }}>No estimate substituted for ledger data</p></article>
          <article style={card}><div style={label}>EXECUTION</div><div style={{ ...value, color: snapshot.executionEnabled ? '#fb7185' : '#fbbf24' }}>{snapshot.executionEnabled ? 'ENABLED' : 'DISABLED'}</div><p style={{ color: '#8195b2', fontSize: 12 }}>Execution stays disabled until attested</p></article>
          <article style={card}><div style={label}>TELEMETRY</div><div style={{ ...value, color: snapshot.telemetryConnected ? '#5ce1d3' : '#fbbf24' }}>{snapshot.telemetryConnected ? 'CONNECTED' : 'OFFLINE'}</div><p style={{ color: '#8195b2', fontSize: 12 }}>{snapshot.dataSources.length} verified data sources</p></article>
        </section>

        <section style={{ ...card, marginTop: 18 }}>
          <h2 style={{ color: '#5ce1d3', fontSize: 14, letterSpacing: 2 }}>READINESS BLOCKERS</h2>
          <ul style={{ color: '#b6c6dc', lineHeight: 2, paddingLeft: 20 }}>
            {snapshot.blockingItems.map(item => <li key={item}>{item}</li>)}
          </ul>
          {error && <p role="alert" style={{ color: '#fb7185' }}>Health check error: {error}</p>}
          <p style={{ color: '#6e819d', fontSize: 11 }}>Last check: {snapshot.checkedAt ? new Date(snapshot.checkedAt).toLocaleString() : 'not yet checked'}</p>
        </section>
        <footer style={{ marginTop: 28, color: '#52647f', fontSize: 11 }}>No exchange orders, wallet signing, flash-loan execution or live profit claims are enabled by this UI.</footer>
      </div>
    </main>
  );
}
