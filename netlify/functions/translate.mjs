import { translateText } from '../../api/_translateCore.mjs';

export async function handler(event) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    let text = '';
    let sl = 'en';
    let tl = 'vi';

    if (event.httpMethod === 'POST') {
      const body = JSON.parse(event.body || '{}');
      text = String(body.text || body.q || '').trim();
      sl = String(body.sl || 'en');
      tl = String(body.tl || 'vi');
    } else {
      const params = event.queryStringParameters || {};
      text = String(params.q || params.text || '').trim();
      sl = String(params.sl || 'en');
      tl = String(params.tl || 'vi');
    }

    if (!text) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: 'Thiếu nội dung cần dịch.' }) };
    }

    const result = await translateText(text, sl, tl);
    return { statusCode: 200, headers, body: JSON.stringify(result) };
  } catch (err) {
    return {
      statusCode: 502,
      headers,
      body: JSON.stringify({
        error: err instanceof Error ? err.message : 'Lỗi kết nối dịch nhanh.',
      }),
    };
  }
}
