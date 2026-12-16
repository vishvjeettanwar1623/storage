import { sendFeedback } from './sendFeedback';

const WINDOW_MS = 60_000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

const limited = (key: string) => {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter(time => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > LIMIT;
};

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (limited(ip)) return Response.json({ error: 'Too many messages, try again in a minute.' }, { status: 429 });
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 });
  }
  const result = await sendFeedback(body as Record<string, string>, {
    apiKey: process.env.RESEND_API_KEY || '',
    to: process.env.FEEDBACK_TO || '',
    from: process.env.FEEDBACK_FROM || 'Feedback <feedback@example.com>',
    product: process.env.FEEDBACK_PRODUCT || 'your site'
  });
  if (!result.ok) {
    const status = result.reason === 'provider' ? 502 : result.reason === 'spam' ? 200 : 400;
    return Response.json({ ok: result.reason === 'spam' }, { status });
  }
  return Response.json({ ok: true });
}
