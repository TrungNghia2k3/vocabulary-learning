import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  ChevronDown,
  Cloud,
  CloudOff,
  Copy,
  Flame,
  Globe,
  Loader2,
  Moon,
  RefreshCw,
  Snowflake,
  Square,
  Sun,
  Volume2,
} from 'lucide-react';
import { ChristmasLightsGarland } from './ChristmasThemeOverlay';
import type { Accent, AppMode } from '../types';
import { UI_LANG_OPTIONS, useI18n } from '../utils/i18n';
import { APPS_SCRIPT_WEBHOOK_CODE } from '../utils/appsScriptTemplate';
import { loadSharedWebhookConfig, saveSharedWebhookConfig } from '../utils/bookStorage';
import {
  getCloudSyncStatus,
  pullCloudProgress,
  pushCloudProgressNow,
  subscribeCloudSyncStatus,
  type CloudSyncStatusSnapshot,
} from '../utils/cloudProgressSync';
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
  christmasMode: boolean;
  onToggleChristmas: () => void;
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
  christmasMode,
  onToggleChristmas,
  selectedDeck,
  streak,
}: NavbarProps) {
  const { lang, setLang, isTranslating, t } = useI18n();
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [syncOpen, setSyncOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [syncStatus, setSyncStatus] = useState<CloudSyncStatusSnapshot>(() => getCloudSyncStatus());
  const [webhookInput, setWebhookInput] = useState(() => loadSharedWebhookConfig().url);
  const [secretInput, setSecretInput] = useState(() => loadSharedWebhookConfig().secret);
  const [copiedScript, setCopiedScript] = useState(false);
  const [voiceProfile, setLocalVoiceProfile] = useState<TtsVoiceProfileId>(() => getVoiceProfile());
  const [previewingId, setPreviewingId] = useState<TtsVoiceProfileId | null>(null);
  const voiceMenuRef = useRef<HTMLDivElement | null>(null);
  const syncMenuRef = useRef<HTMLDivElement | null>(null);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return subscribeVoiceProfile(() => {
      setLocalVoiceProfile(getVoiceProfile());
    });
  }, []);

  useEffect(() => {
    return subscribeCloudSyncStatus(setSyncStatus);
  }, []);

  useEffect(() => {
    if (!voiceOpen && !syncOpen && !langOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (voiceOpen && voiceMenuRef.current && !voiceMenuRef.current.contains(e.target as Node)) {
        setVoiceOpen(false);
      }
      if (syncOpen && syncMenuRef.current && !syncMenuRef.current.contains(e.target as Node)) {
        setSyncOpen(false);
      }
      if (langOpen && langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setVoiceOpen(false);
        setSyncOpen(false);
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [voiceOpen, syncOpen, langOpen]);

  const handleSyncNow = async () => {
    await pullCloudProgress({ pushIfLocalHasData: false });
    await pushCloudProgressNow();
  };

  const handleSaveWebhookAndSync = async () => {
    saveSharedWebhookConfig(webhookInput, secretInput);
    await handleSyncNow();
  };

  const handleCopyAppsScript = async () => {
    try {
      await navigator.clipboard.writeText(APPS_SCRIPT_WEBHOOK_CODE);
      setCopiedScript(true);
      window.setTimeout(() => setCopiedScript(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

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
    return accent === 'en-US' ? `🇺🇸 ${t('nav.deviceVoice')}` : `🇬🇧 ${t('nav.deviceVoice')}`;
  })();

  const activeLangMeta = UI_LANG_OPTIONS.find((o) => o.id === lang) || UI_LANG_OPTIONS[0];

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
    <header
      className={`sticky top-0 z-30 border-b backdrop-blur-md transition-colors ${
        christmasMode
          ? 'border-red-200/80 bg-white/88 shadow-xs shadow-red-500/5 dark:border-emerald-900/70 dark:bg-[#071516]/88 dark:shadow-emerald-950/30'
          : 'border-slate-200/80 bg-white/85 dark:border-slate-800 dark:bg-slate-900/85'
      }`}
    >
      {christmasMode && <ChristmasLightsGarland />}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:gap-3 sm:px-6">
        <button
          onClick={() => onNavigate('dashboard')}
          className="flex min-w-0 items-center gap-2.5 text-left transition hover:opacity-85"
        >
          <div
            className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm ${
              christmasMode
                ? 'bg-gradient-to-br from-red-600 via-rose-600 to-emerald-700 shadow-red-500/30 ring-1 ring-amber-300/60'
                : 'bg-gradient-to-br from-indigo-600 to-violet-600 shadow-indigo-500/30'
            }`}
          >
            {christmasMode ? (
              <span className="text-xl leading-none" role="img" aria-label="Christmas Tree">
                🎄
              </span>
            ) : (
              <BookOpen className="h-5 w-5" />
            )}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                VocabStudio
              </span>
              {christmasMode ? (
                <span className="hidden items-center gap-1 rounded-full bg-gradient-to-r from-red-100 via-amber-100 to-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-red-700 ring-1 ring-red-200/80 sm:inline-flex dark:from-red-950/80 dark:via-amber-950/70 dark:to-emerald-950/80 dark:text-amber-300 dark:ring-amber-500/30">
                  ❄️ Merry Christmas
                </span>
              ) : (
                <span className="hidden rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 sm:inline-block dark:bg-emerald-950 dark:text-emerald-300">
                  Google Sheets Live
                </span>
              )}
            </div>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400" data-no-i18n="true">
              {t('nav.activeDeck')}{' '}
              <span
                className={`font-medium ${
                  christmasMode
                    ? 'text-red-700 dark:text-amber-300'
                    : 'text-indigo-600 dark:text-indigo-400'
                }`}
              >
                {selectedDeck === 'ALL' ? t('nav.allDecks') : selectedDeck}
              </span>
            </p>
          </div>
        </button>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {mode !== 'dashboard' && (
            <button
              onClick={() => onNavigate('dashboard')}
              data-no-i18n="true"
              className="hidden rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 sm:inline-flex dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {t('nav.overview')}
            </button>
          )}

          <div
            data-no-i18n="true"
            className="hidden items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 md:flex dark:bg-amber-950/60 dark:text-amber-300"
            title={t('nav.streakTitle')}
          >
            <Flame className="h-3.5 w-3.5 text-amber-500" />
            <span>{t('nav.streakDays', { n: streak })}</span>
          </div>

          {/* 3-Language UI Switcher (Tiếng Việt / English / 简体中文) */}
          <div className="relative" ref={langMenuRef} data-no-i18n="true">
            <button
              type="button"
              onClick={() => {
                setLangOpen((o) => !o);
                setVoiceOpen(false);
                setSyncOpen(false);
              }}
              aria-label={t('nav.language')}
              aria-expanded={langOpen}
              title={t('nav.languageHint')}
              className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2 text-xs font-bold transition ${
                lang !== 'vi'
                  ? 'border-indigo-300 bg-indigo-50/90 text-indigo-700 hover:bg-indigo-100 dark:border-indigo-700/80 dark:bg-indigo-950/70 dark:text-indigo-200 dark:hover:bg-indigo-900/70'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {isTranslating ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-indigo-500 dark:text-indigo-400" />
              ) : (
                <Globe className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              )}
              <span>{activeLangMeta.flag}</span>
              <span className="hidden xs:inline sm:inline">{activeLangMeta.shortLabel}</span>
              <ChevronDown
                className={`h-3 w-3 opacity-70 transition-transform ${langOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {langOpen && (
              <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                <div className="border-b border-slate-100 px-2.5 py-2 dark:border-slate-800">
                  <p className="text-[11px] font-extrabold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                    {t('nav.language')}
                  </p>
                  {isTranslating && (
                    <p className="mt-0.5 flex items-center gap-1 text-[10px] font-semibold text-indigo-600 dark:text-indigo-400">
                      <Loader2 className="h-3 w-3 animate-spin" />
                      <span>{t('nav.translating')}</span>
                    </p>
                  )}
                </div>
                <div className="mt-1 space-y-1">
                  {UI_LANG_OPTIONS.map((opt) => {
                    const active = opt.id === lang;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setLang(opt.id);
                          setLangOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-bold transition ${
                          active
                            ? 'bg-indigo-600 text-white shadow-2xs'
                            : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-base leading-none">{opt.flag}</span>
                          <span>{opt.nativeName}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <span
                            className={`rounded px-1.5 py-0.5 text-[10px] font-extrabold ${
                              active
                                ? 'bg-white/20 text-white'
                                : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                            }`}
                          >
                            {opt.shortLabel}
                          </span>
                          {active && <Check className="h-3.5 w-3.5" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Cross-Device Cloud Progress Sync Popover */}
          <div className="relative" ref={syncMenuRef}>
            <button
              type="button"
              onClick={() => {
                setSyncOpen((o) => !o);
                setVoiceOpen(false);
                setLangOpen(false);
              }}
              aria-label="Đồng bộ tiến độ học đa thiết bị"
              aria-expanded={syncOpen}
              title="Đồng bộ Lộ trình SRS, Từ đã thuộc & XP giữa mọi thiết bị qua Google Sheets"
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1.5 text-xs font-semibold transition sm:px-2.5 ${
                syncStatus.state === 'synced'
                  ? 'border-emerald-200 bg-emerald-50/90 text-emerald-700 hover:bg-emerald-100/80 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-950'
                  : syncStatus.state === 'syncing'
                    ? 'border-indigo-200 bg-indigo-50/90 text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-300'
                    : syncStatus.state === 'needs-script-update' || syncStatus.state === 'error'
                      ? 'border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300 dark:hover:bg-amber-950'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {syncStatus.state === 'syncing' ? (
                <RefreshCw className="h-3.5 w-3.5 shrink-0 animate-spin" />
              ) : syncStatus.state === 'needs-script-update' || syncStatus.state === 'error' ? (
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              ) : syncStatus.state === 'local-only' ? (
                <CloudOff className="h-3.5 w-3.5 shrink-0" />
              ) : (
                <Cloud className="h-3.5 w-3.5 shrink-0" />
              )}
              <span className="hidden whitespace-nowrap lg:inline">
                {syncStatus.state === 'syncing'
                  ? 'Đang đồng bộ...'
                  : syncStatus.state === 'synced'
                    ? 'Đã đồng bộ'
                    : syncStatus.state === 'needs-script-update'
                      ? 'Cập nhật Script'
                      : syncStatus.state === 'error'
                        ? 'Lỗi đồng bộ'
                        : 'Chỉ lưu máy'}
              </span>
            </button>

            {syncOpen && (
              <div className="absolute right-0 mt-2 w-[min(23rem,calc(100vw-1.5rem))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900">
                <div className="border-b border-slate-100 bg-slate-50/80 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/60">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900 dark:text-white">
                      <Cloud className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      Đồng bộ tiến độ đa thiết bị
                    </span>
                    <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                      Tab Study Progress
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                    Tự động đồng bộ <strong>Lộ trình SRS tự động</strong>, <strong>Từ đã thuộc</strong>,{' '}
                    <strong>Lượng từ</strong>, <strong>XP/Level</strong> &amp; <strong>Chuỗi ngày</strong>{' '}
                    giữa máy tính và điện thoại.
                  </p>
                </div>

                <div className="space-y-3 p-3.5 text-xs">
                  <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-800/70">
                    <div>
                      <p className="font-bold text-slate-800 dark:text-slate-100">
                        {syncStatus.state === 'synced'
                          ? '✅ Đã đồng bộ lên Google Sheets'
                          : syncStatus.state === 'syncing'
                            ? '⏳ Đang đồng bộ 2 chiều...'
                            : syncStatus.state === 'needs-script-update'
                              ? '⚠️ Cần cập nhật bản Apps Script mới'
                              : syncStatus.state === 'error'
                                ? '❌ Gặp lỗi khi đồng bộ'
                                : '💾 Chưa cấu hình URL Webhook ghi dữ liệu'}
                      </p>
                      {syncStatus.lastSyncedAt && (
                        <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                          Lần gần nhất:{' '}
                          {new Date(syncStatus.lastSyncedAt).toLocaleTimeString('vi-VN')}
                        </p>
                      )}
                      {syncStatus.errorMessage && (
                        <p className="mt-1 text-[11px] text-amber-700 dark:text-amber-300">
                          {syncStatus.errorMessage}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      disabled={syncStatus.state === 'syncing'}
                      onClick={() => void handleSyncNow()}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-indigo-700 disabled:opacity-50"
                    >
                      <RefreshCw
                        className={`h-3.5 w-3.5 ${syncStatus.state === 'syncing' ? 'animate-spin' : ''}`}
                      />
                      Đồng bộ
                    </button>
                  </div>

                  {!syncStatus.serverConfigured && (
                    <div className="space-y-2 border-t border-slate-100 pt-2.5 dark:border-slate-800">
                      <p className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
                        URL Apps Script Web App (/exec):
                      </p>
                      <input
                        type="url"
                        value={webhookInput}
                        onChange={(e) => setWebhookInput(e.target.value)}
                        placeholder="https://script.google.com/macros/s/.../exec"
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs outline-none focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-indigo-400 dark:focus:bg-slate-900"
                      />
                      <input
                        type="password"
                        value={secretInput}
                        onChange={(e) => setSecretInput(e.target.value)}
                        placeholder="Secret token (nếu có đặt)"
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs outline-none focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-indigo-400 dark:focus:bg-slate-900"
                      />
                      <button
                        type="button"
                        onClick={() => void handleSaveWebhookAndSync()}
                        className="w-full rounded-lg bg-emerald-600 py-1.5 text-xs font-bold text-white transition hover:bg-emerald-700"
                      >
                        Lưu URL &amp; Đồng bộ ngay
                      </button>
                    </div>
                  )}

                  <div className="border-t border-slate-100 pt-2.5 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => void handleCopyAppsScript()}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11px] font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      {copiedScript ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                          Đã copy Apps Script mới nhất!
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy code Apps Script mới (hỗ trợ Study Progress)
                        </>
                      )}
                    </button>
                    <p className="mt-1.5 text-[10.5px] leading-relaxed text-slate-500 dark:text-slate-400">
                      Nếu bạn đã triển khai Apps Script trước đây: dán code mới vào Google Sheets →{' '}
                      <strong>Extensions → Apps Script</strong> → <strong>Deploy → Manage deployments → Edit → New version → Deploy</strong> (URL giữ nguyên, mọi máy tự chạy!).
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Synchronized Cross-Device Cloud Voice Picker */}
          <div className="relative" ref={voiceMenuRef}>
            <button
              type="button"
              onClick={() => {
                setVoiceOpen((o) => !o);
                setSyncOpen(false);
                setLangOpen(false);
              }}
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
            type="button"
            onClick={onToggleChristmas}
            aria-label={christmasMode ? t('nav.christmasOff') : t('nav.christmasOn')}
            aria-pressed={christmasMode}
            title={christmasMode ? t('nav.christmasOff') : t('nav.christmasOn')}
            className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2 text-xs font-bold transition ${
              christmasMode
                ? 'border-red-300 bg-gradient-to-r from-red-50 to-emerald-50 text-red-700 hover:from-red-100 hover:to-emerald-100 dark:border-red-800/80 dark:from-red-950/70 dark:to-emerald-950/70 dark:text-amber-300 dark:hover:from-red-900/70 dark:hover:to-emerald-900/70'
                : 'border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800'
            }`}
          >
            {christmasMode ? (
              <span className="text-sm leading-none">🎄</span>
            ) : (
              <Snowflake className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">Noel</span>
          </button>

          <button
            onClick={onToggleDark}
            aria-label={darkMode ? t('nav.darkModeOff') : t('nav.darkModeOn')}
            title={darkMode ? t('nav.darkModeOff') : t('nav.darkModeOn')}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
