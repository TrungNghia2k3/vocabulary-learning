import { synthesizeCloudTts } from './_ttsCore.mjs';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  try {
    let text = '';
    let voice = 'en-GB';

    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
      text = String(body.text || body.q || '').trim();
      voice = String(body.voice || body.lang || 'en-GB').trim();
    } else {
      const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
      text =
        (typeof req.query?.text === 'string' ? req.query.text : '') ||
        (typeof req.query?.q === 'string' ? req.query.q : '') ||
        urlObj.searchParams.get('text') ||
        urlObj.searchParams.get('q') ||
        '';
      voice =
        (typeof req.query?.voice === 'string' ? req.query.voice : '') ||
        urlObj.searchParams.get('voice') ||
        'en-GB';
    }

    if (!text) {
      return res.status(400).json({ error: 'Thiếu nội dung cần đọc.' });
    }

    const result = await synthesizeCloudTts(text, voice);
    res.setHeader('Cache-Control', 'public, s-maxage=86400');
    return res.status(200).json(result);
  } catch (err) {
    return res.status(502).json({
      error: err instanceof Error ? err.message : 'Lỗi kết nối Cloud TTS.',
    });
  }
}
