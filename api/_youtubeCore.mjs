// Shared zero-dependency YouTube channel feed & timed English transcript fetcher
// Used by Vercel (/api/youtube.mjs), Netlify (netlify/functions/youtube.mjs), and Vite dev server.

export const CURATED_CHANNELS = [
  // Education & Science
  { key: 'ted-ed', genre: 'education', name: 'TED-Ed', category: 'Giáo dục', id: 'UCsooa4yRKGN_zEE8iknghZA' },
  { key: 'bbc-learning', genre: 'education', name: 'BBC Learning English', category: 'Học tiếng Anh', id: 'UCHaHD477h-FeBbVh9Sh7syA' },
  { key: 'vox', genre: 'education', name: 'Vox', category: 'Giải thích & Thế giới', id: 'UCLXo7UDZvByw2ixzpQCufnA' },
  { key: 'kurzgesagt', genre: 'education', name: 'Kurzgesagt', category: 'Khoa học', id: 'UCsXVk37bltHxD1rDPwtNM8Q' },
  { key: 'veritasium', genre: 'education', name: 'Veritasium', category: 'Khoa học', id: 'UCHnyfMqiRRG1u-2MsSQLbXA' },
  { key: 'ted', genre: 'education', name: 'TED Talks', category: 'Diễn thuyết', id: 'UCAuUUnT6oDeKwE6v1NGQxug' },

  // Sports
  { key: 'premier-league', genre: 'sports', name: 'Premier League', category: 'Bóng đá', id: 'UCG5qGWdu8nIRZqJ_GgDwQ-w' },
  { key: 'sky-sports', genre: 'sports', name: 'Sky Sports Football', category: 'Bóng đá', id: 'UCNAf1k0yIjyGu3k9BwAg3lg' },
  { key: 'espn', genre: 'sports', name: 'ESPN', category: 'Thể thao', id: 'UCiWLfSweyRNmLpgEHekhoAg' },
  { key: 'nba', genre: 'sports', name: 'NBA', category: 'Bóng rổ', id: 'UCWJ2lWNubArHWmf3FIHbfcQ' },
  { key: 'f1', genre: 'sports', name: 'Formula 1', category: 'Đua xe F1', id: 'UCB_qr75-ydFVKSF9Dmo6izg' },
  { key: 'red-bull', genre: 'sports', name: 'Red Bull', category: 'Thể thao mạo hiểm', id: 'UCblfuW_4rakIf2h6aqANefA' },

  // Entertainment & Talk Shows
  { key: 'mrbeast', genre: 'entertainment', name: 'MrBeast', category: 'Giải trí', id: 'UCX6OQ3DkcsbYNE6H8uQQuVA' },
  { key: 'first-we-feast', genre: 'entertainment', name: 'First We Feast (Hot Ones)', category: 'Talkshow & Ẩm thực', id: 'UCPD_bxCRGpmmeQcbe2kpPaA' },
  { key: 'tonight-show', genre: 'entertainment', name: 'The Tonight Show', category: 'Talkshow & Hài', id: 'UC8-Th83bH_thdKZDJCrn88g' },
  { key: 'vanity-fair', genre: 'entertainment', name: 'Vanity Fair', category: 'Phỏng vấn Sao', id: 'UCIsbLox_y9dCIMLd8tdC6qg' },
  { key: 'wired', genre: 'entertainment', name: 'WIRED', category: 'Q&A & Văn hóa', id: 'UCftwRNsjfRo08xYE31tkiyw' },

  // Technology
  { key: 'mkbhd', genre: 'tech', name: 'MKBHD', category: 'Công nghệ', id: 'UCBJycsmduvYEL83R_U4JriQ' },
  { key: 'linus-tech', genre: 'tech', name: 'Linus Tech Tips', category: 'Phần cứng & PC', id: 'UCXuqSBlHAE6Xw-yeJA0Tunw' },
  { key: 'the-verge', genre: 'tech', name: 'The Verge', category: 'Tin công nghệ', id: 'UCddiUEpeqJcYeBxX1IVBKvQ' },
  { key: 'fireship', genre: 'tech', name: 'Fireship', category: 'Lập trình & AI', id: 'UCsBjURrPoezykLs9EqgamOA' },

  // Music & Gaming
  { key: 'colors', genre: 'music-games', name: 'COLORS', category: 'Âm nhạc Live', id: 'UC2Qw1dzXDBAZPwS7zm37g8g' },
  { key: 'npr-music', genre: 'music-games', name: 'Tiny Desk (NPR Music)', category: 'Âm nhạc Live', id: 'UC4eYXhJI4-7wSWc8UNRwD4A' },
  { key: 'ign', genre: 'music-games', name: 'IGN', category: 'Game & Phim', id: 'UCKy1dAqELo0zrOtPkf0eTMw' },

  // Food, Travel & Nature
  { key: 'gordon-ramsay', genre: 'food-travel', name: 'Gordon Ramsay', category: 'Ẩm thực', id: 'UCIEv3lZ_tNXHzL3ox-_uUGQ' },
  { key: 'mark-wiens', genre: 'food-travel', name: 'Mark Wiens', category: 'Ẩm thực & Du lịch', id: 'UCyEd6QBSgat5kkC6svyjudA' },
  { key: 'yes-theory', genre: 'food-travel', name: 'Yes Theory', category: 'Khám phá & Du lịch', id: 'UCvK4bOhULCpmLabd2pDMtnA' },
  { key: 'natgeo', genre: 'food-travel', name: 'National Geographic', category: 'Thiên nhiên & Văn hóa', id: 'UCpVm7bg6pXKo1Pr6k5kxG9A' },
  { key: 'bbc-earth', genre: 'food-travel', name: 'BBC Earth', category: 'Thiên nhiên', id: 'UCwmZiChSryoWQCZMIQezgTg' },

  // Business & Self-Growth
  { key: 'cnbc', genre: 'business-life', name: 'CNBC', category: 'Kinh doanh & Tài chính', id: 'UCrp_UI8XtuYfpiqluWLD7Lw' },
  { key: 'ali-abdaal', genre: 'business-life', name: 'Ali Abdaal', category: 'Hiệu suất & Học tập', id: 'UCoOae5nYA7VqaXzerajD0lg' },
  { key: 'school-of-life', genre: 'business-life', name: 'The School of Life', category: 'Tâm lý & Cuộc sống', id: 'UC7IcJI8PUf5Z3zKxnZvTBog' },
];

