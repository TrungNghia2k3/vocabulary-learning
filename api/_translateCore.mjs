// Shared zero-dependency multi-provider EN -> VI translator
// Used by Vercel (/api/translate.mjs), Netlify (netlify/functions/translate.mjs), and Vite dev server.

const BROWSER_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

function splitChunks(text = '', maxLen = 1400) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  if (clean.length <= maxLen) return [clean];

  const sentences = clean.match(/[^.!?]+[.!?]+["'”’]?|[^.!?]+$/g) || [clean];
  const chunks = [];
  let buf = '';
  for (const s of sentences) {
    const piece = s.trim();
    if (!piece) continue;
    if (buf && buf.length + 1 + piece.length <= maxLen) {
      buf += ' ' + piece;
    } else {
      if (buf) chunks.push(buf);
      if (piece.length <= maxLen) {
        buf = piece;
      } else {
        let rest = piece;
        while (rest.length > maxLen) {
          let cut = rest.lastIndexOf(' ', maxLen);
          if (cut < 120) cut = maxLen;
          chunks.push(rest.slice(0, cut).trim());
          rest = rest.slice(cut).trim();
        }
        buf = rest;
      }
    }
  }
  if (buf) chunks.push(buf);
  return chunks;
}

async function tryGoogleClients5(chunk, sl, tl) {
  const url = `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=${encodeURIComponent(
    sl
  )}&tl=${encodeURIComponent(tl)}&q=${encodeURIComponent(chunk)}`;
  const res = await fetch(url, {
    headers: { 'User-Agent': BROWSER_UA },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`clients5 HTTP ${res.status}`);
  const data = await res.json();
  if (Array.isArray(data)) {
    const first = data[0];
    if (typeof first === 'string' && first.trim()) return first.trim();
    if (Array.isArray(first) && typeof first[0] === 'string' && first[0].trim()) {
      return first[0].trim();
    }
  }
  throw new Error('clients5 unexpected payload');
}

async function tryGoogleGtx(chunk, sl, tl) {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(
    sl
  )}&tl=${encodeURIComponent(tl)}&dt=t&q=${encodeURIComponent(chunk)}`;
  const res = await fetch(url, {
    headers: { 'User-Agent': BROWSER_UA },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`gtx HTTP ${res.status}`);
  const data = await res.json();
  if (Array.isArray(data) && Array.isArray(data[0])) {
    const out = data[0]
      .map((seg) => (Array.isArray(seg) && typeof seg[0] === 'string' ? seg[0] : ''))
      .join('')
      .trim();
    if (out) return out;
  }
  throw new Error('gtx unexpected payload');
}

async function tryMyMemory(chunk, sl, tl) {
  const subChunks = splitChunks(chunk, 450);
  const parts = [];
  for (const sub of subChunks) {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      sub
    )}&langpair=${encodeURIComponent(sl)}|${encodeURIComponent(
      tl
    )}&de=vocabstudio.reader@gmail.com`;
    const res = await fetch(url, {
      headers: { 'User-Agent': BROWSER_UA },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`mymemory HTTP ${res.status}`);
    const data = await res.json();
    const out = String(data?.responseData?.translatedText || '').trim();
    if (!out || /MYMEMORY WARNING/i.test(out)) {
      throw new Error('mymemory quota/warning');
    }
    parts.push(out);
  }
  return parts.join(' ');
}

export async function translateText(text, sl = 'en', tl = 'vi') {
  const chunks = splitChunks(text, 1400);
  if (chunks.length === 0) return { translatedText: '', provider: 'none' };

  const results = [];
  let usedProvider = 'clients5';

  for (const chunk of chunks) {
    let translated = '';
    const providers = [
      ['clients5', () => tryGoogleClients5(chunk, sl, tl)],
      ['gtx', () => tryGoogleGtx(chunk, sl, tl)],
      ['mymemory', () => tryMyMemory(chunk, sl, tl)],
    ];

    let lastErr = null;
    for (const [name, fn] of providers) {
      try {
        translated = await fn();
        if (translated) {
          usedProvider = name;
          break;
        }
      } catch (err) {
        lastErr = err;
      }
    }

    if (!translated) {
      throw lastErr || new Error('Không kết nối được dịch vụ dịch lúc này.');
    }
    results.push(translated);
  }

  return {
    translatedText: results.join(' '),
    provider: usedProvider,
  };
}
