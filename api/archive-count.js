module.exports = async function archiveCount(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }
  if (!['https://departmentofsurrender.com', 'https://www.departmentofsurrender.com'].includes(req.headers.origin)) return res.status(403).end();
  if (req.headers.dnt === '1' || req.headers['sec-gpc'] === '1') return res.status(204).end();
  try {
    const response = await fetch('https://hits.dwyl.com/artffee/departmentofsurrender-archive.json', {cache: 'no-store', signal: AbortSignal.timeout(4500)});
    if (!response.ok) throw new Error('Counter unavailable');
    const data = await response.json();
    const count = Number(String(data.message).replace(/,/g, ''));
    if (!Number.isSafeInteger(count) || count < 1) throw new Error('Invalid count');
    return res.status(200).json({count});
  } catch {
    return res.status(503).end();
  }
};
