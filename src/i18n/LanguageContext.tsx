import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { dictionaries, type Dictionary, type Lang } from "./index";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dictionary;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "ksag-lang";

function isLang(value: string | null): value is Lang {
  return !!value && value in dictionaries;
}

function readQueryLang(): Lang | null {
  const value = new URLSearchParams(window.location.search).get("lang");
  return isLang(value) ? value : null;
}

function detectLang(): Lang {
  const fromQuery = readQueryLang();
  if (fromQuery) return fromQuery;
  const saved = localStorage.getItem(STORAGE_KEY);
  if (isLang(saved)) return saved;
  return "de";
}

function writeLangQuery(lang: Lang) {
  const url = new URL(window.location.href);
  if (lang === "de") url.searchParams.delete("lang");
  else url.searchParams.set("lang", lang);
  window.history.replaceState(window.history.state, "", url);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => detectLang());

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    localStorage.setItem(STORAGE_KEY, next);
    writeLangQuery(next);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onPopState = () => {
      const fromQuery = readQueryLang();
      if (fromQuery && fromQuery !== lang) {
        setLangState(fromQuery);
        localStorage.setItem(STORAGE_KEY, fromQuery);
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [lang]);

  const value = useMemo(
    () => ({ lang, setLang, t: dictionaries[lang] }),
    [lang, setLang],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
