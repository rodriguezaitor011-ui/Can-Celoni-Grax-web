import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";
import { messages, type Lang, type Messages, type PageMeta } from "./i18n/messages";
import { LanguageGate } from "./components/LanguageGate";

const STORAGE_KEY = "canceloni-grax-lang";

type I18nValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  messages: Messages;
};

const I18nContext = createContext<I18nValue | null>(null);

function isLang(value: string | null | undefined): value is Lang {
  return value === "ca" || value === "es" || value === "en";
}

function readInitialLang(): Lang {
  if (typeof window === "undefined") return "ca";
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  if (isLang(urlLang)) return urlLang;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isLang(stored)) return stored;
  } catch {
    // localStorage no disponible
  }
  return "ca";
}

/**
 * Determina si l'usuari ja ha triat idioma (per URL o per localStorage).
 * Si no, es mostra la pantalla de selecció d'idioma.
 */
function readHasChosen(): boolean {
  if (typeof window === "undefined") return true;
  try {
    if (isLang(new URLSearchParams(window.location.search).get("lang"))) return true;
    return window.localStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    return true;
  }
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang);
  const [chosen, setChosen] = useState<boolean>(readHasChosen);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
    try {
      const url = new URL(window.location.href);
      if (next === "ca") url.searchParams.delete("lang");
      else url.searchParams.set("lang", next);
      window.history.replaceState(null, "", url.toString());
    } catch {
      // ignore
    }
  }, []);

  const choose = useCallback(
    (next: Lang) => {
      setLang(next);
      setChosen(true);
    },
    [setLang],
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<I18nValue>(
    () => ({ lang, setLang, messages: messages[lang] }),
    [lang, setLang],
  );

  return (
    <I18nContext.Provider value={value}>
      {chosen ? children : <LanguageGate onChoose={choose} />}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within an I18nProvider");
  return ctx;
}

/**
 * Actualiza el <title> y las etiquetas meta (description, og:*, twitter:*)
 * en función del idioma activo. Cada página llama a este hook con su propio
 * conjunto de metadatos localizados.
 */
export function usePageMeta(meta: PageMeta) {
  const { lang } = useI18n();

  useEffect(() => {
    document.title = meta.title;
    upsertMeta("name", "description", meta.description);
    upsertMeta("property", "og:title", meta.ogTitle);
    upsertMeta("property", "og:description", meta.ogDescription);
    upsertMeta("property", "og:locale", meta.ogLocale);
    upsertMeta("name", "twitter:title", meta.ogTitle);
    upsertMeta("name", "twitter:description", meta.ogDescription);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, meta.title, meta.description, meta.ogTitle, meta.ogDescription, meta.ogLocale]);
}

/**
 * Sustituye los marcadores `{clave}` de una cadena por los valores indicados.
 */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in vars ? String(vars[key]) : `{${key}}`,
  );
}

export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, setLang, messages } = useI18n();

  const options: { lang: Lang; label: string }[] = [
    { lang: "ca", label: "CAT" },
    { lang: "es", label: "ES" },
    { lang: "en", label: "EN" },
  ];

  return (
    <div
      className={`lang-switcher${className ? ` ${className}` : ""}`}
      role="group"
      aria-label={messages.components.langSwitcherAria}
    >
      {options.map((option, index) => (
        <span className="lang-switcher__option" key={option.lang}>
          {index > 0 && (
            <span className="lang-switcher__sep" aria-hidden="true">
              /
            </span>
          )}
          <button
            type="button"
            className={lang === option.lang ? "is-active" : undefined}
            aria-pressed={lang === option.lang}
            onClick={() => setLang(option.lang)}
          >
            {option.label}
          </button>
        </span>
      ))}
    </div>
  );
}