const FEATURED_ALL_KEYS = new Set([
  'ted-ed',
  'bbc-learning',
  'vox',
  'premier-league',
  'nba',
  'mrbeast',
  'first-we-feast',
  'mkbhd',
  'gordon-ramsay',
  'colors',
]);

const WEB_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
const IOS_UA =
  'com.google.ios.youtube/20.10.4 (iPhone16,2; U; CPU iOS 18_3_2 like Mac OS X;)';
const ANDROID_UA =
  'com.google.android.youtube/20.10.38 (Linux; U; Android 14) gzip';

function decodeXmlEntities(str = '') {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      try {
        return String.fromCodePoint(parseInt(hex, 16));
      } catch {
        return '';
      }
    })
    .replace(/&#(\d+);/g, (_, dec) => {
      try {
        return String.fromCodePoint(parseInt(dec, 10));
      } catch {
        return '';
      }
    })
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/\u200b/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractVideoId(input = '') {
  const s = String(input || '').trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
  const patterns = [
    /[?&]v=([A-Za-z0-9_-]{11})/,
    /youtu\.be\/([A-Za-z0-9_-]{11})/,
    /youtube\.com\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})/,
  ];
  for (const re of patterns) {
    const m = s.match(re);
    if (m) return m[1];
  }
  return '';
}

