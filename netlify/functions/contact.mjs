import { Resend } from 'resend';
import { getStore } from '@netlify/blobs';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_PER_WINDOW = 5;

const reply = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

const escapeHtml = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export default async (req, context) => {
  if (req.method !== 'POST') return reply({ error: 'Method not allowed.' }, 405);

  const store = getStore({ name: 'portfolio', consistency: 'strong' });
  const readCount = async () => {
    try {
      return Number(await store.get('email-count')) || 0;
    } catch {
      return 0;
    }
  };

  let body;
  try {
    body = await req.json();
  } catch {
    return reply({ error: 'Invalid request.' }, 400);
  }
  const { name, email, message, website } = body || {};

  // Honeypot: bots fill this hidden field, real users never do
  if (website) return reply({ ok: true, count: await readCount() });

  const cleanName = String(name || '').replace(/[\r\n]+/g, ' ').trim();
  const cleanEmail = String(email || '').trim();
  const cleanMessage = String(message || '').trim();

  if (!cleanName || cleanName.length > 100) {
    return reply({ error: 'Please enter a valid name.' }, 400);
  }
  if (!EMAIL_RE.test(cleanEmail) || cleanEmail.length > 200) {
    return reply({ error: 'Please enter a valid email address.' }, 400);
  }
  if (!cleanMessage || cleanMessage.length > 5000) {
    return reply({ error: 'Message must be between 1 and 5000 characters.' }, 400);
  }

  // Simple spam limit: 5 messages per 15 minutes per visitor
  try {
    const ip = String(context?.ip || req.headers.get('x-nf-client-connection-ip') || 'unknown');
    const key = `rl-${ip.replace(/[^a-zA-Z0-9]/g, '_')}`;
    const now = Date.now();
    let rec = await store.get(key, { type: 'json' });
    if (!rec || now > rec.reset) rec = { n: 0, reset: now + WINDOW_MS };
    if (rec.n >= MAX_PER_WINDOW) {
      return reply({ error: 'Too many messages sent. Please try again in a few minutes.' }, 429);
    }
    rec.n += 1;
    await store.setJSON(key, rec);
  } catch (err) {
    console.error('Rate limit check failed:', err.message);
  }

  const sentAt = new Date().toLocaleString('en-SG', { timeZone: 'Asia/Singapore' });

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: 'Portfolio Website <onboarding@resend.dev>',
      to: [process.env.TO_EMAIL || 'tanlixinmelvin.work@gmail.com'],
      replyTo: cleanEmail,
      subject: `[Portfolio] New message from ${cleanName}`,
      headers: { 'X-Portfolio-Source': 'portfolio-website' },
      text:
        `📬 NEW MESSAGE FROM YOUR PORTFOLIO WEBSITE\n` +
        `------------------------------------------\n` +
        `Name:  ${cleanName}\n` +
        `Email: ${cleanEmail}\n` +
        `Sent:  ${sentAt} (SGT)\n\n` +
        `${cleanMessage}\n`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e5e7eb;">
          <div style="background:#F59E0B;color:#06080A;padding:14px 20px;font-weight:bold;letter-spacing:1px;">
            📬 NEW MESSAGE FROM YOUR PORTFOLIO WEBSITE
          </div>
          <div style="padding:20px;color:#111827;">
            <p style="margin:0 0 6px;"><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
            <p style="margin:0 0 6px;"><strong>Email:</strong>
              <a href="mailto:${escapeHtml(cleanEmail)}">${escapeHtml(cleanEmail)}</a></p>
            <p style="margin:0 0 16px;"><strong>Sent:</strong> ${escapeHtml(sentAt)} (SGT)</p>
            <div style="border-left:3px solid #F59E0B;padding:4px 0 4px 14px;white-space:pre-wrap;line-height:1.6;">${escapeHtml(cleanMessage)}</div>
          </div>
          <div style="background:#f3f4f6;color:#6b7280;padding:10px 20px;font-size:12px;">
            Sent via the contact form on your portfolio website. Hit Reply to respond directly.
          </div>
        </div>`,
    });
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error('Mail error:', err.message);
    return reply({ error: 'Could not send your message right now. Please try again later.' }, 500);
  }

  // Only count messages that were actually delivered
  let count = await readCount();
  try {
    count += 1;
    await store.set('email-count', String(count));
  } catch (err) {
    console.error('Counter error:', err.message);
  }
  return reply({ ok: true, count });
};