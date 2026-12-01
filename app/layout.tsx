import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Quantum Nexus OS — Control Plane',
  description: 'Operational status dashboard with verified telemetry only.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tr"><body style={{ margin: 0 }}>{children}</body></html>;
}
