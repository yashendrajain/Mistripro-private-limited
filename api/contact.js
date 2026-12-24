// Fixed-destination support form endpoint for Vercel.
// Routes founder topics to jatin@ / vipin@mistriproind.com and all others to support@mistriproind.com.
const DEFAULT_ADDRESS = 'support@mistriproind.com';
const ALLOWED_ORIGINS = new Set([
  'https://www.mistriproind.com',
  'https://mistriproind.com',
]);
const ALLOWED_FIELDS = new Set([
  'name',
  'email',
  'message',
  'topic',
  'website',
  'Trade',
  'Locality',
  'Preferred date',
  'Preferred time',
  'Crew size',
  'Experience',
  'Organisation',
  'City',
  'Meeting purpose',
]);
const EMAIL_RE = /^[a-zA-Z0-9._+%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false });
  }
  const origin = req.headers.origin || '';
  if (origin && !ALLOWED_ORIGINS.has(origin) && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
    return res.status(403).json({ ok: false });
  }
  const data = req.body;
  if (!data || typeof data !== 'object' || Array.isArray(data) || data.website) {
    return res.status(400).json({ ok: false });
  }
  const clean = {};
  for (const [k, v] of Object.entries(data)) {
    if (!ALLOWED_FIELDS.has(k) || typeof v !== 'string') return res.status(400).json({ ok: false });
    if (v.length > (k === 'message' ? 1200 : 160)) return res.status(400).json({ ok: false });
    if (k !== 'message' && /[\r\n]/.test(v)) return res.status(400).json({ ok: false });
    const trimmed = v.trim();
    if (trimmed) clean[k] = trimmed;
  }
  if (!clean.name || !clean.topic || !clean.message || !clean.email || !EMAIL_RE.test(clean.email)) {
    return res.status(400).json({ ok: false });
  }
  const key = process.env.RESEND_API_KEY;
  if (!key) return res.status(503).json({ ok: false });
  const to =
    clean.topic === 'Jatin Jain'
      ? 'jatin@mistriproind.com'
      : clean.topic === 'Vipin Jain'
      ? 'vipin@mistriproind.com'
      : DEFAULT_ADDRESS;
  const text = Object.entries(clean)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n\n');
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${key}`,
        'User-Agent': 'MistriPro/1',
      },
      body: JSON.stringify({
        from: `MistriPro <${DEFAULT_ADDRESS}>`,
        to: [to],
        reply_to: clean.email,
        subject: `MistriPro enquiry • ${clean.topic}`,
        text,
      }),
    });
    const body = await r.json().catch(() => ({}));
    return res.status(body && body.id ? 200 : 502).json({ ok: Boolean(body && body.id) });
  } catch {
    return res.status(502).json({ ok: false });
  }
};
