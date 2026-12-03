// Shared Cloud TTS Core (used by Vercel /api/tts, Netlify Functions, and Vite dev middleware)
// Synthesizes consistent, cross-device English audio (identical on Windows, Mac, iPhone X, Android)
// and computes exact MPEG Layer III frame durations per chunk for real-time word highlighting.

const ALLOWED_VOICES = new Set(['en-GB', 'en-US', 'en-AU', 'en-CA', 'en-IE', 'en-IN', 'zh-CN', 'zh-TW']);

const BITRATES_V1_L3 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 0];
const BITRATES_V2_L3 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0];
const SR_V1 = [44100, 48000, 32000, 0];
const SR_V2 = [22050, 24000, 16000, 0];
const SR_V25 = [11025, 12000, 8000, 0];

function stripId3AndMeasureMp3(buf) {
  let startOff = 0;
  // Strip leading ID3v2 tag if present so concatenated MP3 chunks stay gapless on iOS Safari
  if (buf.length > 10 && buf.subarray(0, 3).toString('ascii') === 'ID3') {
    const size =
      ((buf[6] & 0x7f) << 21) |
      ((buf[7] & 0x7f) << 14) |
      ((buf[8] & 0x7f) << 7) |
      (buf[9] & 0x7f);
    startOff = Math.min(buf.length, 10 + size);
  }
  // Strip trailing ID3v1 tag if present
  let endOff = buf.length;
  if (endOff - startOff > 128 && buf.subarray(endOff - 128, endOff - 125).toString('ascii') === 'TAG') {
    endOff -= 128;
  }

  const audio = buf.subarray(startOff, endOff);
  let off = 0;
  let totalMs = 0;
  let frames = 0;

  while (off + 4 <= audio.length) {
    if (audio[off] === 0xff && (audio[off + 1] & 0xe0) === 0xe0) {
      const verBits = (audio[off + 1] >> 3) & 0x03;
      const layerBits = (audio[off + 1] >> 1) & 0x03;
      const brIdx = (audio[off + 2] >> 4) & 0x0f;
      const srIdx = (audio[off + 2] >> 2) & 0x03;
      const pad = (audio[off + 2] >> 1) & 0x01;
      if (layerBits === 1 && brIdx > 0 && brIdx < 15 && srIdx < 3 && verBits !== 1) {
        const isV1 = verBits === 3;
        const br = (isV1 ? BITRATES_V1_L3[brIdx] : BITRATES_V2_L3[brIdx]) * 1000;
        const sr = verBits === 3 ? SR_V1[srIdx] : verBits === 2 ? SR_V2[srIdx] : SR_V25[srIdx];
        const spf = isV1 ? 1152 : 576;
        const frameLen = Math.floor(((spf / 8) * br) / sr) + pad;
        if (frameLen > 4 && off + frameLen <= audio.length) {
          frames += 1;
          totalMs += (spf / sr) * 1000;
          off += frameLen;
          continue;
        }
      }
    }
    off += 1;
  }

  // Fallback estimate if frames couldn't be parsed (64kbps = 8 bytes/ms)
  const durationMs = frames > 0 ? Math.round(totalMs) : Math.max(150, Math.round(audio.length / 8));
  return { audio, durationMs };
}

/**
 * Splits cleaned text into TTS-safe chunks (<= 180 chars) aligned with natural punctuation
 * while keeping exact 0-based word indices (`startWord`..`endWord`) matching `\S+` tokens.
 */
