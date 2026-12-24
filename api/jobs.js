// Public project board endpoint for Vercel.
// Publish approved, non-personal briefs in source/jobs.json.
const fs = require('node:fs');
const path = require('node:path');

module.exports = (req, res) => {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ ok: false });
  }
  let rows = [];
  try {
    const file = path.join(process.cwd(), 'source', 'jobs.json');
    if (fs.existsSync(file)) rows = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    rows = [];
  }
  const safe = Array.isArray(rows)
    ? rows.map((row) => ({
        id: row.id,
        trade: row.trade,
        area: row.area,
        description: row.description,
      }))
    : [];
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  return res.status(200).json(safe);
};
