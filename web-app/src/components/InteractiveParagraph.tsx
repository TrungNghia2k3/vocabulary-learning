import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, Languages, Volume2, X } from 'lucide-react';
import type { Accent, VocabItem } from '../types';
import { speakText } from '../utils/speech';
import {
  cleanPhraseText,
  getSelectedPhraseFromWindow,
  getSentenceWordRange,
  type ReaderLookupResult,
} from '../utils/readerLookup';
import {
  matchParagraphWordWise,
  normalizeWordWiseToken,
  type WordWiseMatcher,
  type WordWiseMode,
  type WordWiseSpanMatch,
} from '../utils/wordWise';

export interface ParagraphRangeMeta {
  paraKey: string;
  wordStartIdx: number;
  wordEndIdx: number;
  paragraphWords: string[];
}

interface QuickPeekState {
  token: string;
  wordIdx: number;
  vocab: VocabItem;
  anchorLeft: number;
  anchorTop: number;
  anchorBottom: number;
}

const QUICK_PEEK_DISMISS_EVENT = 'vocabStudio:quickPeekDismiss';

interface InteractiveParagraphProps {
  text: string;
  paraKey: string;
  accent: Accent;
  /** Optional YouTube cue timestamp for VideoStudioView */
  cueStart?: number;
  /** Stop click/mouseup bubbling to parent cue button (used in VideoStudioView) */
  stopPropagation?: boolean;
  highlightKnown: boolean;
  wordWiseMode: WordWiseMode;
  wordWiseMatcher: WordWiseMatcher;
  findSheetMatch: (token: string) => VocabItem | undefined;
  phraseMode: boolean;
  phraseAnchor: { paraKey: string; wordIdx: number; word: string } | null;
  setPhraseAnchor: (anchor: { paraKey: string; wordIdx: number; word: string } | null) => void;
  speakingWord: { paraKey: string; wordIdx: number } | null;
  lookup: ReaderLookupResult | null;
  onLookupTerm: (
    rawTerm: string,
    contextSentence: string,
    rangeMeta?: ParagraphRangeMeta
  ) => void;
}

