import { synthesizeCloudTts } from '../../api/_ttsCore.mjs';

export async function handler(event) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'public, max-age=86400',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    let text = '';
    let voice = 'en-GB';

    if (event.httpMethod === 'POST') {
      const body = JSON.parse(event.body || '{}');
      text = String(body.text || body.q || '').trim();
      voice = String(body.voice || body.lang || 'en-GB').trim();
    } else {
      const params = event.queryStringParameters || {};
      text = String(params.text || params.q || '').trim();
      voice = String(params.voice || params.lang || 'en-GB').trim();
    }

    if (!text) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Thiếu nội dung cần đọc.' }),
      };
    }

    const result = await synthesizeCloudTts(text, voice);
    return { statusCode: 200, headers, body: JSON.stringify(result) };
  } catch (err) {
    return {
      statusCode: 502,
      headers,
      body: JSON.stringify({
        error: err instanceof Error ? err.message : 'Lỗi kết nối Cloud TTS.',
      }),
    };
  }
}
