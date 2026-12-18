import { lookupStaticTranslation, type UiLang } from './i18nCatalog';

type TargetLang = Exclude<UiLang, 'vi'>;

const CACHE_KEY_PREFIX = 'vocabStudio:i18nCache:v1:';
const MAX_PERSISTED_ENTRIES = 1500;
const TRANSLATABLE_ATTRS = ['placeholder', 'title', 'aria-label'] as const;
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'KBD', 'SVG', 'TEXTAREA']);

// Vietnamese-exclusive diacritics (never occur in Pinyin or standard English)
const VI_EXCLUSIVE_RE =
  /[ăâđêôơưĂÂĐÊÔƠƯảãạẻẽẹỉĩịỏõọủũụỷỹỵằắẳẵặầấẩẫậềếểễệồốổỗộờớởỡợừứửữựẢÃẠẺẼẸỈĨỊỎÕỌỦŨỤỶỸỴẰẮẲẴẶẦẤẨẪẬỀẾỂỄỆỒỐỔỖỘỜỚỞỠỢỪỨỬỮỰ]/;

// General Vietnamese accented letters (including acute/grave that also appear in Pinyin)
const VI_GENERAL_ACCENT_RE = /[àáèéìíòóùúỳýÀÁÈÉÌÍÒÓÙÚỲÝ]/;

// Pinyin-only macrons / carons / umlaut-tones (never appear in Vietnamese)
const PINYIN_ONLY_RE = /[āēīōūǖǎěǐǒǔǚǘǜĀĒĪŌŪǕǍĚǏǑǓǙǗǛ]/;