function parseAtomFeed(xml, channel) {
  const items = [];
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/gi) || [];
  for (const block of entries.slice(0, 10)) {
    const pick = (tag) => {
      const m = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
      return m ? decodeXmlEntities(m[1]) : '';
    };
    const videoId = pick('yt:videoId');
    const title = pick('title');
    const publishedAt = pick('published') || new Date().toISOString();
    const descMatch = block.match(/<media:description[^>]*>([\s\S]*?)<\/media:description>/i);
    const description = descMatch ? decodeXmlEntities(descMatch[1]).slice(0, 260) : '';
    const linkMatch = block.match(/<link[^>]+href=["']([^"']+)["']/i);
    const link = linkMatch ? linkMatch[1] : `https://www.youtube.com/watch?v=${videoId}`;

    if (!videoId || !title) continue;
    // Skip very short vertical shorts stubs if clearly tagged /shorts/
    if (/\/shorts\//i.test(link)) continue;

    items.push({
      videoId,
      title,
      channelKey: channel.key,
      channelName: channel.name,
      category: channel.category,
      publishedAt,
      description,
      thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      url: `https://www.youtube.com/watch?v=${videoId}`,
    });
  }
  return items;
}

export async function fetchYoutubeFeed(channelKey = 'all') {
  const key = String(channelKey || 'all').toLowerCase();
  let targets = [];
  if (key === 'all') {
    targets = CURATED_CHANNELS.filter((c) => FEATURED_ALL_KEYS.has(c.key));
  } else if (key.startsWith('genre:')) {
    const genre = key.slice('genre:'.length);
    targets = CURATED_CHANNELS.filter((c) => c.genre === genre);
  } else {
    targets = CURATED_CHANNELS.filter((c) => c.key === key);
  }
  const selected =
    targets.length > 0
      ? targets
      : CURATED_CHANNELS.filter((c) => FEATURED_ALL_KEYS.has(c.key));

  const perChannelLimit = selected.length === 1 ? 15 : 8;
  const settled = await Promise.allSettled(
    selected.map(async (ch) => {
      const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${ch.id}`, {
        headers: { 'User-Agent': 'VocabStudio/1.0' },
        signal: AbortSignal.timeout(9000),
      });
      if (!res.ok) return [];
      const xml = await res.text();
      return parseAtomFeed(xml, ch).slice(0, perChannelLimit);
    })
  );

  const seen = new Set();
  const videos = [];
  for (const r of settled) {
    if (r.status !== 'fulfilled') continue;
    for (const v of r.value) {
      if (seen.has(v.videoId)) continue;
      seen.add(v.videoId);
      videos.push(v);
    }
  }

  videos.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

  return {
    channel: key,
    channels: CURATED_CHANNELS.map(({ key: k, name, category }) => ({ key: k, name, category })),
    fetchedAt: new Date().toISOString(),
    videos: videos.slice(0, 30),
  };
}

function parseCaptionXml(xml = '') {
  const rawCues = [];

  // Format A (IOS): <text start="7.086" dur="5.089">...</text>
  const textMatches = xml.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/gi);
  for (const m of textMatches) {
    const attrs = m[1] || '';
    const startM = attrs.match(/start=["']([\d.]+)["']/i);
    const durM = attrs.match(/dur=["']([\d.]+)["']/i);
    const text = decodeXmlEntities((m[2] || '').replace(/<[^>]+>/g, ' '));
    if (!text) continue;
    rawCues.push({
      start: startM ? parseFloat(startM[1]) : 0,
      dur: durM ? parseFloat(durM[1]) : 3,
      text,
    });
  }

  if (rawCues.length > 0) return rawCues;

  // Format B (ANDROID srv3): <p t="7086" d="5089">...</p>
  const pMatches = xml.matchAll(/<p\b([^>]*)>([\s\S]*?)<\/p>/gi);
  for (const m of pMatches) {
    const attrs = m[1] || '';
    const tM = attrs.match(/\bt=["'](\d+)["']/i);
    const dM = attrs.match(/\bd=["'](\d+)["']/i);
    const text = decodeXmlEntities((m[2] || '').replace(/<[^>]+>/g, ' '));
    if (!text) continue;
    rawCues.push({
      start: tM ? parseInt(tM[1], 10) / 1000 : 0,
      dur: dM ? parseInt(dM[1], 10) / 1000 : 3,
      text,
    });
  }

  return rawCues;
}

/**
 * Merge fragmented 1-2s auto-captions into clean sentence-length subtitle chunks
 * for smooth reading, phrase selection, and shadowing.
 */
function mergeSubtitleCues(cues) {
  if (cues.length === 0) return [];
  const merged = [];
  let cur = { ...cues[0] };

  for (let i = 1; i < cues.length; i++) {
    const nxt = cues[i];
    const span = nxt.start + nxt.dur - cur.start;
    const gap = nxt.start - (cur.start + cur.dur);
    const endsSentence = /[.!?]["'”’]?$/.test(cur.text);

    if (!endsSentence && span <= 11 && gap <= 1.4 && (cur.text.length + nxt.text.length) <= 170) {
      cur.text = `${cur.text} ${nxt.text}`.replace(/\s+/g, ' ').trim();
      cur.dur = Math.max(cur.dur, nxt.start + nxt.dur - cur.start);
    } else {
      merged.push(cur);
      cur = { ...nxt };
    }
  }
  merged.push(cur);
  return merged;
}

async function fetchPlayerCaptionTracks(videoId, apiKey) {
  const clients = [
    { name: 'IOS', version: '20.10.4', ua: IOS_UA },
    { name: 'ANDROID', version: '20.10.38', ua: ANDROID_UA },
  ];

  for (const cl of clients) {
    try {
      const r = await fetch(
        `https://www.youtube.com/youtubei/v1/player?key=${encodeURIComponent(apiKey)}&prettyPrint=false`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'User-Agent': cl.ua },
          body: JSON.stringify({
            videoId,
            context: { client: { clientName: cl.name, clientVersion: cl.version, hl: 'en', gl: 'US' } },
          }),
          signal: AbortSignal.timeout(10000),
        }
      );
      if (!r.ok) continue;
      const j = await r.json();
      const tracks = j?.captions?.playerCaptionsTracklistRenderer?.captionTracks || [];
      if (tracks.length > 0) {
        return {
          ua: cl.ua,
          tracks,
          videoDetails: j?.videoDetails || {},
        };
      }
    } catch {
      // Try next client
    }
  }
  return { ua: IOS_UA, tracks: [], videoDetails: {} };
}

