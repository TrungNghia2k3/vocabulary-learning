import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Copy,
  ExternalLink,
  Languages,
  Loader2,
  Plus,
  RefreshCw,
  TextSelect,
  Volume2,
  X,
} from 'lucide-react';
import type { Accent } from '../types';
import { speakText } from '../utils/speech';
import {
  getCambridgeUrl,
  getReaderSelectionFromWindow,
  getSentenceWordRange,
  type ReaderLookupResult,
  type ReaderSelectionInfo,
} from '../utils/readerLookup';

interface ReaderLookupDrawerProps {
  lookup: ReaderLookupResult;
  accent: Accent;
  isSheetConnected: boolean;
  targetSheetLabel: string; // e.g. 'News Vocab' or 'Book Vocab'
  savedSyncStatus?: 'synced' | 'syncing' | 'local' | 'error';
  savedSyncError?: string;
  isAlreadySavedLocally: boolean;
  isFamiliar?: boolean;
  onToggleFamiliar?: () => void;
  accentTone?: 'teal' | 'blue';
  onClose: () => void;
  onExpandRange?: (dir: 'left' | 'right' | 'sentence') => void;
  onPickRangeEnd?: () => void;
  onSave: (customMeaning: string) => void;
  onOpenSheetSetup?: () => void;
}

