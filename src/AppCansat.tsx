import { Fragment, useEffect, useState } from "react";
import { CanSatVisual } from "./components/CanSatVisual";
import { Icon } from "./components/Icons";
import { JourneyDiagram } from "./components/JourneyDiagram";
import { SectionHeading } from "./components/SectionHeading";
import { fmt, LanguageSwitcher, useI18n, usePageMeta } from "./i18n";

function Lines({ text }: { text: string }) {
  const parts = text.split("\n");
  return (
    <>
      {parts.map((part, index) => (
        <Fragment key={index}>
          {index > 0 && <br />}
          {part}
        </Fragment>
      ))}
    </>
  );
}

function useRevealAnimations() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function useActiveStage() {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const steps = Array.from(document.querySelectorAll<HTMLElement>("[data-journey-stage]"));
    if (!steps.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          const stage = Number((visible[0].target as HTMLElement).dataset.journeyStage);
          if (!Number.isNaN(stage)) setActiveStage(stage);
        }
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: [0, 0.2, 0.5] },
    );

    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  return [activeStage, setActiveStage] as const;
}

function AppCansat() {
  const { messages } = useI18n();
  usePageMeta(messages.metaCansat);

  const { missionVariables, researchSources, cansat } = messages;
  const journeyStages = cansat.journeyStages;
  const [activeStage] = useActiveStage();
  useRevealAnimations();

  return (
    <>
      <a className="skip-link" href="#contingut">{cansat.skipLink}</a>

      <header className="site-header edu-header">
        <div className="header-inner container">
          <a className="brand" href="/" aria-label={cansat.headerBrandAria}>
            <svg className="brand-symbol" viewBox="0 0 38 38" aria-hidden="true">
              <circle cx="19" cy="19" r="15.5" fill="none" stroke="currentColor" strokeDasharray="2 3" />
              <path d="M14 25V13h10v12Z" fill="currentColor" />
              <path d="M14 17h10M17 13V9h4v4" fill="none" stroke="#050505" strokeWidth="1.5" />
              <circle cx="31" cy="8" r="2" fill="#b8b8b8" />
            </svg>
            <span>canceloni<span>.grax</span></span>
          </a>

          <span className="brand-separator" aria-hidden="true" />
          <span className="edu-header__label">{cansat.headerLabel}</span>

          <nav className="desktop-nav edu-nav" aria-label={cansat.headerNavAria}>
            <ul>
              <li><a href="#definicio">{cansat.headerNavDefinicio}</a></li>
              <li><a href="#recorregut">{cansat.headerNavRecorregut}</a></li>
              <li><a href="#nota">{cansat.headerNavNota}</a></li>
            </ul>
          </nav>

          <a className="edu-back" href="/">
            {cansat.headerBack}
            <Icon name="arrow" size={17} />
          </a>

          <LanguageSwitcher className="header-lang" />
        </div>
      </header>

      <main id="contingut">
        <section className="edu-hero" aria-labelledby="edu-hero-title">
          <div className="hero-grid-pattern" aria-hidden="true" />
          <div className="edu-hero__orbit" aria-hidden="true" />
          <div className="container edu-hero__layout">
            <div className="edu-hero__copy" data-reveal>
              <p className="hero-eyebrow">
                <span className="status-dot" aria-hidden="true" />
                {cansat.heroEyebrow}
              </p>
              <h1 id="edu-hero-title">
                {cansat.heroTitleLine1}
                <br />
                <span>{cansat.heroTitleLine2}</span>
              </h1>
              <p className="hero-lead">
                {cansat.heroLeadLine1}
                <br />
                <strong>{cansat.heroLeadLine2}</strong>
              </p>
              <p className="hero-description">
                {cansat.heroDescription}
              </p>
              <div className="hero-actions">
                <a className="button button--primary" href="#recorregut">
                  {cansat.heroStart}
                  <Icon name="arrowDown" size={19} />
                </a>
                <a className="button button--ghost" href="/">
                  {cansat.heroBack}
                </a>
              </div>
              <ul className="edu-hero__meta" aria-label={cansat.heroMetaAria}>
                <li>{cansat.heroMeta1}</li>
                <li>{cansat.heroMeta2}</li>
                <li>{cansat.heroMeta3}</li>
              </ul>
            </div>
            <div className="edu-hero__art" data-reveal>
              <CanSatVisual />
            </div>
          </div>
        </section>

        <section className="section section--paper" id="definicio" aria-labelledby="definicio-title">
          <div className="container">
            <SectionHeading
              id="definicio-title"
              number="01"
              eyebrow={cansat.definicioEyebrow}
              title={<Lines text={cansat.definicioTitle} />}
              description={cansat.definicioDescription}
            />

            <div className="edu-definition">
              <article className="definition-card" data-reveal>
                <div className="definition-card__top">
                  <span className="tag">{cansat.definitionTag}</span>
                  <span className="mono">{cansat.definitionMono}</span>
                </div>
                <p className="definition-card__statement">
                  {cansat.definitionStatement}
                </p>
                <p>
                  {cansat.definitionParagraph1}
                </p>
                <p>
                  {cansat.definitionParagraph2}
                </p>
                <dl className="definition-list">
                  <div><dt>{cansat.definitionMidaDt}</dt><dd>{cansat.definitionMidaDd}</dd></div>
                  <div><dt>{cansat.definitionEntornDt}</dt><dd>{cansat.definitionEntornDd}</dd></div>
                  <div><dt>{cansat.definitionFinalitatDt}</dt><dd>{cansat.definitionFinalitatDd}</dd></div>
                  <div><dt>{cansat.definitionReferenciaDt}</dt><dd>{cansat.definitionReferenciaDd}</dd></div>
                </dl>
              </article>

              <aside className="edu-project-card" data-reveal>
                <span className="tag tag--dark">{cansat.projectCardTag}</span>
                <h3>{cansat.projectCardTitle}</h3>
                <p>
                  {cansat.projectCardText}
                </p>
                <ul className="edu-variable-list">
                  {missionVariables.map((variable) => (
                    <li key={variable.title}>
                      <Icon name={variable.icon} size={20} />
                      {variable.title}
                    </li>
                  ))}
                </ul>
                <p className="edu-project-card__note">
                  {cansat.projectCardNote}
                </p>
                <a href="/#missio">
                  {cansat.projectCardLink}
                  <Icon name="arrow" size={18} />
                </a>
              </aside>
            </div>
          </div>
        </section>

        <section className="section section--night edu-journey" id="recorregut" aria-labelledby="recorregut-title">
          <div className="container">
            <SectionHeading
              id="recorregut-title"
              number="02"
              eyebrow={cansat.journeyEyebrow}
              title={<Lines text={cansat.journeyTitle} />}
              description={cansat.journeyDescription}
            />

            <nav className="journey-rail" aria-label={cansat.journeyRailAria}>
              {journeyStages.map((stage, index) => (
                <a
                  key={stage.id}
                  href={`#${stage.id}`}
                  aria-current={activeStage === index ? "step" : undefined}
                >
                  <span>{stage.index}</span>
                  {stage.eyebrow}
                </a>
              ))}
            </nav>

            <div className="journey-layout">
              <figure className="journey-visual" data-reveal>
                <div className="journey-visual__frame">
                  <JourneyDiagram key={activeStage} stage={activeStage} />
                </div>
                <figcaption>
                  <span className="mono">
                    {fmt(cansat.journeyIllustrationMono, { n: String(activeStage + 1).padStart(2, "0") })}
                  </span>
                  <p>{journeyStages[activeStage].caption}</p>
                </figcaption>
              </figure>

              <div className="journey-steps">
                {journeyStages.map((stage, index) => (
                  <article
                    key={stage.id}
                    id={stage.id}
                    className={`journey-step${activeStage === index ? " is-active" : ""}`}
                    data-journey-stage={index}
                  >
                    <p className="journey-step__meta">
                      <span>{stage.index}</span>
                      {stage.eyebrow}
                    </p>
                    <h3>{stage.title}</h3>
                    <p className="journey-step__text">{stage.text}</p>
                    <p className="journey-step__extra">{stage.extra}</p>
                    <ul className="journey-step__tags" aria-label={cansat.journeyTagsAria}>
                      {stage.tags.map((tag) => (
                        <li className="tag" key={tag}>{tag}</li>
                      ))}
                    </ul>
                    <figure className="journey-step__figure">
                      <div className="journey-visual__frame">
                        <JourneyDiagram stage={index} />
                      </div>
                      <figcaption>
                        <span className="mono">
                          {fmt(cansat.journeyIllustrationMono, { n: String(index + 1).padStart(2, "0") })}
                        </span>
                        <p>{stage.caption}</p>
                      </figcaption>
                    </figure>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section section--paper" id="nota" aria-labelledby="nota-title">
          <div className="container">
            <SectionHeading
              id="nota-title"
              number="03"
              eyebrow={cansat.notaEyebrow}
              title={<Lines text={cansat.notaTitle} />}
              description={cansat.notaDescription}
            />

            <div className="edu-note-grid">
              <article className="edu-note-card" data-reveal>
                <span className="tag">{cansat.noteCard1Tag}</span>
                <h3>{cansat.noteCard1Title}</h3>
                <ul>
                  {cansat.noteCard1Items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>

              <article className="edu-note-card" data-reveal>
                <span className="tag">{cansat.noteCard2Tag}</span>
                <h3>{cansat.noteCard2Title}</h3>
                <ul>
                  {cansat.noteCard2Items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </div>

            <div className="edu-pending" data-reveal>
              <span>{cansat.pendingDesign}</span>
              <span>{cansat.pendingDescent}</span>
              <span>{cansat.pendingResults}</span>
            </div>

            <aside className="sources" aria-label={cansat.sourcesAriaLabel} data-reveal>
              <div>
                <span className="sources__label">{cansat.sourcesLabel}</span>
                <span className="sources__date">{cansat.sourcesDate}</span>
              </div>
              <ul>
                {researchSources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noreferrer">
                      {source.label}
                      <Icon name="external" size={15} />
                      <span className="sr-only">{cansat.externalLinkSr}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="edu-cta" aria-labelledby="edu-cta-title">
          <div className="container edu-cta__layout" data-reveal>
            <div>
              <p className="eyebrow">{cansat.ctaEyebrow}</p>
              <h2 id="edu-cta-title"><Lines text={cansat.ctaTitle} /></h2>
            </div>
            <div className="edu-cta__actions">
              <a className="button button--primary" href="/">
                {cansat.ctaBack}
                <Icon name="arrow" size={19} />
              </a>
              <a className="button button--ghost" href="/#missio">
                {cansat.ctaMission}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="edu-footer">
        <div className="container edu-footer__inner">
          <p>{fmt(cansat.footerCopyright, { year: new Date().getFullYear() })}</p>
          <nav aria-label={cansat.footerNavAria}>
            <a href="/">{cansat.footerMain}</a>
            <a href="/#cansat">{cansat.footerCanSat}</a>
            <a href="/#contacte">{cansat.footerContact}</a>
          </nav>
          <p>{cansat.footerNote}</p>
        </div>
      </footer>
    </>
  );
}

export default AppCansat;
