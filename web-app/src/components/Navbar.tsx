import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  Cloud,
  Flame,
  Moon,
  Square,
  Sun,
  Volume2,
} from 'lucide-react';
import type { Accent, AppMode } from '../types';
import {
  getVoiceProfile,
  setVoiceProfile,
  speakText,
  stopSpeaking,
  subscribeVoiceProfile,
  TTS_VOICE_PROFILES,
  type TtsVoiceProfileId,
} from '../utils/speech';

interface NavbarProps {
  mode: AppMode;
  onNavigate: (mode: AppMode) => void;
  accent: Accent;
  onAccentChange: (accent: Accent) => void;
  darkMode: boolean;
  onToggleDark: () => void;
  selectedDeck: string;
  streak: number;
}

export function Navbar({
  mode,
  onNavigate,
  accent,
  onAccentChange,
  darkMode,
  onToggleDark,
  selectedDeck,
  streak,
}: NavbarProps) {
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [voiceProfile, setLocalVoiceProfile] = useState<TtsVoiceProfileId>(() => getVoiceProfile());
  const [previewingId, setPreviewingId] = useState<TtsVoiceProfileId | null>(null);
  const voiceMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return subscribeVoiceProfile(() => {
      setLocalVoiceProfile(getVoiceProfile());
    });
  }, []);

  useEffect(() => {
    if (!voiceOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (voiceMenuRef.current && !voiceMenuRef.current.contains(e.target as Node)) {
        setVoiceOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVoiceOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [voiceOpen]);

  const activeProfile =
    TTS_VOICE_PROFILES.find((p) => p.id === voiceProfile) || TTS_VOICE_PROFILES[0];

  const compactVoiceLabel = (() => {
    if (voiceProfile === 'cloud:auto') {
      return accent === 'en-US' ? '🇺🇸 Cloud US' : '🇬🇧 Cloud UK';
    }
    if (voiceProfile === 'cloud:en-GB') return '🇬🇧 Cloud UK';
    if (voiceProfile === 'cloud:en-US') return '🇺🇸 Cloud US';
    if (voiceProfile === 'cloud:en-AU') return '🇦🇺 Cloud AU';
    if (voiceProfile === 'cloud:en-CA') return '🇨🇦 Cloud CA';
    return accent === 'en-US' ? '🇺🇸 Thiết bị' : '🇬🇧 Thiết bị';
  })();

  const handleSelectProfile = (id: TtsVoiceProfileId) => {
    setVoiceProfile(id);
    if (id === 'cloud:en-GB') onAccentChange('en-GB');
    else if (id === 'cloud:en-US') onAccentChange('en-US');
  };

  const handlePreview = (id: TtsVoiceProfileId, sampleText: string) => {
    if (previewingId === id) {
      stopSpeaking();
      setPreviewingId(null);
      return;
    }
    setPreviewingId(id);
    speakText(sampleText, accent, 1.0, {
      voiceOverride: id,
      onEnd: () => setPreviewingId((cur) => (cur === id ? null : cur)),
      onError: () => setPreviewingId((cur) => (cur === id ? null : cur)),
    });
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:gap-3 sm:px-6">
        <button
          onClick={() => onNavigate('dashboard')}
          className="flex min-w-0 items-center gap-2.5 text-left transition hover:opacity-85"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm shadow-indigo-500/30">
            <BookOpen className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                VocabStudio
              </span>
              <span className="hidden rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 sm:inline-block dark:bg-emerald-950 dark:text-emerald-300">
                Google Sheets Live
              </span>
            </div>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
              Bộ từ đang chọn:{' '}
              <span className="font-medium text-indigo-600 dark:text-indigo-400">
                {selectedDeck === 'ALL' ? 'Tất cả bộ từ' : selectedDeck}
              </span>
            </p>
          </div>
        </button>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {mode !== 'dashboard' && (
            <button
              onClick={() => onNavigate('dashboard')}
              className="hidden rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 sm:inline-flex dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Tổng quan
            </button>
          )}

          <div
            className="hidden items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 md:flex dark:bg-amber-950/60 dark:text-amber-300"
            title="Chuỗi ngày học liên tiếp"
          >
            <Flame className="h-3.5 w-3.5 text-amber-500" />
            <span>{streak} ngày</span>
          </div>

          {/* Synchronized Cross-Device Cloud Voice Picker */}
          <div className="relative" ref={voiceMenuRef}>
            <button
              type="button"
              onClick={() => setVoiceOpen((o) => !o)}
              aria-label="Chọn giọng đọc đồng bộ"
              aria-expanded={voiceOpen}
              title="Giọng đọc Cloud đồng bộ 100% giữa PC & iPhone"
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                activeProfile.isCloud
                  ? 'border-indigo-200 bg-indigo-50/80 text-indigo-800 hover:bg-indigo-100/80 dark:border-indigo-800/80 dark:bg-indigo-950/50 dark:text-indigo-200 dark:hover:bg-indigo-950'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {activeProfile.isCloud ? (
                <Cloud className="h-3.5 w-3.5 shrink-0 text-indigo-600 dark:text-indigo-400" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 shrink-0 text-slate-500 dark:text-slate-400" />
              )}
              <span className="whitespace-nowrap">{compactVoiceLabel}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 opacity-70 transition-transform ${
                  voiceOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {voiceOpen && (
              <div className="absolute right-0 mt-2 w-[min(22rem,calc(100vw-1.5rem))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900">
                <div className="border-b border-slate-100 bg-slate-50/80 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/60">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 dark:text-white">
                      <Cloud className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                      Giọng đọc đồng bộ đa thiết bị
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      PC = iPhone
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                    Giọng Cloud phát cùng 1 file âm thanh chuẩn trên cả máy tính lẫn iPhone X, tự động
                    lùi về giọng máy nếu mất mạng.
                  </p>

                  {/* Quick UK / US Phonetic & Accent Switch */}
                  <div className="mt-2 grid grid-cols-2 gap-1.5 rounded-xl bg-slate-200/70 p-1 dark:bg-slate-900">
                    <button
                      type="button"
                      onClick={() => onAccentChange('en-GB')}
                      className={`rounded-lg py-1 text-xs font-bold transition ${
                        accent === 'en-GB'
                          ? 'bg-white text-indigo-700 shadow-2xs dark:bg-slate-800 dark:text-indigo-300'
                          : 'text-slate-600 hover:text-slate-900 dark:hover:text-white dark:text-slate-400'
                      }`}
                    >
                      🇬🇧 Phiên âm Anh (UK)
                    </button>
                    <button
                      type="button"
                      onClick={() => onAccentChange('en-US')}
                      className={`rounded-lg py-1 text-xs font-bold transition ${
                        accent === 'en-US'
                          ? 'bg-white text-indigo-700 shadow-2xs dark:bg-slate-800 dark:text-indigo-300'
                          : 'text-slate-600 hover:text-slate-900 dark:hover:text-white dark:text-slate-400'
                      }`}
                    >
                      🇺🇸 Phiên âm Mỹ (US)
                    </button>
                  </div>
                </div>

                <div className="max-h-80 space-y-1 overflow-y-auto p-2">
                  {TTS_VOICE_PROFILES.map((profile) => {
                    const selected = profile.id === voiceProfile;
                    const isPreviewing = previewingId === profile.id;
                    return (
                      <div
                        key={profile.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => handleSelectProfile(profile.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleSelectProfile(profile.id);
                          }
                        }}
                        className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border p-2.5 transition ${
                          selected
                            ? 'border-indigo-400 bg-indigo-50/70 dark:border-indigo-500 dark:bg-indigo-950/40'
                            : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/70'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`truncate text-xs font-bold ${
                                selected
                                  ? 'text-indigo-900 dark:text-indigo-200'
                                  : 'text-slate-800 dark:text-slate-100'
                              }`}
                            >
                              {profile.label}
                            </span>
                            <span
                              className={`shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-extrabold ${
                                profile.isCloud
                                  ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/70 dark:text-indigo-300'
                                  : 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                              }`}
                            >
                              {profile.badge}
                            </span>
                            {selected && (
                              <Check className="h-3.5 w-3.5 shrink-0 text-indigo-600 dark:text-indigo-400" />
                            )}
                          </div>
                          <p className="mt-0.5 line-clamp-2 text-[10.5px] leading-snug text-slate-500 dark:text-slate-400">
                            {profile.description}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handlePreview(profile.id, profile.sampleText);
                          }}
                          className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-bold transition ${
                            isPreviewing
                              ? 'bg-indigo-600 text-white shadow-2xs'
                              : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-700 dark:hover:text-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                          }`}
                          title="Nghe thử giọng này"
                        >
                          {isPreviewing ? (
                            <>
                              <Square className="h-3 w-3 fill-current" />
                              <span>Dừng</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="h-3 w-3" />
                              <span>Thử</span>
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={onToggleDark}
            aria-label="Đổi giao diện sáng/tối"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