// Common Vietnamese keywords (for short strings with only grave/acute accents like "Từ mới", "Bài học", "Cơ bản")
const VI_COMMON_WORD_RE =
  /(?:^|[\s([{"'·•\-/])(từ|câu|học|bài|chọn|nghe|gõ|xem|tìm|lọc|của|và|cho|với|trong|không|các|này|khi|là|có|mới|đúng|sai|ngày|tuần|tháng|năm|phút|giây|điểm|nhớ|hiện|ẩn|đóng|mở|lưu|xóa|sửa|thêm|tải|nhập|xuất|tiếp|trước|sau|xong|hủy|tắt|bật|âm|chữ|nghĩa|mẹo|cách|dạng|nhóm|sách|tiếng|hình|ảnh|bảng|tổng|chi|tiết|đáp|án|gợi|ý|kiểm|tra|tiến|tốc|phát|ghi|dịch|tạo|nhanh|chơi|truyện|lượng|giới|thành|cụm|nét|thanh|khái|niệm|quy|trình|lộ)(?:$|[\s)\]}"'.,:;!?·•\-/])/i;

// Track original Vietnamese strings & last applied translations per DOM node/attribute
const originalTextMap = new WeakMap<Text, string>();
const appliedTextMap = new WeakMap<Text, string>();
const originalAttrMap = new WeakMap<Element, Map<string, string>>();
const appliedAttrMap = new WeakMap<Element, Map<string, string>>();

// Persistent translation caches per target language
const memCache: Record<TargetLang, Map<string, string>> = {
  en: new Map(),
  zh: new Map(),
};
const cacheLoaded: Record<TargetLang, boolean> = { en: false, zh: false };
let cacheSaveTimer: number | null = null;

function ensureCacheLoaded(lang: TargetLang): Map<string, string> {
  if (cacheLoaded[lang]) return memCache[lang];
  cacheLoaded[lang] = true;
  try {
    const raw = localStorage.getItem(`${CACHE_KEY_PREFIX}${lang}`);
    if (raw) {
      const obj = JSON.parse(raw) as Record<string, string>;
      if (obj && typeof obj === 'object') {
        for (const [k, v] of Object.entries(obj)) {
          if (typeof v === 'string' && v.trim()) {
            memCache[lang].set(k, v);
          }
        }
      }
    }
  } catch {
    // ignore storage errors
  }
  return memCache[lang];
}

function scheduleCachePersist(lang: TargetLang): void {
  if (cacheSaveTimer !== null) return;
  cacheSaveTimer = window.setTimeout(() => {
    cacheSaveTimer = null;
    try {
      const map = memCache[lang];
      const entries = Array.from(map.entries());
      const trimmed =
        entries.length > MAX_PERSISTED_ENTRIES
          ? entries.slice(entries.length - MAX_PERSISTED_ENTRIES)
          : entries;
      const obj: Record<string, string> = {};
      for (const [k, v] of trimmed) obj[k] = v;
      localStorage.setItem(`${CACHE_KEY_PREFIX}${lang}`, JSON.stringify(obj));
    } catch {
      // ignore quota errors
    }
  }, 800);
}

/** Returns true if text is Vietnamese UI copy that should be translated (never English vocab/code or Chinese Pinyin). */
export function isTranslatableVietnamese(raw: string): boolean {
  const s = raw.trim();
  if (!s || s.length < 2) return false;
  if (/^[\d\s.,:%+\-–—/()[\]{}|•·→←↑↓×÷=<>!@#$^&*_~`"'\\]+$/.test(s)) return false;

  // Never touch Pinyin syllables unless the string explicitly contains Vietnamese-exclusive letters
  if (PINYIN_ONLY_RE.test(s) && !VI_EXCLUSIVE_RE.test(s)) return false;

  // Vietnamese-exclusive diacritics -> definitely Vietnamese
  if (VI_EXCLUSIVE_RE.test(s)) return true;

  // General accents (á, à, é, è, í, ì, ó, ò, ú, ù) -> translate only when paired with Vietnamese words
  if (VI_GENERAL_ACCENT_RE.test(s) && VI_COMMON_WORD_RE.test(s)) return true;

  return false;
}

function shouldSkipElement(el: Element | null): boolean {
  let cur: Element | null = el;
  while (cur) {
    if (SKIP_TAGS.has(cur.tagName)) return true;
    if (cur.getAttribute('data-no-i18n') === 'true') return true;
    if (cur.getAttribute('contenteditable') === 'true') return true;
    cur = cur.parentElement;
  }
  return false;
}

function preserveEdgeWhitespace(original: string, translatedTrimmed: string): string {
  const trimmed = original.trim();
  const idx = original.indexOf(trimmed);
  if (idx < 0) return translatedTrimmed;
  const leading = original.slice(0, idx);
  const trailing = original.slice(idx + trimmed.length);
  return `${leading}${translatedTrimmed}${trailing}`;
}

async function fetchSingleTranslation(text: string, lang: TargetLang): Promise<string> {
  const tl = lang === 'zh' ? 'zh-CN' : 'en';

  // 1) Try app's own multi-provider /api/translate endpoint
  try {
    const res = await fetch('/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, sl: 'vi', tl }),
    });
    if (res.ok) {
      const data = await res.json();
      const out = String(data?.translatedText || '').trim();
      if (out) return out;
    }
  } catch {
    // fall through to direct browser provider
  }

  // 2) Fallback: direct Google clients5 endpoint
  try {
    const res = await fetch(
      `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=vi&tl=${encodeURIComponent(
        tl
      )}&q=${encodeURIComponent(text)}`
    );
    if (res.ok) {
      const data = await res.json();
      const first = Array.isArray(data) ? data[0] : null;
      const out =
        typeof first === 'string'
          ? first.trim()
          : Array.isArray(first) && typeof first[0] === 'string'
            ? first[0].trim()
            : '';
      if (out) return out;
    }
  } catch {
    // ignore
  }

  return text;
}

/**
 * Translates a batch of distinct Vietnamese strings in as few HTTP requests as possible
 * using a safe line-marker protocol, falling back cleanly if the provider merges lines.
 */
async function translateBatch(items: string[], lang: TargetLang): Promise<Map<string, string>> {
  const out = new Map<string, string>();
  if (items.length === 0) return out;

  // Pack items into ~850 char chunks separated by a clear marker that translators preserve
  const SEP = '\n[[[VSEP]]]\n';
  const groups: string[][] = [];
  let cur: string[] = [];
  let curLen = 0;

  for (const item of items) {
    // Keep very long or multi-line items solo so line splitting never misaligns
    if (item.includes('\n') || item.length > 320) {
      if (cur.length > 0) {
        groups.push(cur);
        cur = [];
        curLen = 0;
      }
      groups.push([item]);
      continue;
    }
    if (cur.length >= 10 || curLen + item.length + SEP.length > 850) {
      if (cur.length > 0) groups.push(cur);
      cur = [item];
      curLen = item.length;
    } else {
      cur.push(item);
      curLen += item.length + SEP.length;
    }
  }
  if (cur.length > 0) groups.push(cur);

  // Process up to 2 groups concurrently for snappy UX without spamming endpoints
  let idx = 0;
  const worker = async () => {
    while (idx < groups.length) {
      const group = groups[idx++];
      if (group.length === 1) {
        const translated = await fetchSingleTranslation(group[0], lang);
        out.set(group[0], translated);
        continue;
      }
      const joined = group.join(SEP);
      const translatedBlock = await fetchSingleTranslation(joined, lang);
      const parts = translatedBlock.split(/\s*\[\[\[\s*VSEP\s*\]\]\]\s*/i);
      if (parts.length === group.length) {
        for (let i = 0; i < group.length; i++) {
          const piece = parts[i].trim();
          out.set(group[i], piece || group[i]);
        }
      } else {
        // Safe fallback: translate individually if delimiter was altered
        for (const item of group) {
          const single = await fetchSingleTranslation(item, lang);
          out.set(item, single);
        }
      }
    }
  };

  await Promise.all([worker(), worker()]);
  return out;
}

export interface DomTranslatorController {
  setLanguage: (lang: UiLang) => void;
  destroy: () => void;
}

/**
 * Creates a React-safe DOM translator mounted on the app root element.
 * - Instant 0ms translation for all static dictionary + pattern rules + cached strings
 * - Automatic debounced batch translation for remaining Vietnamese UI text
 * - 100% lossless restoration when switching back to Vietnamese ('vi')
 */
export function createAppDomTranslator(
  root: HTMLElement,
  onBusyChange?: (busy: boolean) => void
): DomTranslatorController {
  let currentLang: UiLang = 'vi';
  let observer: MutationObserver | null = null;
  let scanRafId: number | null = null;
  let flushTimer: number | null = null;
  let isMutatingDom = false;
  let activeRequests = 0;

  // Queue of uncached Vietnamese trimmed strings -> DOM targets waiting for them
  type TextTarget = { kind: 'text'; node: Text; originalRaw: string };
  type AttrTarget = { kind: 'attr'; el: Element; attr: string; originalRaw: string };
  type PendingTarget = TextTarget | AttrTarget;

  let pendingQueue = new Map<string, PendingTarget[]>();
  const inflightSet = new Set<string>();

  const updateBusy = () => {
    onBusyChange?.(activeRequests > 0);
  };

  const restoreTreeToVietnamese = () => {
    isMutatingDom = true;
    try {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node = walker.nextNode() as Text | null;
      while (node) {
        const orig = originalTextMap.get(node);
        if (orig !== undefined && appliedTextMap.get(node) === node.nodeValue) {
          node.nodeValue = orig;
        }
        appliedTextMap.delete(node);
        node = walker.nextNode() as Text | null;
      }

      const elements = root.querySelectorAll('*');
      elements.forEach((el) => {
        const origMap = originalAttrMap.get(el);
        const appMap = appliedAttrMap.get(el);
        if (!origMap || !appMap) return;
        for (const [attr, origVal] of origMap.entries()) {
          if (el.getAttribute(attr) === appMap.get(attr)) {
            el.setAttribute(attr, origVal);
          }
        }
        appMap.clear();
      });
    } finally {
      isMutatingDom = false;
    }
  };

  const resolveInstant = (raw: string, lang: TargetLang): string | null => {
    const staticHit = lookupStaticTranslation(raw, lang);
    if (staticHit !== null) return staticHit;
    const trimmed = raw.trim();
    const cache = ensureCacheLoaded(lang);
    const cached = cache.get(trimmed);
    if (cached) return preserveEdgeWhitespace(raw, cached);
    return null;
  };

  const enqueueTarget = (trimmed: string, target: PendingTarget) => {
    const list = pendingQueue.get(trimmed);
    if (list) {
      list.push(target);
    } else {
      pendingQueue.set(trimmed, [target]);
    }
    if (flushTimer === null) {
      flushTimer = window.setTimeout(() => {
        flushTimer = null;
        void flushPendingQueue();
      }, 110);
    }
  };

  const flushPendingQueue = async () => {
    if (currentLang === 'vi' || pendingQueue.size === 0) {
      pendingQueue.clear();
      return;
    }
    const langForBatch: TargetLang = currentLang;
    const snapshot = pendingQueue;
    pendingQueue = new Map();

    const keysToFetch: string[] = [];
    for (const k of snapshot.keys()) {
      if (!inflightSet.has(`${langForBatch}:${k}`)) {
        inflightSet.add(`${langForBatch}:${k}`);
        keysToFetch.push(k);
      }
    }
    if (keysToFetch.length === 0) return;

    activeRequests++;
    updateBusy();
    try {
      const results = await translateBatch(keysToFetch, langForBatch);
      const cache = ensureCacheLoaded(langForBatch);
      for (const [src, translated] of results.entries()) {
        if (translated && translated.trim()) {
          cache.set(src, translated.trim());
        }
      }
      scheduleCachePersist(langForBatch);

      // Apply only if user is still on the same language
      if (currentLang === langForBatch) {
        isMutatingDom = true;
        try {
          for (const [src, targets] of snapshot.entries()) {
            const translated = cache.get(src);
            if (!translated) continue;
            for (const t of targets) {
              if (t.kind === 'text') {
                if (!t.node.isConnected) continue;
                const currentOrig = originalTextMap.get(t.node);
                if (currentOrig !== t.originalRaw) continue;
                const nextVal = preserveEdgeWhitespace(t.originalRaw, translated);
                t.node.nodeValue = nextVal;
                appliedTextMap.set(t.node, nextVal);
              } else {
                if (!t.el.isConnected) continue;
                const origAttr = originalAttrMap.get(t.el)?.get(t.attr);
                if (origAttr !== t.originalRaw) continue;
                const nextVal = preserveEdgeWhitespace(t.originalRaw, translated);
                t.el.setAttribute(t.attr, nextVal);
                let appMap = appliedAttrMap.get(t.el);
                if (!appMap) {
                  appMap = new Map();
                  appliedAttrMap.set(t.el, appMap);
                }
                appMap.set(t.attr, nextVal);
              }
            }
          }
        } finally {
          isMutatingDom = false;
        }
      }
    } finally {
      for (const k of keysToFetch) {
        inflightSet.delete(`${langForBatch}:${k}`);
      }
      activeRequests = Math.max(0, activeRequests - 1);
      updateBusy();
    }
  };

  const scanAndTranslate = () => {
    if (currentLang === 'vi') return;
    const lang: TargetLang = currentLang;

    isMutatingDom = true;
    try {
      // 1. Walk Text Nodes
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node = walker.nextNode() as Text | null;
      while (node) {
        const parent = node.parentElement;
        if (parent && !shouldSkipElement(parent)) {
          const curVal = node.nodeValue ?? '';
          const lastApplied = appliedTextMap.get(node);

          // If React updated this node with new text, capture the new original
          let orig = originalTextMap.get(node);
          if (orig === undefined || (lastApplied !== undefined && curVal !== lastApplied)) {
            orig = curVal;
            originalTextMap.set(node, orig);
            appliedTextMap.delete(node);
          }

          if (orig.trim()) {
            const instant = resolveInstant(orig, lang);
            if (instant !== null) {
              if (node.nodeValue !== instant) {
                node.nodeValue = instant;
              }
              appliedTextMap.set(node, instant);
            } else if (isTranslatableVietnamese(orig)) {
              enqueueTarget(orig.trim(), { kind: 'text', node, originalRaw: orig });
            }
          }
        }
        node = walker.nextNode() as Text | null;
      }

      // 2. Walk Translatable Attributes (placeholder, title, aria-label)
      const elements = root.querySelectorAll('[placeholder], [title], [aria-label]');
      elements.forEach((el) => {
        if (shouldSkipElement(el)) return;
        for (const attr of TRANSLATABLE_ATTRS) {
          const curVal = el.getAttribute(attr);
          if (!curVal || !curVal.trim()) continue;

          let origMap = originalAttrMap.get(el);
          if (!origMap) {
            origMap = new Map();
            originalAttrMap.set(el, origMap);
          }
          let appMap = appliedAttrMap.get(el);
          if (!appMap) {
            appMap = new Map();
            appliedAttrMap.set(el, appMap);
          }

          let orig = origMap.get(attr);
          const lastApplied = appMap.get(attr);
          if (orig === undefined || (lastApplied !== undefined && curVal !== lastApplied)) {
            orig = curVal;
            origMap.set(attr, orig);
            appMap.delete(attr);
          }

          const instant = resolveInstant(orig, lang);
          if (instant !== null) {
            if (curVal !== instant) {
              el.setAttribute(attr, instant);
            }
            appMap.set(attr, instant);
          } else if (isTranslatableVietnamese(orig)) {
            enqueueTarget(orig.trim(), { kind: 'attr', el, attr, originalRaw: orig });
          }
        }
      });
    } finally {
      isMutatingDom = false;
    }
  };

  const scheduleScan = () => {
    if (currentLang === 'vi' || scanRafId !== null) return;
    scanRafId = window.requestAnimationFrame(() => {
      scanRafId = null;
      scanAndTranslate();
    });
  };

  const startObserver = () => {
    if (observer) return;
    observer = new MutationObserver(() => {
      if (isMutatingDom || currentLang === 'vi') return;
      scheduleScan();
    });
    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['placeholder', 'title', 'aria-label'],
    });
  };

  const stopObserver = () => {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    if (scanRafId !== null) {
      window.cancelAnimationFrame(scanRafId);
      scanRafId = null;
    }
  };

  return {
    setLanguage(nextLang: UiLang) {
      if (nextLang === currentLang) {
        if (nextLang !== 'vi') scheduleScan();
        return;
      }

      pendingQueue.clear();
      if (flushTimer !== null) {
        window.clearTimeout(flushTimer);
        flushTimer = null;
      }

      // Always restore clean Vietnamese originals first before switching to another target language
      if (currentLang !== 'vi') {
        restoreTreeToVietnamese();
      }

      currentLang = nextLang;

      if (nextLang === 'vi') {
        stopObserver();
        activeRequests = 0;
        updateBusy();
      } else {
        startObserver();
        // Run immediately + one frame later for any React state that just flushed
        scanAndTranslate();
        scheduleScan();
      }
    },
    destroy() {
      stopObserver();
      if (flushTimer !== null) {
        window.clearTimeout(flushTimer);
        flushTimer = null;
      }
      if (currentLang !== 'vi') {
        restoreTreeToVietnamese();
      }
    },
  };
}
