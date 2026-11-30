import { translateText } from './_translateCore.mjs';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  try {
    let text = '';
    let sl = 'en';
    let tl = 'vi';

    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
      text = String(body.text || body.q || '').trim();
      sl = String(body.sl || 'en');
      tl = String(body.tl || 'vi');
    } else {
      const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
      text =
        (typeof req.query?.q === 'string' ? req.query.q : '') ||
        urlObj.searchParams.get('q') ||
        '';
      sl =
        (typeof req.query?.sl === 'string' ? req.query.sl : '') ||
        urlObj.searchParams.get('sl') ||
        'en';
      tl =
        (typeof req.query?.tl === 'string' ? req.query.tl : '') ||
        urlObj.searchParams.get('tl') ||
        'vi';
    }

    if (!text) {
      return res.status(400).json({ error: 'Thiếu nội dung cần dịch.' });
    }

    const result = await translateText(text, sl, tl);
    res.setHeader('Cache-Control', 'public, s-maxage=86400');
    return res.status(200).json(result);
  } catch (err) {
    return res.status(502).json({
      error: err instanceof Error ? err.message : 'Lỗi kết nối dịch nhanh.',
    });
  }
}
