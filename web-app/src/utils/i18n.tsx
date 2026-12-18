import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  translateCoreKey,
  UI_LANG_OPTIONS,
  type UiLang,
} from './i18nCatalog';
import {
  createAppDomTranslator,
  type DomTranslatorController,
} from './domTranslator';

const UI_LANG_STORAGE_KEY = 'vocabStudio:uiLang:v1';

export type { UiLang };
export { UI_LANG_OPTIONS };

function loadUiLang(): UiLang {
  try {
    const saved = localStorage.getItem(UI_LANG_STORAGE_KEY);
    if (saved === 'vi' || saved === 'en' || saved === 'zh') return saved;
  } catch {
    // ignore storage errors
  }
  return 'vi';
}

interface I18nContextValue {
  lang: UiLang;
  setLang: (next: UiLang) => void;
  isTranslating: boolean;
  t: (key: string, vars?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'vi',
  setLang: () => {},
  isTranslating: false,
  t: (key, vars) => translateCoreKey(key, 'vi', vars),
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<UiLang>(() => loadUiLang());
  const [isTranslating, setIsTranslating] = useState(false);
  const controllerRef = useRef<DomTranslatorController | null>(null);

  const setLang = useCallback((next: UiLang) => {
    setLangState(next);
    try {
      localStorage.setItem(UI_LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  // Mount DOM translator once on #root
  useEffect(() => {
    const rootEl = document.getElementById('root') || document.body;
    const controller = createAppDomTranslator(rootEl, (busy) => {
      setIsTranslating(busy);
    });
    controllerRef.current = controller;
    return () => {
      controller.destroy();
      controllerRef.current = null;
    };
  }, []);

  // Apply language whenever lang changes
  useEffect(() => {
    const meta = UI_LANG_OPTIONS.find((o) => o.id === lang) || UI_LANG_OPTIONS[0];
    document.documentElement.lang = meta.htmlLang;
    controllerRef.current?.setLanguage(lang);
  }, [lang]);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => translateCoreKey(key, lang, vars),
    [lang]
  );

  const value = useMemo<I18nContextValue>(
    () => ({ lang, setLang, isTranslating, t }),
    [lang, setLang, isTranslating, t]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}