export function InteractiveParagraph({
  text,
  paraKey,
  accent,
  cueStart,
  stopPropagation = false,
  highlightKnown,
  wordWiseMode,
  wordWiseMatcher,
  findSheetMatch,
  phraseMode,
  phraseAnchor,
  setPhraseAnchor,
  speakingWord,
  lookup,
  onLookupTerm,
}: InteractiveParagraphProps) {
  const [revealedGlossKeys, setRevealedGlossKeys] = useState<Set<string>>(() => new Set());
  const [quickPeek, setQuickPeek] = useState<QuickPeekState | null>(null);
  const peekCardRef = useRef<HTMLDivElement | null>(null);

  // Close Quick Peek whenever full Lookup Drawer opens or another paragraph opens a Quick Peek
  useEffect(() => {
    if (lookup) setQuickPeek(null);
  }, [lookup]);

  useEffect(() => {
    if (!quickPeek) return;

    const handleDismissOther = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail !== paraKey) setQuickPeek(null);
    };

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (peekCardRef.current && target && peekCardRef.current.contains(target)) {
        return;
      }
      // Allow tapping the same word again to upgrade to full lookup cleanly
      if (
        target instanceof HTMLElement &&
        target.dataset.quickPeekKey === `${paraKey}:${quickPeek.wordIdx}`
      ) {
        return;
      }
      setQuickPeek(null);
    };

    const handleScroll = () => {
      setQuickPeek(null);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickPeek(null);
    };

    window.addEventListener(QUICK_PEEK_DISMISS_EVENT, handleDismissOther);
    document.addEventListener('pointerdown', handlePointerDown, true);
    window.addEventListener('scroll', handleScroll, { capture: true, passive: true });
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener(QUICK_PEEK_DISMISS_EVENT, handleDismissOther);
      document.removeEventListener('pointerdown', handlePointerDown, true);
      window.removeEventListener('scroll', handleScroll, { capture: true });
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [quickPeek, paraKey]);

  const tokens = text.split(/(\s+)/);
  const paragraphWords = tokens.filter((t) => !/^\s+$/.test(t) && t.length > 0);
  const savedSpans = matchParagraphWordWise(paragraphWords, wordWiseMatcher);

  // Build quick lookup from wordIdx -> span it belongs to
  const wordIdxToSpan = new Map<number, WordWiseSpanMatch>();
  for (const span of savedSpans.values()) {
    for (let w = span.startIdx; w <= span.endIdx; w++) {
      wordIdxToSpan.set(w, span);
    }
  }

  const hasActiveRubyGloss =
    wordWiseMode !== 'off' &&
    Array.from(savedSpans.values()).some((s) => !s.isFamiliar && Boolean(s.gloss));

  const toggleRevealGloss = (revealKey: string, e: MouseEvent) => {
    e.stopPropagation();
    setRevealedGlossKeys((prev) => {
      const next = new Set(prev);
      if (next.has(revealKey)) next.delete(revealKey);
      else next.add(revealKey);
      return next;
    });
  };

  const handleWordClick = (
    e: MouseEvent<HTMLElement>,
    tok: string,
    wordIdx: number,
    savedSpan?: WordWiseSpanMatch,
    matchedSheet?: VocabItem
  ) => {
    if (stopPropagation) e.stopPropagation();
    if (getSelectedPhraseFromWindow()) return;

    if (phraseAnchor && phraseAnchor.paraKey === paraKey) {
      setQuickPeek(null);
      const start = Math.min(phraseAnchor.wordIdx, wordIdx);
      const end = Math.max(phraseAnchor.wordIdx, wordIdx);
      setPhraseAnchor(null);
      const phrase = paragraphWords.slice(start, end + 1).join(' ');
      onLookupTerm(phrase, text, {
        paraKey,
        wordStartIdx: start,
        wordEndIdx: end,
        paragraphWords,
      });
      return;
    }

    if (phraseMode) {
      setQuickPeek(null);
      setPhraseAnchor({ paraKey, wordIdx, word: cleanPhraseText(tok) || tok });
      return;
    }

    // If user taps a word inside a saved multi-word phrase, open the whole saved phrase cleanly
    if (savedSpan && savedSpan.isPhrase) {
      setQuickPeek(null);
      const phrase = paragraphWords.slice(savedSpan.startIdx, savedSpan.endIdx + 1).join(' ');
      onLookupTerm(phrase, text, {
        paraKey,
        wordStartIdx: savedSpan.startIdx,
        wordEndIdx: savedSpan.endIdx,
        paragraphWords,
      });
      return;
    }

    // Quick Peek 1-tap bubble for green Sheet-matched words (replaces hover on mobile/iPhone X!)
    // Tapping the same word a 2nd time while Quick Peek is open upgrades to the full Lookup Drawer.
    if (matchedSheet && !savedSpan) {
      if (quickPeek && quickPeek.wordIdx === wordIdx) {
        setQuickPeek(null);
        onLookupTerm(tok, text, {
          paraKey,
          wordStartIdx: wordIdx,
          wordEndIdx: wordIdx,
          paragraphWords,
        });
        return;
      }
      const rect = e.currentTarget.getBoundingClientRect();
      window.dispatchEvent(new CustomEvent(QUICK_PEEK_DISMISS_EVENT, { detail: paraKey }));
      setQuickPeek({
        token: tok,
        wordIdx,
        vocab: matchedSheet,
        anchorLeft: rect.left + rect.width / 2,
        anchorTop: rect.top,
        anchorBottom: rect.bottom,
      });
      return;
    }

    setQuickPeek(null);
    onLookupTerm(tok, text, {
      paraKey,
      wordStartIdx: wordIdx,
      wordEndIdx: wordIdx,
      paragraphWords,
    });
  };

  const renderSingleTokenSpan = (
    tok: string,
    tokenArrayIdx: number,
    myWordIdx: number,
    savedSpan?: WordWiseSpanMatch
  ) => {
    const cleaned = normalizeWordWiseToken(tok);
    const isAnchor = phraseAnchor?.paraKey === paraKey && phraseAnchor.wordIdx === myWordIdx;
    const isSpokenWord = speakingWord?.paraKey === paraKey && speakingWord.wordIdx === myWordIdx;
    const isPeeking = quickPeek?.wordIdx === myWordIdx;
    const isInActiveLookup =
      lookup?.paraKey === paraKey &&
      typeof lookup.wordStartIdx === 'number' &&
      typeof lookup.wordEndIdx === 'number' &&
      myWordIdx >= lookup.wordStartIdx &&
      myWordIdx <= lookup.wordEndIdx;

    if (cleaned.length < 1 && !phraseMode && !savedSpan) {
      return (
        <span
          key={tokenArrayIdx}
          className={
            isSpokenWord
              ? 'rounded-[3px] bg-amber-300 text-slate-950 ring-2 ring-amber-300/90 transition-colors duration-75 dark:bg-amber-400 dark:text-slate-950 dark:ring-amber-400/90'
              : undefined
          }
        >
          {tok}
        </span>
      );
    }

    const matchedSheet = highlightKnown ? findSheetMatch(cleaned) : undefined;
    const isActiveSaved = Boolean(savedSpan && !savedSpan.isFamiliar);
    const isFamiliarSaved = Boolean(savedSpan && savedSpan.isFamiliar);

    let cls =
      'cursor-pointer rounded px-0.5 transition-colors duration-75 hover:bg-indigo-100/80 hover:text-indigo-800 dark:hover:bg-indigo-950/70 dark:hover:text-indigo-200';
    if (isSpokenWord) {
      const weightCls = isInActiveLookup
        ? 'font-bold'
        : isActiveSaved || matchedSheet
          ? 'font-semibold'
          : '';
      cls = `cursor-pointer rounded bg-amber-300 px-0.5 ${weightCls} text-slate-950 ring-2 ring-amber-300/90 transition-colors duration-75 dark:bg-amber-400 dark:text-slate-950 dark:ring-amber-400/90`;
    } else if (isAnchor) {
      cls =
        'cursor-pointer rounded bg-violet-600 px-0.5 font-bold text-white ring-2 ring-violet-300 transition-colors';
    } else if (isInActiveLookup) {
      cls =
        'cursor-pointer rounded bg-violet-100 px-0.5 font-bold text-violet-900 underline decoration-violet-400 underline-offset-4 dark:bg-violet-900/70 dark:text-violet-100';
    } else if (isPeeking) {
      cls =
        'cursor-pointer rounded bg-emerald-600 px-0.5 font-semibold text-white ring-2 ring-emerald-300 transition-colors dark:bg-emerald-500 dark:text-slate-950';
    } else if (isActiveSaved) {
      cls =
        'cursor-pointer rounded bg-amber-100/90 px-0.5 font-semibold text-amber-950 underline decoration-amber-400 decoration-2 underline-offset-4 hover:bg-amber-200/90 dark:bg-amber-950/65 dark:text-amber-100 dark:decoration-amber-500 dark:hover:bg-amber-900/80';
    } else if (isFamiliarSaved) {
      cls =
        'cursor-pointer rounded px-0.5 underline decoration-amber-400/50 decoration-dotted underline-offset-4 hover:bg-amber-50 dark:hover:bg-amber-950/40';
    } else if (matchedSheet) {
      cls =
        'cursor-pointer rounded bg-emerald-100/80 px-0.5 font-semibold text-emerald-900 underline decoration-emerald-400/80 decoration-dotted underline-offset-4 hover:bg-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-200 dark:hover:bg-emerald-900';
    }

    return (
      <span
        key={tokenArrayIdx}
        role="button"
        tabIndex={0}
        data-quick-peek-key={matchedSheet && !savedSpan ? `${paraKey}:${myWordIdx}` : undefined}
        onClick={(e) => handleWordClick(e, tok, myWordIdx, savedSpan, matchedSheet)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleWordClick(
              e as unknown as MouseEvent<HTMLElement>,
              tok,
              myWordIdx,
              savedSpan,
              matchedSheet
            );
          }
        }}
        title={
          phraseMode || phraseAnchor?.paraKey === paraKey
            ? phraseAnchor?.paraKey === paraKey
              ? 'Chạm để kết thúc cụm/câu tại đây'
              : 'Chạm để chọn từ đầu tiên của cụm'
            : savedSpan
              ? `Sổ từ (${savedSpan.isFamiliar ? 'Đã quen' : 'Đang học'}): ${savedSpan.meaning}`
              : matchedSheet
                ? `Từ đã có trong Sheet "${matchedSheet.deck}": ${matchedSheet.meaning} (Chạm để xem nhanh)`
                : 'Chạm tra từ (bấm "Dịch cả câu" trong bảng tra hoặc bôi đen câu dài)'
        }
        className={cls}
      >
        {tok}
      </span>
    );
  };

  // Precompute wordIdx for each entry in `tokens`
  const tokenWordIdx: number[] = [];
  let runningIdx = -1;
  for (let i = 0; i < tokens.length; i++) {
    if (/^\s+$/.test(tokens[i]) || tokens[i].length === 0) {
      tokenWordIdx.push(-1);
    } else {
      runningIdx += 1;
      tokenWordIdx.push(runningIdx);
    }
  }

  const renderedNodes: React.ReactNode[] = [];
  let tIdx = 0;

  while (tIdx < tokens.length) {
    const wIdx = tokenWordIdx[tIdx];
    if (wIdx === -1) {
      renderedNodes.push(<span key={`ws-${tIdx}`}>{tokens[tIdx]}</span>);
      tIdx += 1;
      continue;
    }

    const spanStart = savedSpans.get(wIdx);
    const showGloss =
      Boolean(spanStart) &&
      !spanStart!.isFamiliar &&
      wordWiseMode !== 'off' &&
      Boolean(spanStart!.gloss);

    // Case A: Short saved word or phrase (1..4 words) with active Word Wise gloss -> Crisp Kindle <ruby>
    if (spanStart && showGloss && spanStart.endIdx - spanStart.startIdx <= 3) {
      const innerNodes: React.ReactNode[] = [];
      let cursor = tIdx;
      while (cursor < tokens.length) {
        const cw = tokenWordIdx[cursor];
        if (cw === -1) {
          let peek = cursor + 1;
          while (peek < tokens.length && tokenWordIdx[peek] === -1) peek += 1;
          if (peek < tokens.length && tokenWordIdx[peek] <= spanStart.endIdx) {
            innerNodes.push(<span key={`sws-${cursor}`}>{tokens[cursor]}</span>);
            cursor += 1;
            continue;
          }
          break;
        }
        if (cw > spanStart.endIdx) break;
        innerNodes.push(renderSingleTokenSpan(tokens[cursor], cursor, cw, spanStart));
        cursor += 1;
      }

      const revealKey = `${paraKey}:${spanStart.startIdx}`;
      const isBlurred = wordWiseMode === 'blur' && !revealedGlossKeys.has(revealKey);

      renderedNodes.push(
        <ruby key={`ruby-${tIdx}`} className="ww-ruby">
          {innerNodes}
          <rt
            onClick={(e) => {
              if (wordWiseMode === 'blur') {
                toggleRevealGloss(revealKey, e);
              } else if (stopPropagation) {
                e.stopPropagation();
              }
            }}
            title={
              wordWiseMode === 'blur'
                ? 'Chạm nhẹ để ẩn/hiện nghĩa tiếng Việt ngay tại chỗ'
                : spanStart.meaning
            }
            className={`ww-rt text-amber-700 dark:text-amber-300 ${
              wordWiseMode === 'blur'
                ? isBlurred
                  ? 'cursor-pointer blur-[3.5px] opacity-80 transition hover:blur-none hover:opacity-100'
                  : 'cursor-pointer transition'
                : ''
            }`}
          >
            {spanStart.gloss}
          </rt>
        </ruby>
      );
      tIdx = cursor;
      continue;
    }

    // Case B: Long saved phrase/sentence (5+ words) -> natural multi-line wrap + inline gloss pill right after
    if (spanStart && showGloss && spanStart.endIdx - spanStart.startIdx >= 4) {
      const innerNodes: React.ReactNode[] = [];
      let cursor = tIdx;
      while (cursor < tokens.length) {
        const cw = tokenWordIdx[cursor];
        if (cw === -1) {
          let peek = cursor + 1;
          while (peek < tokens.length && tokenWordIdx[peek] === -1) peek += 1;
          if (peek < tokens.length && tokenWordIdx[peek] <= spanStart.endIdx) {
            innerNodes.push(<span key={`lws-${cursor}`}>{tokens[cursor]}</span>);
            cursor += 1;
            continue;
          }
          break;
        }
        if (cw > spanStart.endIdx) break;
        innerNodes.push(renderSingleTokenSpan(tokens[cursor], cursor, cw, spanStart));
        cursor += 1;
      }

      const revealKey = `${paraKey}:${spanStart.startIdx}`;
      const isBlurred = wordWiseMode === 'blur' && !revealedGlossKeys.has(revealKey);

      renderedNodes.push(
        <span key={`longspan-${tIdx}`} className="inline">
          {innerNodes}
          <span
            role="button"
            tabIndex={0}
            onClick={(e) => {
              if (wordWiseMode === 'blur') {
                toggleRevealGloss(revealKey, e);
              } else if (stopPropagation) {
                e.stopPropagation();
              }
            }}
            title={
              wordWiseMode === 'blur'
                ? 'Chạm nhẹ để ẩn/hiện bản dịch câu đã lưu'
                : spanStart.meaning
            }
            className={`ml-1 inline-block select-none rounded-md bg-amber-100/90 px-1.5 py-0.5 align-baseline text-[11px] font-bold leading-snug text-amber-800 dark:bg-amber-950/80 dark:text-amber-200 ${
              wordWiseMode === 'blur'
                ? isBlurred
                  ? 'cursor-pointer blur-[4px] opacity-80 transition hover:blur-none hover:opacity-100'
                  : 'cursor-pointer transition'
                : ''
            }`}
          >
            ({spanStart.gloss})
          </span>
        </span>
      );
      tIdx = cursor;
      continue;
    }

    // Default single token
    renderedNodes.push(renderSingleTokenSpan(tokens[tIdx], tIdx, wIdx, wordIdxToSpan.get(wIdx)));
    tIdx += 1;
  }

  // Render Quick Peek floating bubble in document.body portal (clamped safely for iPhone X 375px screens)
  const renderQuickPeekPortal = () => {
    if (!quickPeek || typeof document === 'undefined') return null;

    const vw = typeof window !== 'undefined' ? window.innerWidth : 375;
    const bubbleW = Math.min(288, vw - 24);
    const left = Math.max(12, Math.min(vw - bubbleW - 12, quickPeek.anchorLeft - bubbleW / 2));
    const showBelow = quickPeek.anchorTop < 140;
    const phonetic = quickPeek.vocab.phoneticUk || quickPeek.vocab.phoneticUs;

    return createPortal(
      <div
        ref={peekCardRef}
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'fixed',
          left: `${left}px`,
          width: `${bubbleW}px`,
          ...(showBelow
            ? { top: `${quickPeek.anchorBottom + 8}px` }
            : { bottom: `${Math.max(12, (typeof window !== 'undefined' ? window.innerHeight : 800) - quickPeek.anchorTop + 8)}px` }),
        }}
        className="z-[70] rounded-2xl border border-emerald-200 bg-white/98 p-3 shadow-xl ring-1 ring-emerald-900/10 backdrop-blur-md dark:border-emerald-800/80 dark:bg-slate-900/98"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                {quickPeek.vocab.word}
              </span>
              {phonetic && (
                <span className="text-[11px] font-medium text-slate-400">{phonetic}</span>
              )}
              <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 text-[9.5px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                {quickPeek.vocab.deck}
              </span>
            </div>
            <p className="mt-1 text-xs font-bold leading-snug text-emerald-800 dark:text-emerald-200">
              {quickPeek.vocab.meaning}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => speakText(quickPeek.vocab.word, accent, 0.95)}
              aria-label="Nghe phát âm"
              className="rounded-lg bg-emerald-50 p-1.5 text-emerald-700 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 dark:bg-emerald-950/70 dark:text-emerald-300"
            >
              <Volume2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setQuickPeek(null)}
              aria-label="Đóng"
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:text-white dark:hover:bg-slate-800"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between gap-1.5 border-t border-slate-100 pt-2 dark:border-slate-800">
          <button
            type="button"
            onClick={() => {
              const bounds = getSentenceWordRange(
                paragraphWords,
                quickPeek.wordIdx,
                quickPeek.wordIdx
              );
              const sentence = paragraphWords.slice(bounds.start, bounds.end + 1).join(' ');
              setQuickPeek(null);
              onLookupTerm(sentence, text, {
                paraKey,
                wordStartIdx: bounds.start,
                wordEndIdx: bounds.end,
                paragraphWords,
              });
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2 py-1 text-[11px] font-bold text-indigo-700 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 dark:bg-indigo-950/60 dark:text-indigo-300"
          >
            <Languages className="h-3 w-3" /> Dịch cả câu
          </button>
          <button
            type="button"
            onClick={() => {
              const tok = quickPeek.token;
              const idx = quickPeek.wordIdx;
              setQuickPeek(null);
              onLookupTerm(tok, text, {
                paraKey,
                wordStartIdx: idx,
                wordEndIdx: idx,
                paragraphWords,
              });
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <ExternalLink className="h-3 w-3" /> Tra chi tiết
          </button>
        </div>
      </div>,
      document.body
    );
  };

  return (
    <>
      <span
        data-reader-selectable="true"
        data-cue-start={cueStart !== undefined ? cueStart : undefined}
        className={`select-text ${hasActiveRubyGloss ? 'leading-[2.25] sm:leading-[2.3]' : ''}`}
        onMouseUp={(e) => {
          if (stopPropagation) e.stopPropagation();
          const selected = getSelectedPhraseFromWindow();
          if (selected) {
            setQuickPeek(null);
            setPhraseAnchor(null);
            onLookupTerm(selected, text);
          }
        }}
      >
        {renderedNodes}
      </span>
      {renderQuickPeekPortal()}
    </>
  );
}
