require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Resend } = require('resend');
const rateLimit = require('express-rate-limit');
const fs = require('fs/promises');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const TO_EMAIL = process.env.TO_EMAIL || 'tanlixinmelvin.work@gmail.com';
const COUNT_FILE = path.join(__dirname, 'data', 'count.json');

app.set('trust proxy', 1);
app.use(express.json({ limit: '10kb' }));
app.use(
  cors({
    origin: (process.env.CLIENT_ORIGIN || 'http://localhost:3000').split(',').map((s) => s.trim()),
  })
);

// ─── Message counter (saved in a JSON file) ───
let writeChain = Promise.resolve();

async function readCount() {
  try {
    const raw = await fs.readFile(COUNT_FILE, 'utf8');
    return Number(JSON.parse(raw).count) || 0;
  } catch {
    return 0;
  }
}

function incrementCount() {
  const result = writeChain.then(async () => {
    const next = (await readCount()) + 1;
    await fs.mkdir(path.dirname(COUNT_FILE), { recursive: true });
    await fs.writeFile(COUNT_FILE, JSON.stringify({ count: next }));
    return next;
  });
  writeChain = result.catch(() => {});
  return result;
}

// ─── Mail ───
const resend = new Resend(process.env.RESEND_API_KEY);

const escapeHtml = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ─── Routes ───
app.get('/api/count', async (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ count: await readCount() });
});

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many messages sent. Please try again in a few minutes.' },
});

app.post('/api/contact', contactLimiter, async (req, res) => {
  const { name, email, message, website } = req.body || {};

  // Honeypot: bots fill this hidden field, real users never do
  if (website) return res.json({ ok: true, count: await readCount() });

  const cleanName = String(name || '').replace(/[\r\n]+/g, ' ').trim();
  const cleanEmail = String(email || '').trim();
  const cleanMessage = String(message || '').trim();

  if (!cleanName || cleanName.length > 100) {
    return res.status(400).json({ error: 'Please enter a valid name.' });
  }
  if (!EMAIL_RE.test(cleanEmail) || cleanEmail.length > 200) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (!cleanMessage || cleanMessage.length > 5000) {
    return res.status(400).json({ error: 'Message must be between 1 and 5000 characters.' });
  }

  const sentAt = new Date().toLocaleString('en-SG', { timeZone: 'Asia/Singapore' });

  try {
      const { error } = await resend.emails.send({
      from: 'Portfolio Website <onboarding@resend.dev>',
      to: [TO_EMAIL],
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
    });    if (error) throw new Error(error.message);
  } catch (err) {
    console.error('Mail error:', err.message);
    return res.status(500).json({ error: 'Could not send your message right now. Please try again later.' });
  }

  let count;
  try {
    count = await incrementCount();
  } catch (err) {
    console.error('Counter error:', err.message);
    count = await readCount();
  }
  res.json({ ok: true, count });
});

app.listen(PORT, () => console.log(`Portfolio API running on http://localhost:${PORT}`));