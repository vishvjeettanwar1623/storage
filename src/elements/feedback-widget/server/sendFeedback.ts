export interface FeedbackInput {
  kind?: string;
  message?: string;
  email?: string;
  url?: string;
  title?: string;
  viewport?: string;
  userAgent?: string;
  sentAt?: string;
  company?: string;
}

export interface FeedbackConfig {
  apiKey: string;
  to: string;
  from: string;
  product?: string;
}

const KINDS: Record<string, string> = { bug: 'Bug report', idea: 'Idea', other: 'Feedback' };

const escape = (value: string) =>
  value.replace(
    /[&<>"']/g,
    char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] as string
  );

const clip = (value: unknown, max: number) => (typeof value === 'string' ? value.slice(0, max).trim() : '');

export const validateFeedback = (input: FeedbackInput) => {
  if (clip(input.company, 200)) return { ok: false as const, reason: 'spam' };
  const message = clip(input.message, 2000);
  if (message.length < 3) return { ok: false as const, reason: 'empty' };
  const email = clip(input.email, 200);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false as const, reason: 'email' };
  return {
    ok: true as const,
    value: {
      kind: KINDS[clip(input.kind, 20)] ? clip(input.kind, 20) : 'other',
      message,
      email,
      url: clip(input.url, 500),
      title: clip(input.title, 200),
      viewport: clip(input.viewport, 40),
      userAgent: clip(input.userAgent, 400),
      sentAt: clip(input.sentAt, 40) || new Date().toISOString()
    }
  };
};

export const renderFeedbackEmail = (
  feedback: ReturnType<typeof validateFeedback> & { ok: true },
  product = 'your site'
) => {
  const f = feedback.value;
  const label = KINDS[f.kind];
  const row = (name: string, value: string) =>
    value
      ? `<tr><td style="padding:6px 16px 6px 0;color:#6b6873;white-space:nowrap">${name}</td><td style="padding:6px 0;color:#18181b">${escape(value)}</td></tr>`
      : '';
  const html = `<div style="font-family:-apple-system,Segoe UI,Inter,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#18181b">
<p style="margin:0 0 4px;color:#6b6873;font-size:13px">${escape(label)} from ${escape(product)}</p>
<p style="margin:0 0 20px;font-size:16px;line-height:1.55;white-space:pre-wrap">${escape(f.message)}</p>
<table style="font-size:13px;border-collapse:collapse">${row('Page', f.url)}${row('Title', f.title)}${row('Reply to', f.email)}${row('Viewport', f.viewport)}${row('Browser', f.userAgent)}${row('Sent', f.sentAt)}</table>
</div>`;
  const text = `${label} from ${product}\n\n${f.message}\n\nPage: ${f.url}\nReply to: ${f.email || 'not given'}\nViewport: ${f.viewport}\nBrowser: ${f.userAgent}\nSent: ${f.sentAt}`;
  const subject = `${label}: ${f.message.slice(0, 60)}${f.message.length > 60 ? '…' : ''}`;
  return { html, text, subject };
};

export const sendFeedback = async (input: FeedbackInput, config: FeedbackConfig) => {
  const feedback = validateFeedback(input);
  if (!feedback.ok) return feedback;
  const { html, text, subject } = renderFeedbackEmail(feedback, config.product);
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${config.apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: config.from,
      to: [config.to],
      reply_to: feedback.value.email || undefined,
      subject,
      html,
      text
    })
  });
  if (!response.ok) return { ok: false as const, reason: 'provider' };
  return { ok: true as const };
};