function chunkTextWithWordIndices(text, maxChars = 175) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  const chunks = [];
  let start = 0;

  while (start < words.length) {
    let end = start;
    let curLen = words[start].length;
    let lastSentenceBreak = -1;
    let lastClauseBreak = -1;

    if (/[.!?]["'”’)\]]*$/.test(words[start])) lastSentenceBreak = start;
    else if (/[,;:—–]["'”’)\]]*$/.test(words[start])) lastClauseBreak = start;

    while (end + 1 < words.length) {
      const nextWord = words[end + 1];
      if (curLen + 1 + nextWord.length > maxChars) break;
      end += 1;
      curLen += 1 + nextWord.length;
      if (/[.!?]["'”’)\]]*$/.test(nextWord)) lastSentenceBreak = end;
      else if (/[,;:—–]["'”’)\]]*$/.test(nextWord)) lastClauseBreak = end;
    }

    // If we didn't reach the end of the text, prefer breaking at a natural sentence or clause boundary
    let chosenEnd = end;
    if (end < words.length - 1) {
      if (lastSentenceBreak >= start && lastSentenceBreak - start >= 2) {
        chosenEnd = lastSentenceBreak;
      } else if (lastClauseBreak >= start && lastClauseBreak - start >= 3) {
        chosenEnd = lastClauseBreak;
      }
    }

    // Hard guard for ultra-long single tokens > 195 chars
    const chunkText = words.slice(start, chosenEnd + 1).join(' ').slice(0, 195);
    chunks.push({
      text: chunkText,
      startWord: start,
      endWord: chosenEnd,
    });
    start = chosenEnd + 1;
  }

  return chunks;
}

async function fetchSingleChunkMp3(chunkText, voice) {
  const clients = ['tw-ob', 'gtx'];
  let lastError = null;

  for (const client of clients) {
    const url =
      `https://translate.google.com/translate_tts?ie=UTF-8` +
      `&client=${client}` +
      `&tl=${encodeURIComponent(voice)}` +
      `&q=${encodeURIComponent(chunkText)}`;

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 9000);
      try {
        const res = await fetch(url, {
          signal: controller.signal,
          headers: {
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
            Referer: 'https://translate.google.com/',
          },
        });
        if (!res.ok) {
          lastError = new Error(`Google TTS (${client}) HTTP ${res.status}`);
          continue;
        }
        const ct = (res.headers.get('content-type') || '').toLowerCase();
        const buf = Buffer.from(await res.arrayBuffer());
        if (buf.length < 100 || (ct && !ct.includes('audio') && !ct.includes('octet-stream'))) {
          lastError = new Error(`Google TTS (${client}) invalid audio response`);
          continue;
        }
        return stripId3AndMeasureMp3(buf);
      } finally {
        clearTimeout(timer);
      }
    } catch (err) {
      lastError = err instanceof Error ? err : new Error('TTS network error');
    }
  }

  throw lastError || new Error('Không tạo được giọng đọc Cloud lúc này.');
}

export async function synthesizeCloudTts(rawText, rawVoice = 'en-GB') {
  const voice = ALLOWED_VOICES.has(rawVoice) ? rawVoice : 'en-GB';
  const cleaned = String(rawText || '')
    .replace(/\/[^/]+\//g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) {
    throw new Error('Thiếu nội dung cần đọc.');
  }
  if (cleaned.length > 3200) {
    throw new Error('Đoạn văn quá dài để đọc trong 1 lượt (tối đa 3200 ký tự).');
  }

  const chunkSpecs = chunkTextWithWordIndices(cleaned, 175);
  const results = new Array(chunkSpecs.length);

  // Fetch chunks in parallel (concurrency 4) to keep latency snappy even for long IELTS/News paragraphs
  const concurrency = Math.min(4, chunkSpecs.length);
  let cursor = 0;

  async function worker() {
    while (cursor < chunkSpecs.length) {
      const idx = cursor++;
      results[idx] = await fetchSingleChunkMp3(chunkSpecs[idx].text, voice);
    }
  }

  await Promise.all(Array.from({ length: concurrency }, worker));

  const buffers = [];
  const timings = [];
  let runningMs = 0;

  for (let i = 0; i < chunkSpecs.length; i++) {
    const { audio, durationMs } = results[i];
    buffers.push(audio);
    timings.push({
      startMs: runningMs,
      endMs: runningMs + durationMs,
      startWord: chunkSpecs[i].startWord,
      endWord: chunkSpecs[i].endWord,
    });
    runningMs += durationMs;
  }

  const combinedAudio = Buffer.concat(buffers);

  return {
    audioBase64: combinedAudio.toString('base64'),
    contentType: 'audio/mpeg',
    voice,
    provider: 'google-cloud-tts',
    durationMs: runningMs,
    chunks: timings,
  };
}
