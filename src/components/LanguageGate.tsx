import type { Lang } from "../i18n/messages";

const options: { lang: Lang; label: string }[] = [
  { lang: "ca", label: "CATALÀ" },
  { lang: "es", label: "ESPAÑOL" },
  { lang: "en", label: "ENGLISH" },
];

export function LanguageGate({ onChoose }: { onChoose: (lang: Lang) => void }) {
  return (
    <div className="lang-gate" role="dialog" aria-modal="true" aria-label="Language selection">
      <div className="lang-gate__inner">
        <p className="lang-gate__brand">
          canceloni<span>.grax</span>
        </p>

        <p className="lang-gate__prompt">
          <span>Tria la teva llengua</span>
          <span>Elige tu idioma</span>
          <span>Choose your language</span>
        </p>

        <div className="lang-gate__options">
          {options.map((option) => (
            <button key={option.lang} type="button" onClick={() => onChoose(option.lang)}>
              <span className="lang-gate__label">{option.label}</span>
              <span className="lang-gate__arrow" aria-hidden="true">
                →
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
