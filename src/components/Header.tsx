import { useEffect, useState } from "react";
import { useI18n, LanguageSwitcher } from "../i18n";
import { Icon } from "./Icons";

type HeaderProps = {
  activeSection: string;
};

export function Header({ activeSection }: HeaderProps) {
  const { messages } = useI18n();
  const { navItems, components } = messages;
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="header-inner container">
        <a className="brand" href="#inici" aria-label={components.headerBrandAria}>
          <svg className="brand-symbol" viewBox="0 0 38 38" aria-hidden="true">
            <circle cx="19" cy="19" r="15.5" fill="none" stroke="currentColor" strokeDasharray="2 3" />
            <path d="M14 25V13h10v12Z" fill="currentColor" />
            <path d="M14 17h10M17 13V9h4v4" fill="none" stroke="#050505" strokeWidth="1.5" />
            <circle cx="31" cy="8" r="2" fill="#b8b8b8" />
          </svg>
          <span>canceloni<span>.grax</span></span>
        </a>

        <span className="brand-separator" aria-hidden="true" />

        <a className="header-school" href="https://agora.xtec.cat/iepallerola/" target="_blank" rel="noopener noreferrer" aria-label={components.headerSchoolAria}>
          <img src="/images/logo-ie-pallerola.png" alt={components.headerSchoolAria} width="72" height="72" loading="lazy" />
        </a>

        <nav className="desktop-nav" aria-label={components.headerNavAria}>
          <ul>
            {navItems.filter(({ id }) => id !== "inici" && id !== "contacte").map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={activeSection === item.id ? "active" : undefined}
                  aria-current={activeSection === item.id ? "location" : undefined}
                >
                  {item.id === "cansat" ? "CanSat" : item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="header-contact" href="#contacte">
          {components.headerContact}
          <Icon name="arrow" size={17} />
        </a>

        <LanguageSwitcher className="header-lang" />

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? components.headerMenuClose : components.headerMenuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? "close" : "menu"} size={25} />
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-nav${menuOpen ? " is-open" : ""}`}
        aria-label={components.headerMobileNavAria}
        hidden={!menuOpen}
      >
        <ul className="container">
          {navItems.map((item, index) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                aria-current={activeSection === item.id ? "location" : undefined}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item.label}
                <Icon name="arrow" size={19} />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
