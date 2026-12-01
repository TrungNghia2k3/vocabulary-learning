import { useState, type MouseEvent } from 'react';
import type { VocabItem } from '../types';
import {
  cleanPhraseText,
  getSelectedPhraseFromWindow,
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

interface InteractiveParagraphProps {
  text: string;
  paraKey: string;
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
    e: MouseEvent,
    tok: string,
    wordIdx: number,
    savedSpan?: WordWiseSpanMatch
  ) => {
    if (stopPropagation) e.stopPropagation();
    if (getSelectedPhraseFromWindow()) return;

    if (phraseAnchor && phraseAnchor.paraKey === paraKey) {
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
      setPhraseAnchor({ paraKey, wordIdx, word: cleanPhraseText(tok) || tok });
      return;
    }

    // If user taps a word inside a saved multi-word phrase, open the whole saved phrase cleanly
    if (savedSpan && savedSpan.isPhrase) {
      const phrase = paragraphWords.slice(savedSpan.startIdx, savedSpan.endIdx + 1).join(' ');
      onLookupTerm(phrase, text, {
        paraKey,
        wordStartIdx: savedSpan.startIdx,
        wordEndIdx: savedSpan.endIdx,
        paragraphWords,
      });
      return;
    }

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
        onClick={(e) => handleWordClick(e, tok, myWordIdx, savedSpan)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleWordClick(e as unknown as MouseEvent, tok, myWordIdx, savedSpan);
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
                ? `Từ đã có trong Sheet "${matchedSheet.deck}": ${matchedSheet.meaning}`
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
          // Include whitespace only if the next word is still inside the span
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
              } else {
                if (stopPropagation) e.stopPropagation();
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

    // Default single token (may still be highlighted via savedSpan when wordWiseMode==='off' or familiar)
    renderedNodes.push(renderSingleTokenSpan(tokens[tIdx], tIdx, wIdx, wordIdxToSpan.get(wIdx)));
    tIdx += 1;
  }

  return (
    <span
      data-reader-selectable="true"
      data-cue-start={cueStart !== undefined ? cueStart : undefined}
      className={`select-text ${hasActiveRubyGloss ? 'leading-[2.25] sm:leading-[2.3]' : ''}`}
      onMouseUp={(e) => {
        if (stopPropagation) e.stopPropagation();
        const selected = getSelectedPhraseFromWindow();
        if (selected) {
          setPhraseAnchor(null);
          onLookupTerm(selected, text);
        }
      }}
    >
      {renderedNodes}
    </span>
  );
}
