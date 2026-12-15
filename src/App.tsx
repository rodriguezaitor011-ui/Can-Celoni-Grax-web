import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { Icon } from "./components/Icons";
import { MissionIllustration } from "./components/MissionIllustration";
import { SectionHeading } from "./components/SectionHeading";
import {
  canSatSteps,
  contactEmail,
  designSystems,
  collaborators,
  galleryItems,
  missionVariables,
  navItems,
  pendingResults,
  researchSources,
  secondaryMission,
  teamMembers,
} from "./content";

function useSectionTracking() {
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
  }, []);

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
  const activeSection = useSectionTracking();
  useRevealAnimations();
  const hasContactEmail = contactEmail.trim().length > 0;

  return (
    <>
      <a className="skip-link" href="#contingut">Salta al contingut principal</a>
      <Header activeSection={activeSection} />

      <main id="contingut">
        <section className="hero" id="inici" aria-labelledby="hero-title">
          <div className="container hero-layout">
            <div className="hero-copy" data-reveal>
              <p className="hero-eyebrow">
                <span className="status-dot" aria-hidden="true" />
                Projecte CanSat · Ciència a escala
              </p>
              <h1 id="hero-title">
                <span>canceloni</span><span className="hero-name-accent">.grax</span>
              </h1>
              <p className="hero-tagline">
                Una missió a escala de llauna.
              </p>
              <a className="hero-cta" href="#missio">
                Explora la missió
                <Icon name="arrow" size={19} />
              </a>
            </div>
          </div>
          <a className="scroll-cue" href="#cansat">
            <span>Descobreix el projecte</span>
            <Icon name="arrowDown" size={18} />
          </a>
        </section>

        <section className="section section--paper cansat-section" id="cansat" aria-labelledby="cansat-title">
          <div className="container">
            <SectionHeading
              id="cansat-title"
              number="01"
              eyebrow="Context general · Fonts ESA i ESERO"
              title={<>Un satèl·lit simulat.<br />Una experiència real.</>}
              description="Una porta d’entrada pràctica a la ciència i l’enginyeria espacial, amb una missió completa dins del volum i la forma d’una llauna de refresc."
            />

            <div className="cansat-intro">
              <article className="definition-card" data-reveal>
                <div className="definition-card__top">
                  <span className="tag">Definició</span>
                  <span className="mono">CAN + SATÈL·LIT</span>
                </div>
                <p className="definition-card__statement">
                  No cal anar a l’òrbita per pensar com un equip espacial.
                </p>
                <p>
                  Un CanSat reprodueix els sistemes essencials d’un satèl·lit —energia, sensors i comunicacions— en un format molt petit. L’equip s’encarrega del disseny, la integració, les proves i l’anàlisi de la missió.
                </p>
                <dl className="definition-list">
                  <div><dt>Mida</dt><dd>Volum i forma d’una llauna</dd></div>
                  <div><dt>Entorn</dt><dd>Descens atmosfèric, no orbital</dd></div>
                  <div><dt>Finalitat</dt><dd>Experimentar i aprendre</dd></div>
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
                  L’altitud i el procediment exactes depenen de la convocatòria i de l’organització de cada llançament.
                </p>
              </div>
            </div>

            <a className="section-link" href="/que-es-un-cansat.html" data-reveal>
              <span>
                <span className="mono">Pàgina educativa</span>
                <strong>Què és un CanSat? El recorregut complet</strong>
              </span>
              <Icon name="arrow" size={20} />
            </a>

            <div className="mission-types" data-reveal>
              <div className="mission-types__intro">
                <Icon name="flask" size={28} />
                <p className="eyebrow">En el projecte educatiu de l’ESA</p>
                <h3>Dues missions,<br />un mateix descens.</h3>
              </div>
              <article>
                <span className="tag tag--dark">Primària · Obligatòria</span>
                <h4>Mesurar i comunicar</h4>
                <p>Mesurar la temperatura i la pressió de l’aire i transmetre les dades per ràdio com a mínim una vegada per segon durant el descens.</p>
              </article>
              <article>
                <span className="tag">Secundària · Oberta</span>
                <h4>Proposar un experiment</h4>
                <p>Cada equip defineix una missió pròpia amb valor científic, tecnològic o innovador: noves mesures, una demostració tècnica o una altra idea viable.</p>
              </article>
            </div>

            <aside className="sources" aria-label="Fonts de la informació general" data-reveal>
              <div>
                <span className="sources__label">Fonts contrastades</span>
                <span className="sources__date">Consulta · 10.12.2026</span>
              </div>
              <ul>
                {researchSources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noreferrer">
                      {source.label}
                      <Icon name="external" size={15} />
                      <span className="sr-only"> (s’obre en una finestra nova)</span>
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
                <span className="eyebrow">XARXA DE SUPORT</span>
              </div>
              <div className="section-heading__content">
                <h2 id="col·laboradors-title">Estació de Terra</h2>
                <p>Empreses i institucions que donen suport a canceloni.grax.</p>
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
                      <span className="collaborator-bay__placeholder-text">Espai reservat per al logotip</span>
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
              eyebrow="El nostre projecte · Dades confirmades"
              title={<>Quatre variables.<br /><span className="text-accent">Una missió per descobrir.</span></>}
              description="El nostre CanSat recull temperatura, pressió, altitud i ubicació. A aquestes quatre variables primàries s’hi afegeix una missió secundària pròpia: reconstruir el relleu del terreny i localitzar possibles rutes d’escorrentia."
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
                  <span>Objectiu de missió</span>
                  <strong>Missió secundària</strong>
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
                  <span className="mono">Il·lustració conceptual</span>
                  <p>
                    Procés en tres passos: captura d’imatges durant el descens, reconstrucció del relleu per fotogrametria
                    i localització de possibles rutes d’escorrentia.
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
              eyebrow="El nostre projecte · Equip"
              title={<>Les persones darrere<br />de cada petit gran pas.</>}
              description="Aquest espai presenta qui som i com repartim les tasques dins l’equip."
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
                        alt={`Fotografia de ${member.name}`}
                        loading="lazy"
                      />
                    ) : (
                      <>
                        <svg viewBox="0 0 180 140">
                          <circle cx="90" cy="56" r="25" />
                          <path d="M45 137c2-33 19-51 45-51s43 18 45 51" />
                        </svg>
                        <span className="member-card__photo-label">Espai per a una foto</span>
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
              eyebrow="El nostre projecte · Disseny"
              title={<>Enginyeria,<br />peça a peça.</>}
              description="Una guia de contingut per explicar el prototip quan el disseny estigui documentat. Les categories no descriuen encara cap solució tècnica confirmada."
            />

            <div className="design-layout">
              <figure className="design-image-placeholder" data-reveal>
                <div className="placeholder-crosshair" aria-hidden="true">
                  <span /><span />
                  <div className="design-placeholder__shape"><Icon name="structure" size={58} /></div>
                </div>
                <div className="design-image-placeholder__label">
                  <span className="mono">IMATGE 01 · PENDENT</span>
                  <strong>[AFEGIU UNA VISTA EXPLOTADA O UNA FOTO DEL PROTOTIP]</strong>
                </div>
                <figcaption>Imatge pendent · Afegiu una llegenda amb la vista i els elements que s’hi mostren.</figcaption>
              </figure>

              <div className="systems-list" data-reveal>
                {designSystems.map((system, index) => (
                  <article className="system-item" key={system.title}>
                    <div className="system-item__icon"><Icon name={system.icon} size={25} /></div>
                    <div>
                      <span className="mono">Sistema {String(index + 1).padStart(2, "0")}</span>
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
              eyebrow="El nostre projecte · Resultats"
              title={<>Primer, la missió.<br />Després, les conclusions.</>}
              description="Els resultats estan pendents. No publiquem xifres, gràfiques ni telemetria fins que disposem de dades reals i verificades."
            />

            <div className="results-layout">
              <div className="results-empty" data-reveal>
                <div className="results-empty__status">
                  <span className="status-dot" aria-hidden="true" />
                  Resultats pendents
                </div>
                <div className="results-empty__center">
                  <Icon name="flask" size={38} />
                  <strong>Sense dades publicades</strong>
                  <p>Quan existeixin resultats, aquí hi trobareu les dades, la metodologia d’anàlisi i les conclusions de l’equip.</p>
                </div>
                <span className="mono">ESTAT / PENDENT DE RESULTATS</span>
              </div>

              <div className="results-roadmap" data-reveal>
                {pendingResults.map((item, index) => (
                  <article key={item.title}>
                    <span className="results-roadmap__number">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                    <span className="tag">Pendent</span>
                  </article>
                ))}
                <p className="results-roadmap__note">Cap valor d’aquesta secció és una simulació de telemetria.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--mist gallery-section" id="galeria" aria-labelledby="galeria-title">
          <div className="container">
            <SectionHeading
              id="galeria-title"
              number="06"
              eyebrow="El nostre projecte · Galeria"
              title={<>La missió,<br />també en imatges.</>}
              description="Un espai per documentar el treball de l’equip, l’evolució del disseny i el llançament. Totes les imatges són pendents d’afegir."
            />

            <div className="gallery-grid">
              {galleryItems.map((item, index) => (
                <figure className={`gallery-item${item.featured ? " gallery-item--featured" : ""}`} key={`${item.category}-${index}`} data-reveal>
                  <div className="gallery-item__media">
                    {item.src ? (
                      <img src={item.src} alt={item.alt} loading="lazy" />
                    ) : (
                      <div className="gallery-placeholder" role="img" aria-label={`Imatge pendent: ${item.category}`}>
                        <span className="gallery-placeholder__corners" aria-hidden="true" />
                        <Icon name="image" size={34} />
                        <span>Imatge pendent</span>
                        <span className="mono">GAL / {String(index + 1).padStart(2, "0")}</span>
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
              <p className="eyebrow">07 · Contacte</p>
              <h2 id="contacte-title">Vols saber-ne més?<br />Parlem.</h2>
            </div>
            <div className="contact-card">
              <Icon name="mail" size={30} />
              <p>Per qualsevol pregunta sobre canceloni.grax, aquest serà el nostre punt de contacte.</p>
              {hasContactEmail ? (
                <a className="contact-email" href={`mailto:${contactEmail}`}>
                  {contactEmail}<Icon name="arrow" size={24} />
                </a>
              ) : (
                <div className="contact-email contact-email--pending">
                  <span>[PENDENT: CORREU DE CONTACTE]</span>
                </div>
              )}
              {!hasContactEmail && (
                <small>Per activar el correu, substituïu el valor de <code>contactEmail</code> a <code>src/content.ts</code>.</small>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <a className="brand" href="#inici"><span>canceloni<span>.grax</span></span></a>
            <p>Ciència i tecnologia a escala de llauna.</p>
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
                <span>Centre educatiu</span>
                <strong>Institut Escola Pallerola</strong>
                <span className="sr-only">(S’obre en una finestra nova)</span>
              </div>
            </a>
          </div>
          <nav aria-label="Navegació del peu de pàgina">
            <ul>
              {navItems.filter(({ id }) => id !== "inici").map((item) => (
                <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>
              ))}
              <li><a href="#col·laboradors">Col·laboradors</a></li>
              <li><a href="/que-es-un-cansat.html">Pàgina educativa</a></li>
            </ul>
          </nav>
          <a className="back-to-top" href="#inici">
            Torna a l’inici <span aria-hidden="true">↑</span>
          </a>
        </div>
        <div className="container footer-bottom">
          <p>© {new Date().getFullYear()} canceloni.grax</p>
          <p>Informació general basada en fonts de l’ESA i ESERO Espanya · Consulta: desembre de 2026.</p>
          <p>Versió informativa · Sense telemetria en viu</p>
        </div>
        <div className="container footer-social">
          <ul aria-label="Xarxes socials">
            <li>
              <a href="https://www.instagram.com/canceloni.grax/" target="_blank" rel="noopener noreferrer" aria-label="Instagram de canceloni.grax">
                <Icon name="instagram" size={20} />
                <span>Instagram</span>
                <span className="sr-only">(S’obre en una finestra nova)</span>
              </a>
            </li>
            <li>
              <a href="https://www.tiktok.com/@cancelonigrax3" target="_blank" rel="noopener noreferrer" aria-label="TikTok de canceloni.grax">
                <Icon name="tiktok" size={20} />
                <span>TikTok</span>
                <span className="sr-only">(S’obre en una finestra nova)</span>
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}

export default App;