export function ReaderLookupDrawer({
  lookup,
  accent,
  isSheetConnected,
  targetSheetLabel,
  savedSyncStatus,
  savedSyncError,
  isAlreadySavedLocally,
  isFamiliar = false,
  onToggleFamiliar,
  accentTone = 'teal',
  onClose,
  onExpandRange,
  onPickRangeEnd,
  onSave,
  onOpenSheetSetup,
}: ReaderLookupDrawerProps) {
  const [editedMeaning, setEditedMeaning] = useState<string>('');
  const [copiedMeaning, setCopiedMeaning] = useState<boolean>(false);

  useEffect(() => {
    setEditedMeaning(
      lookup.viMeaning || lookup.sheetMatch?.meaning || lookup.definitions[0]?.def || ''
    );
    setCopiedMeaning(false);
  }, [lookup.cleaned, lookup.viMeaning, lookup.sheetMatch?.meaning, lookup.definitions]);

  const wordCount = lookup.cleaned.split(/\s+/).filter(Boolean).length;
  const isLongSentence = wordCount > 6;

  const canExpandLeft =
    Boolean(onExpandRange) &&
    typeof lookup.wordStartIdx === 'number' &&
    lookup.wordStartIdx > 0;
  const canExpandRight =
    Boolean(onExpandRange) &&
    typeof lookup.wordEndIdx === 'number' &&
    Array.isArray(lookup.paragraphWords) &&
    lookup.wordEndIdx < lookup.paragraphWords.length - 1;

  const canExpandSentence = (() => {
    if (
      !onExpandRange ||
      !Array.isArray(lookup.paragraphWords) ||
      typeof lookup.wordStartIdx !== 'number' ||
      typeof lookup.wordEndIdx !== 'number'
    ) {
      return false;
    }
    const bounds = getSentenceWordRange(
      lookup.paragraphWords,
      lookup.wordStartIdx,
      lookup.wordEndIdx
    );
    return bounds.start < lookup.wordStartIdx || bounds.end > lookup.wordEndIdx;
  })();

  const useMultilineInput = lookup.isPhrase || editedMeaning.length > 65;

  const isBlue = accentTone === 'blue';
  const primaryBtnBg = isBlue ? 'bg-blue-600 hover:bg-blue-700' : 'bg-teal-600 hover:bg-teal-700';
  const audioPillCls = isBlue
    ? 'bg-blue-50 text-blue-700 hover:bg-blue-100 dark:hover:bg-blue-900/60 dark:bg-blue-950 dark:text-blue-300'
    : 'bg-teal-50 text-teal-700 hover:bg-teal-100 dark:hover:bg-teal-900/60 dark:bg-teal-950 dark:text-teal-300';

  const handleCopyMeaning = async () => {
    const text = editedMeaning.trim();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(`${lookup.cleaned}\n→ ${text}`);
      setCopiedMeaning(true);
      setTimeout(() => setCopiedMeaning(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-2xl px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-4">
      <div className="max-h-[82dvh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl ring-1 ring-slate-900/10 dark:border-slate-700 dark:bg-slate-900">
        {/* Top Row: Word / Phrase / Sentence + Audio + Close */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <h4
                className={`font-extrabold leading-snug text-slate-900 dark:text-white ${
                  isLongSentence
                    ? 'max-h-24 w-full overflow-y-auto text-sm sm:text-base'
                    : 'text-base sm:text-lg'
                }`}
              >
                {lookup.cleaned}
              </h4>
              {lookup.isPhrase ? (
                <span className="rounded-md bg-violet-100 px-1.5 py-0.5 text-[10px] font-extrabold text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                  {isLongSentence ? `Cả câu (${wordCount} từ)` : `Cụm từ (${wordCount} từ)`}
                </span>
              ) : (
                <>
                  {lookup.phonetic && (
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {lookup.phonetic}
                    </span>
                  )}
                  {lookup.partOfSpeech && (
                    <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {lookup.partOfSpeech}
                    </span>
                  )}
                </>
              )}
              <button
                type="button"
                onClick={() => speakText(lookup.cleaned, accent, 0.95)}
                className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold ${audioPillCls}`}
              >
                <Volume2 className="h-3.5 w-3.5" /> Nghe
              </button>
            </div>

            {/* Mobile-first expansion controls: ← Left, Right →, 1-tap Full Sentence, or Pick End Word */}
            {(canExpandLeft || canExpandRight || canExpandSentence || Boolean(onPickRangeEnd)) && (
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {canExpandSentence && (
                  <button
                    type="button"
                    onClick={() => onExpandRange?.('sentence')}
                    className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-extrabold text-white shadow-2xs transition hover:bg-indigo-700"
                    title="Tự động chọn và dịch trọn câu chứa từ này"
                  >
                    <Languages className="h-3 w-3" /> Dịch cả câu
                  </button>
                )}
                {onPickRangeEnd && (canExpandLeft || canExpandRight) && (
                  <button
                    type="button"
                    onClick={onPickRangeEnd}
                    className="inline-flex items-center gap-1 rounded-lg border border-violet-200 bg-violet-50 px-2 py-1 text-[11px] font-bold text-violet-700 transition hover:bg-violet-100 dark:hover:bg-violet-900/60 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300"
                    title="Chạm vào 1 từ khác trong đoạn để chọn trọn cụm/câu từ đây đến từ đó"
                  >
                    <TextSelect className="h-3 w-3" /> Chọn từ cuối
                  </button>
                )}
                {(canExpandLeft || canExpandRight) && (
                  <>
                    <button
                      type="button"
                      disabled={!canExpandLeft}
                      onClick={() => onExpandRange?.('left')}
                      className="inline-flex items-center gap-0.5 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-bold text-slate-700 hover:border-violet-400 hover:bg-violet-50 dark:hover:bg-violet-950/60 hover:text-violet-700 dark:hover:text-violet-300 disabled:opacity-35 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <ChevronLeft className="h-3 w-3" /> Trái
                    </button>
                    <button
                      type="button"
                      disabled={!canExpandRight}
                      onClick={() => onExpandRange?.('right')}
                      className="inline-flex items-center gap-0.5 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-bold text-slate-700 hover:border-violet-400 hover:bg-violet-50 dark:hover:bg-violet-950/60 hover:text-violet-700 dark:hover:text-violet-300 disabled:opacity-35 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      Phải <ChevronRight className="h-3 w-3" />
                    </button>
                  </>
                )}
              </div>
            )}

            {lookup.sheetMatch && (
              <p className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                <CheckCircle2 className="h-3 w-3" />
                Đã có trong Sheet “{lookup.sheetMatch.deck}”: {lookup.sheetMatch.meaning}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng tra từ"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:text-white dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body: Meaning (Editable multiline for phrases/sentences!) + English definitions */}
        {lookup.loading ? (
          <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
            <Loader2 className="h-4 w-4 animate-spin text-indigo-600" />
            {isLongSentence
              ? 'Đang dịch cả câu sang tiếng Việt...'
              : lookup.isPhrase
                ? 'Đang dịch cả cụm từ theo ngữ cảnh...'
                : 'Đang tra từ điển & dịch tiếng Việt...'}
          </div>
        ) : (
          <div className="mt-2.5 space-y-2">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wide text-slate-400">
                Nghĩa tiếng Việt (có thể sửa nhanh trước khi lưu)
              </label>
              {useMultilineInput ? (
                <textarea
                  rows={isLongSentence ? 3 : 2}
                  value={editedMeaning}
                  onChange={(e) => setEditedMeaning(e.target.value)}
                  placeholder="Nhập hoặc chỉnh sửa bản dịch tiếng Việt..."
                  className="mt-1 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[16px] leading-relaxed font-semibold text-slate-900 focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none sm:text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              ) : (
                <input
                  type="text"
                  value={editedMeaning}
                  onChange={(e) => setEditedMeaning(e.target.value)}
                  placeholder="Nhập hoặc chỉnh sửa nghĩa tiếng Việt..."
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-[16px] font-bold text-slate-900 focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none sm:text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              )}
            </div>

            {lookup.definitions.length > 0 && (
              <ul className="space-y-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {lookup.definitions.map((d, i) => (
                  <li key={i}>
                    • {d.def}
                    {d.example && (
                      <span className="block pl-3 italic text-slate-400">“{d.example}”</span>
                    )}
                  </li>
                ))}
              </ul>
            )}

            {lookup.error && (
              <p className="text-xs text-rose-600 dark:text-rose-400">{lookup.error}</p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 dark:border-slate-800">
              {wordCount <= 5 ? (
                <a
                  href={getCambridgeUrl(lookup.cleaned)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  Mở Cambridge <ExternalLink className="h-3 w-3" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleCopyMeaning}
                  className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  {copiedMeaning ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> Đã chép bản dịch
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Chép câu & nghĩa
                    </>
                  )}
                </button>
              )}

              <div className="flex flex-wrap items-center gap-2">
                {isAlreadySavedLocally && onToggleFamiliar && (
                  <button
                    type="button"
                    onClick={onToggleFamiliar}
                    className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-bold transition ${
                      isFamiliar
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                        : 'border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900/60 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
                    }`}
                    title={
                      isFamiliar
                        ? 'Đang ẩn nghĩa nhỏ Word Wise cho từ này — bấm để bật lại nếu quên'
                        : 'Đánh dấu đã quen để ẩn chữ nghĩa nhỏ Word Wise trên từ này'
                    }
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{isFamiliar ? 'Đã quen ✓' : 'Đánh dấu đã quen'}</span>
                  </button>
                )}

                {!isSheetConnected && onOpenSheetSetup && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenSheetSetup();
                    }}
                    className="rounded-xl border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-[11px] font-bold text-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900/60 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
                  >
                    Bật lưu thẳng Sheet
                  </button>
                )}

                <button
                  type="button"
                  disabled={savedSyncStatus === 'syncing'}
                  onClick={() => onSave(editedMeaning.trim())}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold text-white transition disabled:opacity-60 ${
                    savedSyncStatus === 'synced'
                      ? 'bg-emerald-600 hover:bg-emerald-700'
                      : savedSyncStatus === 'error'
                        ? 'bg-rose-600 hover:bg-rose-700'
                        : primaryBtnBg
                  }`}
                >
                  {savedSyncStatus === 'syncing' ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" /> Đang gửi lên {targetSheetLabel}...
                    </>
                  ) : savedSyncStatus === 'synced' ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> Đã lên {targetSheetLabel} ✓
                    </>
                  ) : savedSyncStatus === 'error' ? (
                    <>
                      <RefreshCw className="h-3.5 w-3.5" /> Lỗi gửi — Thử lại
                    </>
                  ) : isAlreadySavedLocally ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> Đã lưu cục bộ
                    </>
                  ) : isSheetConnected ? (
                    <>
                      <Cloud className="h-3.5 w-3.5" />{' '}
                      {isLongSentence
                        ? `Lưu câu vào ${targetSheetLabel}`
                        : lookup.isPhrase
                          ? `Lưu cụm vào ${targetSheetLabel}`
                          : `Lưu vào ${targetSheetLabel}`}
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5" />{' '}
                      {isLongSentence ? 'Lưu câu này' : lookup.isPhrase ? 'Lưu cụm từ' : 'Lưu vào sổ từ'}
                    </>
                  )}
                </button>
              </div>
            </div>

            {savedSyncStatus === 'error' && savedSyncError && (
              <p className="text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                {savedSyncError}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

interface ReaderSelectionFabProps {
  /** Whether the main lookup drawer is currently open */
  hasOpenLookup: boolean;
  /** Active 2-tap phrase/sentence anchor word (if user is picking the end word) */
  phraseAnchorWord?: string | null;
  onCancelAnchor?: () => void;
  onTranslateSelection: (info: ReaderSelectionInfo) => void;
}

/**
 * Floating iOS/Mobile-friendly selection helper:
 * 1. Listens to `selectionchange` (which iOS Safari fires when dragging blue text-selection handles,
 *    unlike `mouseup`!) and displays a 1-tap "Dịch đoạn đang chọn (N từ)" button at the bottom.
 * 2. When 2-tap range selection is active (`phraseAnchorWord`), displays a clear sticky guide bar
 *    so the user can easily tap the end word anywhere in the paragraph even on small screens.
 */
export function ReaderSelectionFab({
  hasOpenLookup,
  phraseAnchorWord,
  onCancelAnchor,
  onTranslateSelection,
}: ReaderSelectionFabProps) {
  const [selectionInfo, setSelectionInfo] = useState<ReaderSelectionInfo | null>(null);

  useEffect(() => {
    let timer: number | null = null;

    const readSelection = () => {
      const info = getReaderSelectionFromWindow(true);
      setSelectionInfo(info);
    };

    const handleSelectionChange = () => {
      if (timer !== null) window.clearTimeout(timer);
      timer = window.setTimeout(readSelection, 140);
    };

    const handleTouchEnd = () => {
      if (timer !== null) window.clearTimeout(timer);
      timer = window.setTimeout(readSelection, 180);
    };

    document.addEventListener('selectionchange', handleSelectionChange);
    document.addEventListener('touchend', handleTouchEnd, { passive: true });
    return () => {
      if (timer !== null) window.clearTimeout(timer);
      document.removeEventListener('selectionchange', handleSelectionChange);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  if (selectionInfo) {
    const preview =
      selectionInfo.text.length > 42
        ? `${selectionInfo.text.slice(0, 42)}…`
        : selectionInfo.text;
    return (
      <div
        className={`fixed inset-x-0 z-[60] flex justify-center px-3 pointer-events-none ${
          hasOpenLookup
            ? 'bottom-3'
            : 'bottom-[max(1rem,env(safe-area-inset-bottom))]'
        }`}
      >
        <div className="pointer-events-auto flex max-w-full items-center gap-1.5 rounded-2xl border border-indigo-400/60 bg-indigo-600 p-1.5 pl-3 text-white shadow-2xl ring-2 ring-indigo-300/40">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              const info = getReaderSelectionFromWindow(true) || selectionInfo;
              setSelectionInfo(null);
              try {
                window.getSelection()?.removeAllRanges();
              } catch {
                // Ignore
              }
              onTranslateSelection(info);
            }}
            className="flex min-w-0 items-center gap-2 text-left"
          >
            <Languages className="h-4 w-4 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-extrabold leading-tight">
                Dịch đoạn đang chọn ({selectionInfo.wordCount} từ)
              </p>
              <p className="truncate text-[11px] text-indigo-100">“{preview}”</p>
            </div>
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              setSelectionInfo(null);
              try {
                window.getSelection()?.removeAllRanges();
              } catch {
                // Ignore
              }
            }}
            aria-label="Bỏ chọn"
            className="rounded-xl p-1.5 text-indigo-100 hover:bg-indigo-700 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    );
  }

  if (phraseAnchorWord && !hasOpenLookup) {
    return (
      <div className="fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex justify-center px-3 pointer-events-none">
        <div className="pointer-events-auto flex max-w-md items-center gap-2 rounded-2xl border border-violet-300 bg-violet-600 px-3.5 py-2 text-white shadow-xl">
          <TextSelect className="h-4 w-4 shrink-0" />
          <p className="text-xs font-bold leading-snug">
            Đang bắt đầu từ <span className="underline">“{phraseAnchorWord}”</span> → chạm vào từ cuối cụm/câu để dịch ngay!
          </p>
          {onCancelAnchor && (
            <button
              type="button"
              onClick={onCancelAnchor}
              className="shrink-0 rounded-lg bg-violet-700 px-2 py-1 text-[11px] font-extrabold hover:bg-violet-800"
            >
              Hủy
            </button>
          )}
        </div>
      </div>
    );
  }

  return null;
}
