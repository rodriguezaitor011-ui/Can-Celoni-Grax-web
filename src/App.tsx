import { Fragment, useEffect, useState } from "react";
import { Header } from "./components/Header";
import { Icon } from "./components/Icons";
import { MissionIllustration } from "./components/MissionIllustration";
import { SectionHeading } from "./components/SectionHeading";
import { contactEmail } from "./content";
import { fmt, useI18n, usePageMeta } from "./i18n";
import type { NavItem } from "./i18n/messages";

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

function useSectionTracking(navItems: NavItem[]) {
  const [activeSection, setActiveSection] = useState("inici");

  useEffect(() => {
    const sections = navItems
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -65%", threshold: [0, 0.1, 0.25] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [navItems]);

  return activeSection;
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

function App() {
  const { messages } = useI18n();
  usePageMeta(messages.meta);

  const {
    navItems,
    canSatSteps,
    missionVariables,
    secondaryMission,
    teamMembers,
    designSystems,
    pendingResults,
    galleryItems,
    collaborators,
    researchSources,
    home,
  } = messages;

  const activeSection = useSectionTracking(navItems);
  useRevealAnimations();
  const hasContactEmail = contactEmail.trim().length > 0;

  return (
    <>
      <a className="skip-link" href="#contingut">{home.skipLink}</a>
      <Header activeSection={activeSection} />

      <main id="contingut">
        <section className="hero" id="inici" aria-labelledby="hero-title">
          <div className="container hero-layout">
            <div className="hero-copy" data-reveal>
              <p className="hero-eyebrow">
                <span className="status-dot" aria-hidden="true" />
                {home.heroEyebrow}
              </p>
              <h1 id="hero-title">
                <span>canceloni</span><span className="hero-name-accent">.grax</span>
              </h1>
              <p className="hero-tagline">
                {home.heroTagline}
              </p>
              <a className="hero-cta" href="#missio">
                {home.heroCta}
                <Icon name="arrow" size={19} />
              </a>
            </div>
          </div>
          <a className="scroll-cue" href="#cansat">
            <span>{home.scrollCue}</span>
            <Icon name="arrowDown" size={18} />
          </a>
        </section>

        <section className="section section--paper cansat-section" id="cansat" aria-labelledby="cansat-title">
          <div className="container">
            <SectionHeading
              id="cansat-title"
              number="01"
              eyebrow={home.cansatEyebrow}
              title={<Lines text={home.cansatTitle} />}
              description={home.cansatDescription}
            />

            <div className="cansat-intro">
              <article className="definition-card" data-reveal>
                <div className="definition-card__top">
                  <span className="tag">{home.definitionTag}</span>
                  <span className="mono">{home.definitionMono}</span>
                </div>
                <p className="definition-card__statement">
                  {home.definitionStatement}
                </p>
                <p>
                  {home.definitionParagraph}
                </p>
                <dl className="definition-list">
                  <div><dt>{home.definitionMidaDt}</dt><dd>{home.definitionMidaDd}</dd></div>
                  <div><dt>{home.definitionEntornDt}</dt><dd>{home.definitionEntornDd}</dd></div>
                  <div><dt>{home.definitionFinalitatDt}</dt><dd>{home.definitionFinalitatDd}</dd></div>
                </dl>
              </article>

              <div className="cansat-steps" data-reveal>
                {canSatSteps.map((step) => (
                  <article className="process-step" key={step.number}>
                    <span className="process-step__number">{step.number}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </article>
                ))}
                <p className="context-note">
                  {home.contextNote}
                </p>
              </div>
            </div>

            <a className="section-link" href="/que-es-un-cansat.html" data-reveal>
              <span>
                <span className="mono">{home.sectionLinkLabel}</span>
                <strong>{home.sectionLinkTitle}</strong>
              </span>
              <Icon name="arrow" size={20} />
            </a>

            <div className="mission-types" data-reveal>
              <div className="mission-types__intro">
                <Icon name="flask" size={28} />
                <p className="eyebrow">{home.missionTypesIntro}</p>
                <h3><Lines text={home.missionTypesTitle} /></h3>
              </div>
              <article>
                <span className="tag tag--dark">{home.primaryTag}</span>
                <h4>{home.primaryTitle}</h4>
                <p>{home.primaryText}</p>
              </article>
              <article>
                <span className="tag">{home.secondaryTag}</span>
                <h4>{home.secondaryTitle}</h4>
                <p>{home.secondaryText}</p>
              </article>
            </div>

            <aside className="sources" aria-label={home.sourcesAriaLabel} data-reveal>
              <div>
                <span className="sources__label">{home.sourcesLabel}</span>
                <span className="sources__date">{home.sourcesDate}</span>
              </div>
              <ul>
                {researchSources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noreferrer">
                      {source.label}
                      <Icon name="external" size={15} />
                      <span className="sr-only">{home.externalLinkSr}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="section section--night collaborators-section" id="col·laboradors" aria-labelledby="col·laboradors-title">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div className="section-heading__meta">
                <span className="eyebrow">{home.collaboratorsEyebrow}</span>
              </div>
              <div className="section-heading__content">
                <h2 id="col·laboradors-title">{home.collaboratorsTitle}</h2>
                <p>{home.collaboratorsDescription}</p>
              </div>
            </div>

            <div className="collaborators-grid" data-reveal>
              {collaborators.map((collaborator, index) => (
                <article className="collaborator-bay" key={`${collaborator.name}-${index}`}>
                  <div className="collaborator-bay__frame" aria-hidden="true" />
                  {collaborator.logo && collaborator.url ? (
                    <a href={collaborator.url} target="_blank" rel="noopener noreferrer" className="collaborator-bay__logo-link">
                      <img src={collaborator.logo} alt={collaborator.name} loading="lazy" className="collaborator-bay__logo" />
                    </a>
                  ) : collaborator.logo ? (
                    <img src={collaborator.logo} alt={collaborator.name} loading="lazy" className="collaborator-bay__logo" />
                  ) : (
                    <div className="collaborator-bay__placeholder">
                      <span className="mono">COL / {String(index + 1).padStart(2, "0")}</span>
                      <span className="collaborator-bay__placeholder-text">{home.collaboratorPlaceholder}</span>
                    </div>
                  )}
                  <div className="collaborator-bay__body">
                    <h3>{collaborator.name}</h3>
                    {collaborator.contribution && (
                      <p className="collaborator-bay__contribution">{collaborator.contribution}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--night mission-section" id="missio" aria-labelledby="missio-title">
          <div className="mission-decoration" aria-hidden="true">04</div>
          <div className="container">
            <SectionHeading
              id="missio-title"
              number="02"
              eyebrow={home.missionEyebrow}
              title={
                <>
                  {home.missionTitleLead}
                  <br />
                  <span className="text-accent">{home.missionTitleAccent}</span>
                </>
              }
              description={home.missionDescription}
            />

            <div className="variables-grid">
              {missionVariables.map((variable, index) => (
                <article className="variable-card" key={variable.title} data-reveal>
                  <div className="variable-card__top">
                    <span className="variable-icon"><Icon name={variable.icon} size={29} /></span>
                    <span className="mono">{String(index + 1).padStart(2, "0")} / 04</span>
                  </div>
                  <h3>{variable.title}</h3>
                  <p>{variable.description}</p>
                  <span className="variable-card__line" aria-hidden="true" />
                </article>
              ))}
            </div>

            <div className="secondary-mission" data-reveal>
              <div className="secondary-mission__intro">
                <div className="secondary-mission__status">
                  <Icon name="image" size={25} />
                  <span>{home.missionObjectiveLabel}</span>
                  <strong>{home.missionSecondaryLabel}</strong>
                </div>
                <div className="secondary-mission__copy">
                  <h3>{secondaryMission.title}</h3>
                  {secondaryMission.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <figure className="secondary-mission__figure">
                <MissionIllustration />
                <figcaption>
                  <span className="mono">{home.missionIllustrationMono}</span>
                  <p>
                    {home.missionIllustrationCaption}
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="section section--paper team-section" id="equip" aria-labelledby="equip-title">
          <div className="container">
            <SectionHeading
              id="equip-title"
              number="03"
              eyebrow={home.teamEyebrow}
              title={<Lines text={home.teamTitle} />}
              description={home.teamDescription}
            />

            <div className="team-grid">
              {teamMembers.map((member) => (
                <article className="member-card" key={member.number} data-reveal>
                  <div className="member-card__portrait" aria-hidden="true">
                    <span>{member.number}</span>
                    {member.photo ? (
                      <img
                        className="member-card__photo"
                        src={member.photo}
                        alt={fmt(home.teamPhotoAlt, { name: member.name })}
                        loading="lazy"
                      />
                    ) : (
                      <>
                        <svg viewBox="0 0 180 140">
                          <circle cx="90" cy="56" r="25" />
                          <path d="M45 137c2-33 19-51 45-51s43 18 45 51" />
                        </svg>
                        <span className="member-card__photo-label">{home.teamPhotoPlaceholder}</span>
                      </>
                    )}
                  </div>
                  <div className="member-card__body">
                    <p className="member-card__role">{member.role}</p>
                    <h3>{member.name}</h3>
                    <p>{member.bio}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--mist design-section" id="disseny" aria-labelledby="disseny-title">
          <div className="container">
            <SectionHeading
              id="disseny-title"
              number="04"
              eyebrow={home.designEyebrow}
              title={<Lines text={home.designTitle} />}
              description={home.designDescription}
            />

            <div className="design-layout">
              <figure className="design-image-placeholder" data-reveal>
                <div className="placeholder-crosshair" aria-hidden="true">
                  <span /><span />
                  <div className="design-placeholder__shape"><Icon name="structure" size={58} /></div>
                </div>
                <div className="design-image-placeholder__label">
                  <span className="mono">{home.designImageMono}</span>
                  <strong>{home.designImagePlaceholder}</strong>
                </div>
                <figcaption>{home.designImageCaption}</figcaption>
              </figure>

              <div className="systems-list" data-reveal>
                {designSystems.map((system, index) => (
                  <article className="system-item" key={system.title}>
                    <div className="system-item__icon"><Icon name={system.icon} size={25} /></div>
                    <div>
                      <span className="mono">{fmt(home.designSystemPrefix, { n: String(index + 1).padStart(2, "0") })}</span>
                      <h3>{system.title}</h3>
                      <p>{system.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section section--paper results-section" id="resultats" aria-labelledby="resultats-title">
          <div className="container">
            <SectionHeading
              id="resultats-title"
              number="05"
              eyebrow={home.resultsEyebrow}
              title={<Lines text={home.resultsTitle} />}
              description={home.resultsDescription}
            />

            <div className="results-layout">
              <div className="results-empty" data-reveal>
                <div className="results-empty__status">
                  <span className="status-dot" aria-hidden="true" />
                  {home.resultsPending}
                </div>
                <div className="results-empty__center">
                  <Icon name="flask" size={38} />
                  <strong>{home.resultsNoData}</strong>
                  <p>{home.resultsNoDataText}</p>
                </div>
                <span className="mono">{home.resultsStatusMono}</span>
              </div>

              <div className="results-roadmap" data-reveal>
                {pendingResults.map((item, index) => (
                  <article key={item.title}>
                    <span className="results-roadmap__number">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                    <span className="tag">{home.resultsRoadmapTag}</span>
                  </article>
                ))}
                <p className="results-roadmap__note">{home.resultsRoadmapNote}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--mist gallery-section" id="galeria" aria-labelledby="galeria-title">
          <div className="container">
            <SectionHeading
              id="galeria-title"
              number="06"
              eyebrow={home.galleryEyebrow}
              title={<Lines text={home.galleryTitle} />}
              description={home.galleryDescription}
            />

            <div className="gallery-grid">
              {galleryItems.map((item, index) => (
                <figure className={`gallery-item${item.featured ? " gallery-item--featured" : ""}`} key={`${item.category}-${index}`} data-reveal>
                  <div className="gallery-item__media">
                    {item.src ? (
                      <img src={item.src} alt={item.alt} loading="lazy" />
                    ) : (
                      <div className="gallery-placeholder" role="img" aria-label={fmt(home.galleryPendingAria, { category: item.category })}>
                        <span className="gallery-placeholder__corners" aria-hidden="true" />
                        <Icon name="image" size={34} />
                        <span>{home.galleryImagePending}</span>
                        <span className="mono">{fmt(home.galleryMonoPrefix, { n: String(index + 1).padStart(2, "0") })}</span>
                      </div>
                    )}
                  </div>
                  <figcaption>
                    <span>{item.category}</span>
                    <strong>{item.title}</strong>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contacte" aria-labelledby="contacte-title">
          <div className="contact-orbit" aria-hidden="true" />
          <div className="container contact-layout" data-reveal>
            <div>
              <p className="eyebrow">{home.contactEyebrow}</p>
              <h2 id="contacte-title"><Lines text={home.contactTitle} /></h2>
            </div>
            <div className="contact-card">
              <Icon name="mail" size={30} />
              <p>{home.contactText}</p>
              {hasContactEmail ? (
                <a className="contact-email" href={`mailto:${contactEmail}`}>
                  {contactEmail}<Icon name="arrow" size={24} />
                </a>
              ) : (
                <div className="contact-email contact-email--pending">
                  <span>{home.contactPending}</span>
                </div>
              )}
              {!hasContactEmail && (
                <small>{home.contactPendingHelp}</small>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <a className="brand" href="#inici"><span>canceloni<span>.grax</span></span></a>
            <p>{home.footerTagline}</p>
            <a
              className="footer-school"
              href="https://agora.xtec.cat/iepallerola/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/logo-ie-pallerola.png"
                alt="Institut Escola Pallerola"
                width="72"
                height="72"
                loading="lazy"
              />
              <div>
                <span>{home.footerSchoolLabel}</span>
                <strong>Institut Escola Pallerola</strong>
                <span className="sr-only">{home.footerSchoolSr}</span>
              </div>
            </a>
          </div>
          <nav aria-label={home.footerNavAria}>
            <ul>
              {navItems.filter(({ id }) => id !== "inici").map((item) => (
                <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>
              ))}
              <li><a href="#col·laboradors">{home.footerCollaborators}</a></li>
              <li><a href="/que-es-un-cansat.html">{home.footerEducational}</a></li>
            </ul>
          </nav>
          <a className="back-to-top" href="#inici">
            {home.footerBackToTop} <span aria-hidden="true">↑</span>
          </a>
        </div>
        <div className="container footer-bottom">
          <p>© {new Date().getFullYear()} canceloni.grax</p>
          <p>{home.footerInfoNote}</p>
          <p>{home.footerInformative}</p>
        </div>
        <div className="container footer-social">
          <ul aria-label={home.footerSocialAria}>
            <li>
              <a href="https://www.instagram.com/canceloni.grax/" target="_blank" rel="noopener noreferrer" aria-label="Instagram de canceloni.grax">
                <Icon name="instagram" size={20} />
                <span>Instagram</span>
                <span className="sr-only">{home.footerSocialNewWindow}</span>
              </a>
            </li>
            <li>
              <a href="https://www.tiktok.com/@cancelonigrax3" target="_blank" rel="noopener noreferrer" aria-label="TikTok de canceloni.grax">
                <Icon name="tiktok" size={20} />
                <span>TikTok</span>
                <span className="sr-only">{home.footerSocialNewWindow}</span>
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}

export default App;