export async function fetchYoutubeTranscript(videoIdOrUrl) {
  const videoId = extractVideoId(videoIdOrUrl);
  if (!videoId) {
    throw new Error('Link hoặc ID video YouTube không hợp lệ.');
  }

  // Fetch watch page + embed page + oEmbed in parallel so title/author/apiKey always succeed cleanly
  const [wrRes, emRes, oembedRes] = await Promise.allSettled([
    fetch(`https://www.youtube.com/watch?v=${videoId}&hl=en`, {
      headers: { 'User-Agent': WEB_UA, 'Accept-Language': 'en-US,en;q=0.9' },
      signal: AbortSignal.timeout(9000),
    }),
    fetch(`https://www.youtube.com/embed/${videoId}?hl=en`, {
      headers: { 'User-Agent': WEB_UA },
      signal: AbortSignal.timeout(8000),
    }),
    fetch(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${videoId}`)}&format=json`,
      { signal: AbortSignal.timeout(6000) }
    ),
  ]);

  const html =
    wrRes.status === 'fulfilled' && wrRes.value.ok ? await wrRes.value.text() : '';
  const embedHtml =
    emRes.status === 'fulfilled' && emRes.value.ok ? await emRes.value.text() : '';
  const oembed =
    oembedRes.status === 'fulfilled' && oembedRes.value.ok
      ? await oembedRes.value.json().catch(() => null)
      : null;

  const apiKey =
    html.match(/"INNERTUBE_API_KEY":"([^"]+)"/)?.[1] ||
    embedHtml.match(/"INNERTUBE_API_KEY":"([^"]+)"/)?.[1] ||
    '';

  const fallbackTitle = decodeXmlEntities(
    oembed?.title ||
      html.match(/<meta\s+name="title"\s+content="([^"]+)"/i)?.[1] ||
      html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.replace(/\s*-\s*YouTube$/i, '') ||
      ''
  );
  const fallbackAuthor = decodeXmlEntities(
    oembed?.author_name ||
      html.match(/"ownerChannelName":"([^"]+)"/)?.[1] ||
      ''
  );

  if (!apiKey) {
    return {
      videoId,
      title: fallbackTitle || `YouTube Video (${videoId})`,
      channelName: fallbackAuthor || 'YouTube',
      durationSeconds: 0,
      hasTranscript: false,
      isAutoGenerated: false,
      cues: [],
      note: 'YouTube hạn chế lấy phụ đề tự động từ máy chủ cloud. Bạn có thể bật nút CC ngay trên video để xem phụ đề gốc + dùng ô tra/lưu từ nhanh bên dưới, hoặc dán Transcript từ YouTube vào khung bên cạnh!',
    };
  }

  const { ua, tracks, videoDetails } = await fetchPlayerCaptionTracks(videoId, apiKey);

  const title = videoDetails?.title || fallbackTitle || `YouTube Video (${videoId})`;
  const channelName = videoDetails?.author || fallbackAuthor || 'YouTube';
  const durationSeconds = parseInt(videoDetails?.lengthSeconds || '0', 10) || 0;

  // Pick best English track (prefer manual over auto-generated ASR)
  const enTrack =
    tracks.find((t) => /^en(-[A-Za-z]+)?$/i.test(t.languageCode) && t.kind !== 'asr') ||
    tracks.find((t) => /^en/i.test(t.languageCode));

  // Optional official Vietnamese track if creator uploaded one
  const viTrack =
    tracks.find((t) => /^vi/i.test(t.languageCode) && t.kind !== 'asr') ||
    tracks.find((t) => /^vi/i.test(t.languageCode));

  if (!enTrack?.baseUrl) {
    return {
      videoId,
      title,
      channelName,
      durationSeconds,
      hasTranscript: false,
      isAutoGenerated: false,
      cues: [],
      note: 'Không tự kéo được phụ đề từ máy chủ (do video tắt phụ đề hoặc YouTube chặn IP cloud). Bạn vẫn bật được Subtitles/CC trực tiếp trên video để xem + gõ từ/cụm từ vào ô tra nhanh, hoặc dán Transcript từ YouTube vào đây!',
    };
  }

  const [enRes, viRes] = await Promise.allSettled([
    fetch(enTrack.baseUrl, { headers: { 'User-Agent': ua }, signal: AbortSignal.timeout(9000) }),
    viTrack?.baseUrl
      ? fetch(viTrack.baseUrl, { headers: { 'User-Agent': ua }, signal: AbortSignal.timeout(9000) })
      : Promise.resolve(null),
  ]);

  const enXml =
    enRes.status === 'fulfilled' && enRes.value && enRes.value.ok ? await enRes.value.text() : '';
  const viXml =
    viRes.status === 'fulfilled' && viRes.value && viRes.value.ok ? await viRes.value.text() : '';

  const rawEnCues = parseCaptionXml(enXml);
  const enCues = mergeSubtitleCues(rawEnCues);
  const viCues = viXml ? parseCaptionXml(viXml) : [];

  // Align official Vietnamese captions if available
  const alignedCues = enCues.map((cue) => {
    let vi = '';
    if (viCues.length > 0) {
      const overlapping = viCues.filter(
        (v) => v.start >= cue.start - 1.2 && v.start <= cue.start + cue.dur + 0.5
      );
      if (overlapping.length > 0) {
        vi = overlapping.map((v) => v.text).join(' ').trim();
      }
    }
    return {
      start: Number(cue.start.toFixed(2)),
      dur: Number(cue.dur.toFixed(2)),
      text: cue.text,
      vi: vi || undefined,
    };
  });

  return {
    videoId,
    title,
    channelName,
    durationSeconds,
    hasTranscript: alignedCues.length > 0,
    hasOfficialVi: viCues.length > 0,
    isAutoGenerated: enTrack.kind === 'asr',
    cues: alignedCues,
  };
}
