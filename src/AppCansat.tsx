import { useEffect, useState } from "react";
import { CanSatVisual } from "./components/CanSatVisual";
import { Icon } from "./components/Icons";
import { JourneyDiagram } from "./components/JourneyDiagram";
import { SectionHeading } from "./components/SectionHeading";
import { missionVariables, researchSources } from "./content";

const journeyStages = [
  {
    id: "format",
    index: "01",
    eyebrow: "El format",
    title: "Una llauna amb sistemes de satèl·lit.",
    text: "El CanSat ocupa el volum i la forma d’una llauna de refresc. A dins s’hi integren els subsistemes essencials —alimentació, sensors i comunicacions— perquè el conjunt pugui funcionar durant el vol.",
    extra: "No és un satèl·lit orbital: és una simulació educativa que es llança i baixa per l’atmosfera.",
    tags: ["Volum de llauna", "Alimentació · sensors · comunicacions"],
    caption: "Esquema conceptual del volum de llauna i els seus subsistemes. No mostra mesures ni components reals.",
  },
  {
    id: "sensors",
    index: "02",
    eyebrow: "Els sensors",
    title: "Sensors per llegir l’entorn.",
    text: "Durant el descens, el CanSat recull dades del seu entorn. En el nostre projecte, les variables confirmades són temperatura, pressió, altitud i ubicació.",
    extra: "Els sensors i el disseny tècnic concret encara s’han de documentar; aquesta pàgina no els inventa.",
    tags: ["Temperatura", "Pressió", "Altitud", "Ubicació"],
    caption: "Il·lustració conceptual de les quatre variables confirmades. No representa sensors ni connexions reals.",
  },
  {
    id: "descens",
    index: "03",
    eyebrow: "El descens",
    title: "Un descens controlat.",
    text: "Després de l’alliberament, el CanSat inicia el descens. Un paracaigudes pot frenar la caiguda i aportar estabilitat mentre es prenen les mesures.",
    extra: "En el format educatiu de l’ESA, es pot enlairar amb un coet fins a prop d’un quilòmetre o alliberar des d’una plataforma, un dron o un globus captiu. Les condicions depenen de cada convocatòria.",
    tags: ["Descens atmosfèric", "Recuperació"],
    caption: "Il·lustració conceptual del descens amb paracaigudes. No és una fotografia ni representa el nostre disseny.",
  },
  {
    id: "dades",
    index: "04",
    eyebrow: "Les dades",
    title: "Dades per entendre el vol.",
    text: "Les mesures es poden transmetre per ràdio i analitzar després del vol per extreure’n conclusions. Al nostre projecte, les dades corresponen a les quatre variables confirmades.",
    extra: "Encara no hi ha resultats ni valors publicats. Aquesta pàgina no mostra xifres, gràfiques ni telemetria simulada.",
    tags: ["Transmissió per ràdio", "Anàlisi posterior", "Sense resultats publicats"],
    caption: "Il·lustració conceptual del registre de dades. Les caselles buides indiquen que encara no hi ha valors publicats.",
  },
] as const;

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
  const [activeStage] = useActiveStage();
  useRevealAnimations();

  return (
    <>
      <a className="skip-link" href="#contingut">Salta al contingut principal</a>

      <header className="site-header edu-header">
        <div className="header-inner container">
          <a className="brand" href="/" aria-label="canceloni.grax, torna a la pàgina principal">
            <svg className="brand-symbol" viewBox="0 0 38 38" aria-hidden="true">
              <circle cx="19" cy="19" r="15.5" fill="none" stroke="currentColor" strokeDasharray="2 3" />
              <path d="M14 25V13h10v12Z" fill="currentColor" />
              <path d="M14 17h10M17 13V9h4v4" fill="none" stroke="#050505" strokeWidth="1.5" />
              <circle cx="31" cy="8" r="2" fill="#b8b8b8" />
            </svg>
            <span>canceloni<span>.grax</span></span>
          </a>

          <span className="brand-separator" aria-hidden="true" />
          <span className="edu-header__label">Pàgina educativa</span>

          <nav className="desktop-nav edu-nav" aria-label="Navegació de la pàgina">
            <ul>
              <li><a href="#definicio">Definició</a></li>
              <li><a href="#recorregut">Recorregut</a></li>
              <li><a href="#nota">Nota editorial</a></li>
            </ul>
          </nav>

          <a className="edu-back" href="/">
            Torna a l’inici
            <Icon name="arrow" size={17} />
          </a>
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
                Pàgina educativa · Context general
              </p>
              <h1 id="edu-hero-title">
                Què és<br />
                <span>un CanSat?</span>
              </h1>
              <p className="hero-lead">
                Un satèl·lit en miniatura.<br />
                <strong>Una missió que cap en una llauna.</strong>
              </p>
              <p className="hero-description">
                Aquesta guia explica, sense tecnicismes, com funciona un CanSat: el format, els sensors, el descens i les dades. Un recorregut conceptual per entendre el projecte abans de mirar-lo de prop.
              </p>
              <div className="hero-actions">
                <a className="button button--primary" href="#recorregut">
                  Comença el recorregut
                  <Icon name="arrowDown" size={19} />
                </a>
                <a className="button button--ghost" href="/">
                  Torna a l’inici
                </a>
              </div>
              <ul className="edu-hero__meta" aria-label="Característiques de la pàgina">
                <li>Format de llauna</li>
                <li>Descens atmosfèric</li>
                <li>Il·lustracions conceptuals</li>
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
              eyebrow="Definició · Fonts ESA i ESERO"
              title={<>Un satèl·lit simulat.<br />Una experiència real.</>}
              description="Un CanSat reprodueix els sistemes essencials d’un satèl·lit en un format molt petit. L’equip el dissenya, l’integra, el prova i n’analitza les dades."
            />

            <div className="edu-definition">
              <article className="definition-card" data-reveal>
                <div className="definition-card__top">
                  <span className="tag">Definició</span>
                  <span className="mono">CAN + SATÈL·LIT</span>
                </div>
                <p className="definition-card__statement">
                  Una llauna no és una òrbita.
                </p>
                <p>
                  Un CanSat és una simulació d’un satèl·lit real, integrada dins del volum i la forma d’una llauna de refresc. No es posa en òrbita: es llança, pren mesures durant el descens i s’analitza després del vol.
                </p>
                <p>
                  El repte consisteix a integrar-hi alimentació, sensors i comunicacions, fer-lo funcionar durant la missió i recuperar-lo per estudiar les dades.
                </p>
                <dl className="definition-list">
                  <div><dt>Mida</dt><dd>Volum i forma d’una llauna</dd></div>
                  <div><dt>Entorn</dt><dd>Descens atmosfèric, no orbital</dd></div>
                  <div><dt>Finalitat</dt><dd>Experimentar, mesurar i aprendre</dd></div>
                  <div><dt>Referència</dt><dd>Repte educatiu de l’ESA i ESERO</dd></div>
                </dl>
              </article>

              <aside className="edu-project-card" data-reveal>
                <span className="tag tag--dark">El nostre projecte</span>
                <h3>Quatre variables confirmades</h3>
                <p>
                  De moment, el CanSat de canceloni.grax recull aquestes quatre variables. No hi ha resultats ni valors publicats.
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
                  El disseny, el sistema de descens i els resultats encara estan pendents de documentar.
                </p>
                <a href="/#missio">
                  Veure la missió del projecte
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
              eyebrow="Recorregut · Il·lustracions conceptuals"
              title={<>Del format de llauna<br />a les dades.</>}
              description="Quatre estacions per entendre com funciona un CanSat. Els esquemes són dibuixos conceptuals: no són fotografies ni representen el disseny real del nostre prototip."
            />

            <nav className="journey-rail" aria-label="Etapes del recorregut">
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
                    Il·lustració conceptual / {String(activeStage + 1).padStart(2, "0")}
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
                    <ul className="journey-step__tags" aria-label="Conceptes clau">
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
                          Il·lustració conceptual / {String(index + 1).padStart(2, "0")}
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
              eyebrow="Nota editorial · Transparència"
              title={<>Què és real<br />i què és conceptual.</>}
              description="Aquesta pàgina combina informació general contrastada amb il·lustracions creades per explicar conceptes. No publica mesures, xifres ni resultats del projecte."
            />

            <div className="edu-note-grid">
              <article className="edu-note-card" data-reveal>
                <span className="tag">Informació contrastada</span>
                <h3>Amb fonts</h3>
                <ul>
                  <li>Definició general, fases i format del repte: ESA Education i ESERO Espanya.</li>
                  <li>Subsistemes essencials: alimentació, sensors i comunicacions.</li>
                  <li>Missió primària de l’ESA: temperatura i pressió transmeses per ràdio almenys una vegada per segon durant el descens.</li>
                  <li>Variables del nostre projecte: temperatura, pressió, altitud i ubicació, confirmades per l’equip.</li>
                </ul>
              </article>

              <article className="edu-note-card" data-reveal>
                <span className="tag">Il·lustracions conceptuals</span>
                <h3>Dibuixos, no fotografies</h3>
                <ul>
                  <li>Tots els esquemes d’aquesta pàgina són dibuixos vectorials creats per a la web.</li>
                  <li>No són fotografies, renders del prototip ni captures de telemetria.</li>
                  <li>No mostren mesures, dimensions ni components reals del nostre CanSat.</li>
                  <li>El disseny, el sistema de descens i els resultats encara estan pendents.</li>
                </ul>
              </article>
            </div>

            <div className="edu-pending" data-reveal>
              <span>Disseny tècnic · Pendent</span>
              <span>Sistema de descens · Pendent</span>
              <span>Resultats i mesures · Pendents</span>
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

        <section className="edu-cta" aria-labelledby="edu-cta-title">
          <div className="container edu-cta__layout" data-reveal>
            <div>
              <p className="eyebrow">Torna al projecte</p>
              <h2 id="edu-cta-title">La missió continua<br />a la pàgina principal.</h2>
            </div>
            <div className="edu-cta__actions">
              <a className="button button--primary" href="/">
                Torna a l’inici
                <Icon name="arrow" size={19} />
              </a>
              <a className="button button--ghost" href="/#missio">
                Veure la missió
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="edu-footer">
        <div className="container edu-footer__inner">
          <p>© {new Date().getFullYear()} canceloni.grax · Pàgina educativa</p>
          <nav aria-label="Enllaços de la pàgina educativa">
            <a href="/">Pàgina principal</a>
            <a href="/#cansat">Projecte CanSat</a>
            <a href="/#contacte">Contacte</a>
          </nav>
          <p>Il·lustracions conceptuals · Sense dades reals</p>
        </div>
      </footer>
    </>
  );
}

export default AppCansat;
