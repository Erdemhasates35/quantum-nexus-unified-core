import { buildStatusSnapshot } from '../../../lib/status.js';

export const dynamic = 'force-dynamic';

export function GET() {
  return Response.json(buildStatusSnapshot());
}
