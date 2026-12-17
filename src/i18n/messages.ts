import type { IconName } from "../components/Icons";

export type Lang = "ca" | "es" | "en";

export interface NavItem {
  id: string;
  label: string;
}

export interface ResearchSource {
  label: string;
  url: string;
}

export interface CanSatStep {
  number: string;
  title: string;
  text: string;
}

export interface MissionVariable {
  icon: IconName;
  title: string;
  description: string;
}

export interface TeamMember {
  number: string;
  name: string;
  role: string;
  bio: string;
  photo: string;
}

export interface DesignSystem {
  icon: IconName;
  title: string;
  text: string;
}

export interface PendingResult {
  title: string;
  text: string;
}

export interface GalleryItem {
  category: string;
  title: string;
  src: string | null;
  alt: string;
  featured?: boolean;
}

export interface Collaborator {
  name: string;
  contribution: string | null;
  logo: string | null;
  url: string | null;
}

export interface JourneyStage {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  text: string;
  extra: string;
  tags: string[];
  caption: string;
}

export interface SecondaryMission {
  title: string;
  paragraphs: string[];
}

export interface PageMeta {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogLocale: string;
}

export interface Messages {
  meta: PageMeta;
  metaCansat: PageMeta;

  navItems: NavItem[];
  researchSources: ResearchSource[];
  canSatSteps: CanSatStep[];
  missionVariables: MissionVariable[];
  secondaryMission: SecondaryMission;
  teamMembers: TeamMember[];
  designSystems: DesignSystem[];
  pendingResults: PendingResult[];
  galleryItems: GalleryItem[];
  collaborators: Collaborator[];

  home: {
    skipLink: string;
    heroEyebrow: string;
    heroTagline: string;
    heroCta: string;
    scrollCue: string;

    cansatEyebrow: string;
    cansatTitle: string;
    cansatDescription: string;
    definitionTag: string;
    definitionMono: string;
    definitionStatement: string;
    definitionParagraph: string;
    definitionMidaDt: string;
    definitionMidaDd: string;
    definitionEntornDt: string;
    definitionEntornDd: string;
    definitionFinalitatDt: string;
    definitionFinalitatDd: string;
    contextNote: string;
    sectionLinkLabel: string;
    sectionLinkTitle: string;
    missionTypesIntro: string;
    missionTypesTitle: string;
    primaryTag: string;
    primaryTitle: string;
    primaryText: string;
    secondaryTag: string;
    secondaryTitle: string;
    secondaryText: string;
    sourcesAriaLabel: string;
    sourcesLabel: string;
    sourcesDate: string;
    externalLinkSr: string;

    collaboratorsEyebrow: string;
    collaboratorsTitle: string;
    collaboratorsDescription: string;
    collaboratorPlaceholder: string;

    missionEyebrow: string;
    missionTitleLead: string;
    missionTitleAccent: string;
    missionDescription: string;
    missionObjectiveLabel: string;
    missionSecondaryLabel: string;
    missionIllustrationMono: string;
    missionIllustrationCaption: string;

    teamEyebrow: string;
    teamTitle: string;
    teamDescription: string;
    teamPhotoAlt: string;
    teamPhotoPlaceholder: string;

    designEyebrow: string;
    designTitle: string;
    designDescription: string;
    designImageMono: string;
    designImagePlaceholder: string;
    designImageCaption: string;
    designSystemPrefix: string;

    resultsEyebrow: string;
    resultsTitle: string;
    resultsDescription: string;
    resultsPending: string;
    resultsNoData: string;
    resultsNoDataText: string;
    resultsStatusMono: string;
    resultsRoadmapTag: string;
    resultsRoadmapNote: string;

    galleryEyebrow: string;
    galleryTitle: string;
    galleryDescription: string;
    galleryImagePending: string;
    galleryPendingAria: string;
    galleryMonoPrefix: string;

    contactEyebrow: string;
    contactTitle: string;
    contactText: string;
    contactPending: string;
    contactPendingHelp: string;

    footerTagline: string;
    footerSchoolLabel: string;
    footerSchoolSr: string;
    footerNavAria: string;
    footerCollaborators: string;
    footerEducational: string;
    footerBackToTop: string;
    footerInfoNote: string;
    footerInformative: string;
    footerSocialAria: string;
    footerSocialNewWindow: string;
  };

  cansat: {
    skipLink: string;
    headerBrandAria: string;
    headerLabel: string;
    headerNavAria: string;
    headerNavDefinicio: string;
    headerNavRecorregut: string;
    headerNavNota: string;
    headerBack: string;

    heroEyebrow: string;
    heroTitleLine1: string;
    heroTitleLine2: string;
    heroLeadLine1: string;
    heroLeadLine2: string;
    heroDescription: string;
    heroStart: string;
    heroBack: string;
    heroMetaAria: string;
    heroMeta1: string;
    heroMeta2: string;
    heroMeta3: string;

    definicioEyebrow: string;
    definicioTitle: string;
    definicioDescription: string;
    definitionTag: string;
    definitionMono: string;
    definitionStatement: string;
    definitionParagraph1: string;
    definitionParagraph2: string;
    definitionMidaDt: string;
    definitionMidaDd: string;
    definitionEntornDt: string;
    definitionEntornDd: string;
    definitionFinalitatDt: string;
    definitionFinalitatDd: string;
    definitionReferenciaDt: string;
    definitionReferenciaDd: string;
    projectCardTag: string;
    projectCardTitle: string;
    projectCardText: string;
    projectCardNote: string;
    projectCardLink: string;

    journeyEyebrow: string;
    journeyTitle: string;
    journeyDescription: string;
    journeyRailAria: string;
    journeyIllustrationMono: string;
    journeyTagsAria: string;

    notaEyebrow: string;
    notaTitle: string;
    notaDescription: string;
    noteCard1Tag: string;
    noteCard1Title: string;
    noteCard1Items: string[];
    noteCard2Tag: string;
    noteCard2Title: string;
    noteCard2Items: string[];
    pendingDesign: string;
    pendingDescent: string;
    pendingResults: string;
    sourcesAriaLabel: string;
    sourcesLabel: string;
    sourcesDate: string;
    externalLinkSr: string;

    ctaEyebrow: string;
    ctaTitle: string;
    ctaBack: string;
    ctaMission: string;

    footerCopyright: string;
    footerNavAria: string;
    footerMain: string;
    footerCanSat: string;
    footerContact: string;
    footerNote: string;

    journeyStages: JourneyStage[];
  };

  components: {
    langSwitcherAria: string;
    headerBrandAria: string;
    headerSchoolAria: string;
    headerNavAria: string;
    headerContact: string;
    headerMenuOpen: string;
    headerMenuClose: string;
    headerMobileNavAria: string;

    stageCompactHint: string;
    stageLoadingHint: string;
    stageShow3d: string;
    stageLoading: string;
    stageError: string;
    stageViewportAria: string;
    stageCaption: string;

    visualCoordinate: string;
    visualTitle: string;
    visualCaption: string;

    journeyDiagramLabels: string[];
    journeyFormatEnergy: string;
    journeyFormatSensors: string;
    journeyFormatRadio: string;
    journeyFormatVolume: string;
    journeyFormatSubsystems: string;
    journeyFormatNotOrbital: string;
    journeyVariablesLabel: string;
    journeySensorsBottom: string;
    journeyDescentCanSat: string;
    journeyDescentBottom: string;
    journeyDataLabel: string;
    journeyDataBottom: string;
    journeySensorRows: { code: string; label: string }[];
    journeyDataRows: { code: string; label: string }[];

    missionIllustrationAria: string;
    missionIllustrationCamera: string;
    missionIllustrationCapture: string;
    missionIllustrationReconstruction: string;
    missionIllustrationRunoff: string;
    missionIllustrationNote: string;
  };
}

const sensorRowsCa = [
  { code: "T", label: "TEMPERATURA" },
  { code: "P", label: "PRESSIÓ" },
  { code: "h", label: "ALTITUD" },
  { code: "GPS", label: "UBICACIÓ" },
];

const sensorRowsEs = [
  { code: "T", label: "TEMPERATURA" },
  { code: "P", label: "PRESIÓN" },
  { code: "h", label: "ALTITUD" },
  { code: "GPS", label: "UBICACIÓN" },
];

const dataRowsCa = [
  { code: "T", label: "TEMPERATURA" },
  { code: "P", label: "PRESSIÓ" },
  { code: "H", label: "ALTITUD" },
  { code: "GPS", label: "UBICACIÓ" },
];

const dataRowsEs = [
  { code: "T", label: "TEMPERATURA" },
  { code: "P", label: "PRESIÓN" },
  { code: "H", label: "ALTITUD" },
  { code: "GPS", label: "UBICACIÓN" },
];

const sensorRowsEn = [
  { code: "T", label: "TEMPERATURE" },
  { code: "P", label: "PRESSURE" },
  { code: "h", label: "ALTITUDE" },
  { code: "GPS", label: "LOCATION" },
];

const dataRowsEn = [
  { code: "T", label: "TEMPERATURE" },
  { code: "P", label: "PRESSURE" },
  { code: "H", label: "ALTITUDE" },
  { code: "GPS", label: "LOCATION" },
];

const ca: Messages = {
  meta: {
    title: "canceloni.grax — Projecte CanSat",
    description:
      "Descobreix canceloni.grax: el nostre projecte CanSat, les variables que mesurem i com funciona una missió a escala de llauna.",
    ogTitle: "canceloni.grax — Projecte CanSat",
    ogDescription:
      "Descobreix canceloni.grax: el nostre projecte CanSat, les variables que mesurem i com funciona una missió a escala de llauna.",
    ogLocale: "ca_ES",
  },
  metaCansat: {
    title: "Què és un CanSat? — canceloni.grax",
    description:
      "Pàgina educativa sobre què és un CanSat: el format de llauna, els sensors, el descens amb paracaigudes i les quatre variables confirmades del projecte canceloni.grax.",
    ogTitle: "Què és un CanSat? — canceloni.grax",
    ogDescription:
      "Un recorregut conceptual pel format de llauna, els sensors, el descens i les dades d'un CanSat. Il·lustracions conceptuals, sense dades inventades.",
    ogLocale: "ca_ES",
  },

  navItems: [
    { id: "inici", label: "Inici" },
    { id: "cansat", label: "Què és un CanSat" },
    { id: "missio", label: "Missió" },
    { id: "equip", label: "Equip" },
    { id: "disseny", label: "Disseny" },
    { id: "resultats", label: "Resultats" },
    { id: "galeria", label: "Galeria" },
    { id: "contacte", label: "Contacte" },
  ],

  researchSources: [
    {
      label: "ESA Education · CanSat 2026–2027",
      url: "https://education.esa.int/cansat_2026-2027_challenge_your_students_to_build_a_can-sized_satellite/",
    },
    {
      label: "ESERO Espanya · Desafiament CanSat",
      url: "https://esero.es/desafios/cansat/",
    },
    {
      label: "ESA Education · Missions primària i secundària",
      url: "https://education.esa.int/choose_your_mission/",
    },
  ],

  canSatSteps: [
    {
      number: "01",
      title: "Dissenyar i integrar",
      text: "Sensors, alimentació i comunicacions s’organitzen en un volum molt reduït.",
    },
    {
      number: "02",
      title: "Enlairar i alliberar",
      text: "En el format de l’ESA, un coet pot elevar-lo fins aproximadament 1 km; també es pot alliberar des d’un dron, una plataforma o un globus captiu.",
    },
    {
      number: "03",
      title: "Mesurar durant el descens",
      text: "El CanSat recull dades i duu a terme la missió mentre baixa de manera controlada.",
    },
    {
      number: "04",
      title: "Recuperar i analitzar",
      text: "Després de l’aterratge, l’equip recupera el dispositiu, analitza les dades i en treu conclusions.",
    },
  ],

  missionVariables: [
    {
      icon: "thermometer",
      title: "Temperatura",
      description: "Temperatura de l’aire durant la missió.",
    },
    {
      icon: "pressure",
      title: "Pressió",
      description: "Pressió atmosfèrica registrada pel CanSat.",
    },
    {
      icon: "altitude",
      title: "Altitud",
      description:
        "Alçada durant el recorregut, calculada a partir de la pressió atmosfèrica amb un altímetre baromètric.",
    },
    {
      icon: "location",
      title: "Ubicació",
      description:
        "Posició del CanSat, obtinguda amb un receptor GPS durant tot el descens.",
    },
  ],

  secondaryMission: {
    title: "Reconstrucció del terreny i estudi de l’escorrentia",
    paragraphs: [
      "Durant el descens, el nostre CanSat enregistrarà imatges del terreny amb una càmera orientada cap a terra. També recollirà dades de posició, altura i orientació per situar les imatges i conèixer les condicions en què s’han obtingut.",
      "Després del vol, combinarem les imatges mitjançant fotogrametria per crear un model tridimensional aproximat de la superfície. L’analitzarem per identificar zones baixes i possibles canals d’escorrentia, és a dir, els camins que podria seguir l’aigua de pluja. Finalment, compararem el model amb dades topogràfiques de referència per valorar-ne la precisió.",
      "Aquesta missió ens permetrà explorar com es poden utilitzar les imatges captades des de l’aire per estudiar el relleu i el moviment de l’aigua sobre el terreny.",
    ],
  },

  teamMembers: [
    {
      number: "01",
      name: "Aitor Rodriguez",
      role: "CTO · Cap tècnic",
      bio: "S’encarrega del programari i de l’electrònica del CanSat: microcontrolador, sensors i comunicacions. Li agrada convertir el codi en dades reals de vol.",
      photo: "/images/aitor-rodriguez.jpg",
    },
    {
      number: "02",
      name: "Youness Garrouj",
      role: "Cap d’estructura",
      bio: "Responsable de l’estructura i la protecció del CanSat: materials, disseny i resistència a l’impacte perquè tot arribi sa i estalvi a terra.",
      photo: "/images/youness-garrouj.jpg",
    },
    {
      number: "03",
      name: "Ilyass Atrar",
      role: "Cap de màrqueting · Enginyer de caiguda",
      bio: "Coordina la difusió i la imatge del projecte i estudia el sistema de descens perquè el CanSat caigui de manera controlada i estable.",
      photo: "/images/ilyass-atrar.jpg",
    },
  ],

  designSystems: [
    {
      icon: "structure",
      title: "Estructura i protecció",
      text: "[PENDENT: materials, dimensions, distribució interna i sistema de protecció].",
    },
    {
      icon: "chip",
      title: "Electrònica i sensors",
      text: "[PENDENT: microcontrolador, sensors, connexions i programari].",
    },
    {
      icon: "energy",
      title: "Energia i comunicacions",
      text: "[PENDENT: alimentació, autonomia, antena i sistema de comunicació].",
    },
    {
      icon: "parachute",
      title: "Descens i recuperació",
      text: "[PENDENT: sistema d’aterratge, proves i mètode de recuperació].",
    },
  ],

  pendingResults: [
    {
      title: "Dades de vol",
      text: "S’afegiran quan hi hagi dades reals verificades.",
    },
    {
      title: "Gràfiques i anàlisi",
      text: "Espai reservat per visualitzar i interpretar les mesures.",
    },
    {
      title: "Conclusions",
      text: "Reservat per explicar els aprenentatges i els resultats de la missió.",
    },
  ],

  galleryItems: [
    {
      category: "Equip",
      title: "[PENDENT: FOTO DE L’EQUIP]",
      src: null,
      alt: "",
      featured: true,
    },
    {
      category: "Disseny",
      title: "[PENDENT: IMATGE DEL DISSENY]",
      src: null,
      alt: "",
    },
    {
      category: "Procés",
      title: "[PENDENT: FOTO DEL MUNTATGE]",
      src: null,
      alt: "",
    },
    {
      category: "Proves",
      title: "[PENDENT: FOTO DE LES PROVES]",
      src: null,
      alt: "",
    },
    {
      category: "Llançament",
      title: "[PENDENT: FOTO DEL LLANÇAMENT]",
      src: null,
      alt: "",
      featured: true,
    },
    {
      category: "Missió",
      title: "[PENDENT: FOTO DE LA RECUPERACIÓ]",
      src: null,
      alt: "",
    },
  ],

  collaborators: [
    { name: "[PENDENT: NOM DE L’EMPRESA]", contribution: null, logo: null, url: null },
    { name: "[PENDENT: NOM DE L’EMPRESA]", contribution: null, logo: null, url: null },
    { name: "[PENDENT: NOM DE L’EMPRESA]", contribution: null, logo: null, url: null },
  ],

  home: {
    skipLink: "Salta al contingut principal",
    heroEyebrow: "Projecte CanSat · Ciència a escala",
    heroTagline: "Una missió a escala de llauna.",
    heroCta: "Explora la missió",
    scrollCue: "Descobreix el projecte",

    cansatEyebrow: "Context general · Fonts ESA i ESERO",
    cansatTitle: "Un satèl·lit simulat.\nUna experiència real.",
    cansatDescription:
      "Una porta d’entrada pràctica a la ciència i l’enginyeria espacial, amb una missió completa dins del volum i la forma d’una llauna de refresc.",
    definitionTag: "Definició",
    definitionMono: "CAN + SATÈL·LIT",
    definitionStatement: "No cal anar a l’òrbita per pensar com un equip espacial.",
    definitionParagraph:
      "Un CanSat reprodueix els sistemes essencials d’un satèl·lit —energia, sensors i comunicacions— en un format molt petit. L’equip s’encarrega del disseny, la integració, les proves i l’anàlisi de la missió.",
    definitionMidaDt: "Mida",
    definitionMidaDd: "Volum i forma d’una llauna",
    definitionEntornDt: "Entorn",
    definitionEntornDd: "Descens atmosfèric, no orbital",
    definitionFinalitatDt: "Finalitat",
    definitionFinalitatDd: "Experimentar i aprendre",
    contextNote:
      "L’altitud i el procediment exactes depenen de la convocatòria i de l’organització de cada llançament.",
    sectionLinkLabel: "Pàgina educativa",
    sectionLinkTitle: "Què és un CanSat? El recorregut complet",
    missionTypesIntro: "En el projecte educatiu de l’ESA",
    missionTypesTitle: "Dues missions,\nun mateix descens.",
    primaryTag: "Primària · Obligatòria",
    primaryTitle: "Mesurar i comunicar",
    primaryText:
      "Mesurar la temperatura i la pressió de l’aire i transmetre les dades per ràdio com a mínim una vegada per segon durant el descens.",
    secondaryTag: "Secundària · Oberta",
    secondaryTitle: "Proposar un experiment",
    secondaryText:
      "Cada equip defineix una missió pròpia amb valor científic, tecnològic o innovador: noves mesures, una demostració tècnica o una altra idea viable.",
    sourcesAriaLabel: "Fonts de la informació general",
    sourcesLabel: "Fonts contrastades",
    sourcesDate: "Consulta · 10.12.2026",
    externalLinkSr: " (s’obre en una finestra nova)",

    collaboratorsEyebrow: "XARXA DE SUPORT",
    collaboratorsTitle: "Estació de Terra",
    collaboratorsDescription: "Empreses i institucions que donen suport a canceloni.grax.",
    collaboratorPlaceholder: "Espai reservat per al logotip",

    missionEyebrow: "El nostre projecte · Dades confirmades",
    missionTitleLead: "Quatre variables.",
    missionTitleAccent: "Una missió per descobrir.",
    missionDescription:
      "El nostre CanSat recull temperatura, pressió, altitud i ubicació. A aquestes quatre variables primàries s’hi afegeix una missió secundària pròpia: reconstruir el relleu del terreny i localitzar possibles rutes d’escorrentia.",
    missionObjectiveLabel: "Objectiu de missió",
    missionSecondaryLabel: "Missió secundària",
    missionIllustrationMono: "Il·lustració conceptual",
    missionIllustrationCaption:
      "Procés en tres passos: captura d’imatges durant el descens, reconstrucció del relleu per fotogrametria i localització de possibles rutes d’escorrentia.",

    teamEyebrow: "El nostre projecte · Equip",
    teamTitle: "Les persones darrere\nde cada petit gran pas.",
    teamDescription:
      "Aquest espai presenta qui som i com repartim les tasques dins l’equip.",
    teamPhotoAlt: "Fotografia de {name}",
    teamPhotoPlaceholder: "Espai per a una foto",

    designEyebrow: "El nostre projecte · Disseny",
    designTitle: "Enginyeria,\npeça a peça.",
    designDescription:
      "Una guia de contingut per explicar el prototip quan el disseny estigui documentat. Les categories no descriuen encara cap solució tècnica confirmada.",
    designImageMono: "IMATGE 01 · PENDENT",
    designImagePlaceholder: "[AFEGIU UNA VISTA EXPLOTADA O UNA FOTO DEL PROTOTIP]",
    designImageCaption:
      "Imatge pendent · Afegiu una llegenda amb la vista i els elements que s’hi mostren.",
    designSystemPrefix: "Sistema {n}",

    resultsEyebrow: "El nostre projecte · Resultats",
    resultsTitle: "Primer, la missió.\nDesprés, les conclusions.",
    resultsDescription:
      "Els resultats estan pendents. No publiquem xifres, gràfiques ni telemetria fins que disposem de dades reals i verificades.",
    resultsPending: "Resultats pendents",
    resultsNoData: "Sense dades publicades",
    resultsNoDataText:
      "Quan existeixin resultats, aquí hi trobareu les dades, la metodologia d’anàlisi i les conclusions de l’equip.",
    resultsStatusMono: "ESTAT / PENDENT DE RESULTATS",
    resultsRoadmapTag: "Pendent",
    resultsRoadmapNote: "Cap valor d’aquesta secció és una simulació de telemetria.",

    galleryEyebrow: "El nostre projecte · Galeria",
    galleryTitle: "La missió,\ntambé en imatges.",
    galleryDescription:
      "Un espai per documentar el treball de l’equip, l’evolució del disseny i el llançament. Totes les imatges són pendents d’afegir.",
    galleryImagePending: "Imatge pendent",
    galleryPendingAria: "Imatge pendent: {category}",
    galleryMonoPrefix: "GAL / {n}",

    contactEyebrow: "07 · Contacte",
    contactTitle: "Vols saber-ne més?\nParlem.",
    contactText:
      "Per qualsevol pregunta sobre canceloni.grax, aquest serà el nostre punt de contacte.",
    contactPending: "[PENDENT: CORREU DE CONTACTE]",
    contactPendingHelp:
      "Per activar el correu, substituïu el valor de contactEmail a src/content.ts.",

    footerTagline: "Ciència i tecnologia a escala de llauna.",
    footerSchoolLabel: "Centre educatiu",
    footerSchoolSr: "(S’obre en una finestra nova)",
    footerNavAria: "Navegació del peu de pàgina",
    footerCollaborators: "Col·laboradors",
    footerEducational: "Pàgina educativa",
    footerBackToTop: "Torna a l’inici",
    footerInfoNote:
      "Informació general basada en fonts de l’ESA i ESERO Espanya · Consulta: desembre de 2026.",
    footerInformative: "Versió informativa · Sense telemetria en viu",
    footerSocialAria: "Xarxes socials",
    footerSocialNewWindow: "(S’obre en una finestra nova)",
  },

  cansat: {
    skipLink: "Salta al contingut principal",
    headerBrandAria: "canceloni.grax, torna a la pàgina principal",
    headerLabel: "Pàgina educativa",
    headerNavAria: "Navegació de la pàgina",
    headerNavDefinicio: "Definició",
    headerNavRecorregut: "Recorregut",
    headerNavNota: "Nota editorial",
    headerBack: "Torna a l’inici",

    heroEyebrow: "Pàgina educativa · Context general",
    heroTitleLine1: "Què és",
    heroTitleLine2: "un CanSat?",
    heroLeadLine1: "Un satèl·lit en miniatura.",
    heroLeadLine2: "Una missió que cap en una llauna.",
    heroDescription:
      "Aquesta guia explica, sense tecnicismes, com funciona un CanSat: el format, els sensors, el descens i les dades. Un recorregut conceptual per entendre el projecte abans de mirar-lo de prop.",
    heroStart: "Comença el recorregut",
    heroBack: "Torna a l’inici",
    heroMetaAria: "Característiques de la pàgina",
    heroMeta1: "Format de llauna",
    heroMeta2: "Descens atmosfèric",
    heroMeta3: "Il·lustracions conceptuals",

    definicioEyebrow: "Definició · Fonts ESA i ESERO",
    definicioTitle: "Un satèl·lit simulat.\nUna experiència real.",
    definicioDescription:
      "Un CanSat reprodueix els sistemes essencials d’un satèl·lit en un format molt petit. L’equip el dissenya, l’integra, el prova i n’analitza les dades.",
    definitionTag: "Definició",
    definitionMono: "CAN + SATÈL·LIT",
    definitionStatement: "Una llauna no és una òrbita.",
    definitionParagraph1:
      "Un CanSat és una simulació d’un satèl·lit real, integrada dins del volum i la forma d’una llauna de refresc. No es posa en òrbita: es llança, pren mesures durant el descens i s’analitza després del vol.",
    definitionParagraph2:
      "El repte consisteix a integrar-hi alimentació, sensors i comunicacions, fer-lo funcionar durant la missió i recuperar-lo per estudiar les dades.",
    definitionMidaDt: "Mida",
    definitionMidaDd: "Volum i forma d’una llauna",
    definitionEntornDt: "Entorn",
    definitionEntornDd: "Descens atmosfèric, no orbital",
    definitionFinalitatDt: "Finalitat",
    definitionFinalitatDd: "Experimentar, mesurar i aprendre",
    definitionReferenciaDt: "Referència",
    definitionReferenciaDd: "Repte educatiu de l’ESA i ESERO",
    projectCardTag: "El nostre projecte",
    projectCardTitle: "Quatre variables confirmades",
    projectCardText:
      "De moment, el CanSat de canceloni.grax recull aquestes quatre variables. No hi ha resultats ni valors publicats.",
    projectCardNote:
      "El disseny, el sistema de descens i els resultats encara estan pendents de documentar.",
    projectCardLink: "Veure la missió del projecte",

    journeyEyebrow: "Recorregut · Il·lustracions conceptuals",
    journeyTitle: "Del format de llauna\na les dades.",
    journeyDescription:
      "Quatre estacions per entendre com funciona un CanSat. Els esquemes són dibuixos conceptuals: no són fotografies ni representen el disseny real del nostre prototip.",
    journeyRailAria: "Etapes del recorregut",
    journeyIllustrationMono: "Il·lustració conceptual / {n}",
    journeyTagsAria: "Conceptes clau",

    notaEyebrow: "Nota editorial · Transparència",
    notaTitle: "Què és real\ni què és conceptual.",
    notaDescription:
      "Aquesta pàgina combina informació general contrastada amb il·lustracions creades per explicar conceptes. No publica mesures, xifres ni resultats del projecte.",
    noteCard1Tag: "Informació contrastada",
    noteCard1Title: "Amb fonts",
    noteCard1Items: [
      "Definició general, fases i format del repte: ESA Education i ESERO Espanya.",
      "Subsistemes essencials: alimentació, sensors i comunicacions.",
      "Missió primària de l’ESA: temperatura i pressió transmeses per ràdio almenys una vegada per segon durant el descens.",
      "Variables del nostre projecte: temperatura, pressió, altitud i ubicació, confirmades per l’equip.",
    ],
    noteCard2Tag: "Il·lustracions conceptuals",
    noteCard2Title: "Dibuixos, no fotografies",
    noteCard2Items: [
      "Tots els esquemes d’aquesta pàgina són dibuixos vectorials creats per a la web.",
      "No són fotografies, renders del prototip ni captures de telemetria.",
      "No mostren mesures, dimensions ni components reals del nostre CanSat.",
      "El disseny, el sistema de descens i els resultats encara estan pendents.",
    ],
    pendingDesign: "Disseny tècnic · Pendent",
    pendingDescent: "Sistema de descens · Pendent",
    pendingResults: "Resultats i mesures · Pendents",
    sourcesAriaLabel: "Fonts de la informació general",
    sourcesLabel: "Fonts contrastades",
    sourcesDate: "Consulta · 10.12.2026",
    externalLinkSr: " (s’obre en una finestra nova)",

    ctaEyebrow: "Torna al projecte",
    ctaTitle: "La missió continua\na la pàgina principal.",
    ctaBack: "Torna a l’inici",
    ctaMission: "Veure la missió",

    footerCopyright: "© {year} canceloni.grax · Pàgina educativa",
    footerNavAria: "Enllaços de la pàgina educativa",
    footerMain: "Pàgina principal",
    footerCanSat: "Projecte CanSat",
    footerContact: "Contacte",
    footerNote: "Il·lustracions conceptuals · Sense dades reals",

    journeyStages: [
      {
        id: "format",
        index: "01",
        eyebrow: "El format",
        title: "Una llauna amb sistemes de satèl·lit.",
        text: "El CanSat ocupa el volum i la forma d’una llauna de refresc. A dins s’hi integren els subsistemes essencials —alimentació, sensors i comunicacions— perquè el conjunt pugui funcionar durant el vol.",
        extra: "No és un satèl·lit orbital: és una simulació educativa que es llança i baixa per l’atmosfera.",
        tags: ["Volum de llauna", "Alimentació · sensors · comunicacions"],
        caption:
          "Esquema conceptual del volum de llauna i els seus subsistemes. No mostra mesures ni components reals.",
      },
      {
        id: "sensors",
        index: "02",
        eyebrow: "Els sensors",
        title: "Sensors per llegir l’entorn.",
        text: "Durant el descens, el CanSat recull dades del seu entorn. En el nostre projecte, les variables confirmades són temperatura, pressió, altitud i ubicació.",
        extra: "Els sensors i el disseny tècnic concret encara s’han de documentar; aquesta pàgina no els inventa.",
        tags: ["Temperatura", "Pressió", "Altitud", "Ubicació"],
        caption:
          "Il·lustració conceptual de les quatre variables confirmades. No representa sensors ni connexions reals.",
      },
      {
        id: "descens",
        index: "03",
        eyebrow: "El descens",
        title: "Un descens controlat.",
        text: "Després de l’alliberament, el CanSat inicia el descens. Un paracaigudes pot frenar la caiguda i aportar estabilitat mentre es prenen les mesures.",
        extra: "En el format educatiu de l’ESA, es pot enlairar amb un coet fins a prop d’un quilòmetre o alliberar des d’una plataforma, un dron o un globus captiu. Les condicions depenen de cada convocatòria.",
        tags: ["Descens atmosfèric", "Recuperació"],
        caption:
          "Il·lustració conceptual del descens amb paracaigudes. No és una fotografia ni representa el nostre disseny.",
      },
      {
        id: "dades",
        index: "04",
        eyebrow: "Les dades",
        title: "Dades per entendre el vol.",
        text: "Les mesures es poden transmetre per ràdio i analitzar després del vol per extreure’n conclusions. Al nostre projecte, les dades corresponen a les quatre variables confirmades.",
        extra: "Encara no hi ha resultats ni valors publicats. Aquesta pàgina no mostra xifres, gràfiques ni telemetria simulada.",
        tags: ["Transmissió per ràdio", "Anàlisi posterior", "Sense resultats publicats"],
        caption:
          "Il·lustració conceptual del registre de dades. Les caselles buides indiquen que encara no hi ha valors publicats.",
      },
    ],
  },

  components: {
    langSwitcherAria: "Selector d’idioma",
    headerBrandAria: "canceloni.grax, torna a l’inici",
    headerSchoolAria: "Institut Escola Pallerola",
    headerNavAria: "Navegació principal",
    headerContact: "Parlem",
    headerMenuOpen: "Obre el menú",
    headerMenuClose: "Tanca el menú",
    headerMobileNavAria: "Navegació mòbil",

    stageCompactHint:
      "Alternativa estàtica. El model 3D només es carrega si el demanes.",
    stageLoadingHint:
      "S'està preparant el model 3D. Mentrestant es mostra la il·lustració estàtica.",
    stageShow3d: "Mostra el model 3D",
    stageLoading: "S'està carregant el model…",
    stageError:
      "El model 3D no s'ha pogut carregar. Es manté la il·lustració estàtica.",
    stageViewportAria:
      "Model conceptual del CanSat. No és una representació tècnica del prototip.",
    stageCaption: "Il·lustració conceptual · No representa el disseny tècnic del prototip",

    visualCoordinate: "CIÈNCIA A ESCALA",
    visualTitle: "Il·lustració conceptual d’un CanSat amb paracaigudes",
    visualCaption: "Il·lustració conceptual · No representa el disseny tècnic del prototip",

    journeyDiagramLabels: [
      "Esquema conceptual del volum de llauna i els subsistemes essencials.",
      "Esquema conceptual de les quatre variables confirmades del projecte.",
      "Esquema conceptual del descens amb paracaigudes.",
      "Esquema conceptual de les quatre variables registrades, sense valors.",
    ],
    journeyFormatEnergy: "ENERGIA",
    journeyFormatSensors: "SENSORS",
    journeyFormatRadio: "RÀDIO",
    journeyFormatVolume: "VOLUM DE LLAUNA",
    journeyFormatSubsystems: "SUBSISTEMES",
    journeyFormatNotOrbital: "NO ÉS UN SATÈL·LIT ORBITAL",
    journeyVariablesLabel: "VARIABLES CONFIRMADES",
    journeySensorsBottom: "LECTURA CONCEPTUAL DE L’ENTORN",
    journeyDescentCanSat: "CANSAT",
    journeyDescentBottom: "MESURA DURANT EL DESCENS",
    journeyDataLabel: "4 VARIABLES CONFIRMADES",
    journeyDataBottom: "SENSE VALORS PUBLICATS",
    journeySensorRows: sensorRowsCa,
    journeyDataRows: dataRowsCa,

    missionIllustrationAria:
      "Il·lustració conceptual de la missió secundària: captura d’imatges, reconstrucció del relleu i possibles rutes d’escorrentia.",
    missionIllustrationCamera: "càmera",
    missionIllustrationCapture: "Captura d’imatges",
    missionIllustrationReconstruction: "Reconstrucció del relleu",
    missionIllustrationRunoff: "Possibles rutes per a inundacions",
    missionIllustrationNote: "Il·lustració conceptual",
  },
};

const es: Messages = {
  meta: {
    title: "canceloni.grax — Proyecto CanSat",
    description:
      "Descubre canceloni.grax: nuestro proyecto CanSat, las variables que medimos y cómo funciona una misión a escala de lata.",
    ogTitle: "canceloni.grax — Proyecto CanSat",
    ogDescription:
      "Descubre canceloni.grax: nuestro proyecto CanSat, las variables que medimos y cómo funciona una misión a escala de lata.",
    ogLocale: "es_ES",
  },
  metaCansat: {
    title: "Qué es un CanSat? — canceloni.grax",
    description:
      "Página educativa sobre qué es un CanSat: el formato de lata, los sensores, el descenso con paracaídas y las cuatro variables confirmadas del proyecto canceloni.grax.",
    ogTitle: "Qué es un CanSat? — canceloni.grax",
    ogDescription:
      "Un recorrido conceptual por el formato de lata, los sensores, el descenso y los datos de un CanSat. Ilustraciones conceptuales, sin datos inventados.",
    ogLocale: "es_ES",
  },

  navItems: [
    { id: "inici", label: "Inicio" },
    { id: "cansat", label: "Qué es un CanSat" },
    { id: "missio", label: "Misión" },
    { id: "equip", label: "Equipo" },
    { id: "disseny", label: "Diseño" },
    { id: "resultats", label: "Resultados" },
    { id: "galeria", label: "Galería" },
    { id: "contacte", label: "Contacto" },
  ],

  researchSources: [
    {
      label: "ESA Education · CanSat 2026–2027",
      url: "https://education.esa.int/cansat_2026-2027_challenge_your_students_to_build_a_can-sized_satellite/",
    },
    {
      label: "ESERO España · Desafío CanSat",
      url: "https://esero.es/desafios/cansat/",
    },
    {
      label: "ESA Education · Misiones primaria y secundaria",
      url: "https://education.esa.int/choose_your_mission/",
    },
  ],

  canSatSteps: [
    {
      number: "01",
      title: "Diseñar e integrar",
      text: "Sensores, alimentación y comunicaciones se organizan en un volumen muy reducido.",
    },
    {
      number: "02",
      title: "Despegar y liberar",
      text: "En el formato de la ESA, un cohete puede elevarlo hasta aproximadamente 1 km; también puede liberarse desde un dron, una plataforma o un globo cautivo.",
    },
    {
      number: "03",
      title: "Medir durante el descenso",
      text: "El CanSat recoge datos y lleva a cabo la misión mientras desciende de forma controlada.",
    },
    {
      number: "04",
      title: "Recuperar y analizar",
      text: "Después del aterrizaje, el equipo recupera el dispositivo, analiza los datos y extrae conclusiones.",
    },
  ],

  missionVariables: [
    {
      icon: "thermometer",
      title: "Temperatura",
      description: "Temperatura del aire durante la misión.",
    },
    {
      icon: "pressure",
      title: "Presión",
      description: "Presión atmosférica registrada por el CanSat.",
    },
    {
      icon: "altitude",
      title: "Altitud",
      description:
        "Altura durante el recorrido, calculada a partir de la presión atmosférica con un altímetro barométrico.",
    },
    {
      icon: "location",
      title: "Ubicación",
      description:
        "Posición del CanSat, obtenida con un receptor GPS durante todo el descenso.",
    },
  ],

  secondaryMission: {
    title: "Reconstrucción del terreno y estudio de la escorrentía",
    paragraphs: [
      "Durante el descenso, nuestro CanSat registrará imágenes del terreno con una cámara orientada hacia el suelo. También recogerá datos de posición, altura y orientación para situar las imágenes y conocer las condiciones en las que se han obtenido.",
      "Después del vuelo, combinaremos las imágenes mediante fotogrametría para crear un modelo tridimensional aproximado de la superficie. Lo analizaremos para identificar zonas bajas y posibles canales de escorrentía, es decir, los caminos que podría seguir el agua de lluvia. Finalmente, compararemos el modelo con datos topográficos de referencia para valorar su precisión.",
      "Esta misión nos permitirá explorar cómo se pueden utilizar las imágenes captadas desde el aire para estudiar el relieve y el movimiento del agua sobre el terreno.",
    ],
  },

  teamMembers: [
    {
      number: "01",
      name: "Aitor Rodriguez",
      role: "CTO · Jefe técnico",
      bio: "Se encarga del software y de la electrónica del CanSat: microcontrolador, sensores y comunicaciones. Le gusta convertir el código en datos reales de vuelo.",
      photo: "/images/aitor-rodriguez.jpg",
    },
    {
      number: "02",
      name: "Youness Garrouj",
      role: "Jefe de estructura",
      bio: "Responsable de la estructura y la protección del CanSat: materiales, diseño y resistencia al impacto para que todo llegue sano y salvo al suelo.",
      photo: "/images/youness-garrouj.jpg",
    },
    {
      number: "03",
      name: "Ilyass Atrar",
      role: "Jefe de marketing · Ingeniero de caída",
      bio: "Coordina la difusión y la imagen del proyecto y estudia el sistema de descenso para que el CanSat caiga de forma controlada y estable.",
      photo: "/images/ilyass-atrar.jpg",
    },
  ],

  designSystems: [
    {
      icon: "structure",
      title: "Estructura y protección",
      text: "[PENDIENTE: materiales, dimensiones, distribución interna y sistema de protección].",
    },
    {
      icon: "chip",
      title: "Electrónica y sensores",
      text: "[PENDIENTE: microcontrolador, sensores, conexiones y software].",
    },
    {
      icon: "energy",
      title: "Energía y comunicaciones",
      text: "[PENDIENTE: alimentación, autonomía, antena y sistema de comunicación].",
    },
    {
      icon: "parachute",
      title: "Descenso y recuperación",
      text: "[PENDIENTE: sistema de aterrizaje, pruebas y método de recuperación].",
    },
  ],

  pendingResults: [
    {
      title: "Datos de vuelo",
      text: "Se añadirán cuando haya datos reales verificados.",
    },
    {
      title: "Gráficas y análisis",
      text: "Espacio reservado para visualizar e interpretar las mediciones.",
    },
    {
      title: "Conclusiones",
      text: "Reservado para explicar los aprendizajes y los resultados de la misión.",
    },
  ],

  galleryItems: [
    {
      category: "Equipo",
      title: "[PENDIENTE: FOTO DEL EQUIPO]",
      src: null,
      alt: "",
      featured: true,
    },
    {
      category: "Diseño",
      title: "[PENDIENTE: IMAGEN DEL DISEÑO]",
      src: null,
      alt: "",
    },
    {
      category: "Proceso",
      title: "[PENDIENTE: FOTO DEL MONTAJE]",
      src: null,
      alt: "",
    },
    {
      category: "Pruebas",
      title: "[PENDIENTE: FOTO DE LAS PRUEBAS]",
      src: null,
      alt: "",
    },
    {
      category: "Lanzamiento",
      title: "[PENDIENTE: FOTO DEL LANZAMIENTO]",
      src: null,
      alt: "",
      featured: true,
    },
    {
      category: "Misión",
      title: "[PENDIENTE: FOTO DE LA RECUPERACIÓN]",
      src: null,
      alt: "",
    },
  ],

  collaborators: [
    { name: "[PENDIENTE: NOMBRE DE LA EMPRESA]", contribution: null, logo: null, url: null },
    { name: "[PENDIENTE: NOMBRE DE LA EMPRESA]", contribution: null, logo: null, url: null },
    { name: "[PENDIENTE: NOMBRE DE LA EMPRESA]", contribution: null, logo: null, url: null },
  ],

  home: {
    skipLink: "Saltar al contenido principal",
    heroEyebrow: "Proyecto CanSat · Ciencia a escala",
    heroTagline: "Una misión a escala de lata.",
    heroCta: "Explora la misión",
    scrollCue: "Descubre el proyecto",

    cansatEyebrow: "Contexto general · Fuentes ESA y ESERO",
    cansatTitle: "Un satélite simulado.\nUna experiencia real.",
    cansatDescription:
      "Una puerta de entrada práctica a la ciencia y la ingeniería espacial, con una misión completa dentro del volumen y la forma de una lata de refresco.",
    definitionTag: "Definición",
    definitionMono: "CAN + SATÉLITE",
    definitionStatement: "No hace falta ir a la órbita para pensar como un equipo espacial.",
    definitionParagraph:
      "Un CanSat reproduce los sistemas esenciales de un satélite —energía, sensores y comunicaciones— en un formato muy pequeño. El equipo se encarga del diseño, la integración, las pruebas y el análisis de la misión.",
    definitionMidaDt: "Tamaño",
    definitionMidaDd: "Volumen y forma de una lata",
    definitionEntornDt: "Entorno",
    definitionEntornDd: "Descenso atmosférico, no orbital",
    definitionFinalitatDt: "Finalidad",
    definitionFinalitatDd: "Experimentar y aprender",
    contextNote:
      "La altitud y el procedimiento exactos dependen de la convocatoria y de la organización de cada lanzamiento.",
    sectionLinkLabel: "Página educativa",
    sectionLinkTitle: "¿Qué es un CanSat? El recorrido completo",
    missionTypesIntro: "En el proyecto educativo de la ESA",
    missionTypesTitle: "Dos misiones,\nun mismo descenso.",
    primaryTag: "Primaria · Obligatoria",
    primaryTitle: "Medir y comunicar",
    primaryText:
      "Medir la temperatura y la presión del aire y transmitir los datos por radio al menos una vez por segundo durante el descenso.",
    secondaryTag: "Secundaria · Abierta",
    secondaryTitle: "Proponer un experimento",
    secondaryText:
      "Cada equipo define una misión propia con valor científico, tecnológico o innovador: nuevas mediciones, una demostración técnica u otra idea viable.",
    sourcesAriaLabel: "Fuentes de la información general",
    sourcesLabel: "Fuentes contrastadas",
    sourcesDate: "Consulta · 10.12.2026",
    externalLinkSr: " (se abre en una ventana nueva)",

    collaboratorsEyebrow: "RED DE APOYO",
    collaboratorsTitle: "Estación de Tierra",
    collaboratorsDescription: "Empresas e instituciones que apoyan a canceloni.grax.",
    collaboratorPlaceholder: "Espacio reservado para el logotipo",

    missionEyebrow: "Nuestro proyecto · Datos confirmados",
    missionTitleLead: "Cuatro variables.",
    missionTitleAccent: "Una misión por descubrir.",
    missionDescription:
      "Nuestro CanSat recoge temperatura, presión, altitud y ubicación. A estas cuatro variables primarias se suma una misión secundaria propia: reconstruir el relieve del terreno y localizar posibles rutas de escorrentía.",
    missionObjectiveLabel: "Objetivo de misión",
    missionSecondaryLabel: "Misión secundaria",
    missionIllustrationMono: "Ilustración conceptual",
    missionIllustrationCaption:
      "Proceso en tres pasos: captura de imágenes durante el descenso, reconstrucción del relieve por fotogrametría y localización de posibles rutas de escorrentía.",

    teamEyebrow: "Nuestro proyecto · Equipo",
    teamTitle: "Las personas detrás\nde cada pequeño gran paso.",
    teamDescription:
      "Este espacio presenta quiénes somos y cómo repartimos las tareas dentro del equipo.",
    teamPhotoAlt: "Fotografía de {name}",
    teamPhotoPlaceholder: "Espacio para una foto",

    designEyebrow: "Nuestro proyecto · Diseño",
    designTitle: "Ingeniería,\npieza a pieza.",
    designDescription:
      "Una guía de contenido para explicar el prototipo cuando el diseño esté documentado. Las categorías no describen todavía ninguna solución técnica confirmada.",
    designImageMono: "IMAGEN 01 · PENDIENTE",
    designImagePlaceholder: "[AÑADE UNA VISTA EXPLOTADA O UNA FOTO DEL PROTOTIPO]",
    designImageCaption:
      "Imagen pendiente · Añade una leyenda con la vista y los elementos que se muestran.",
    designSystemPrefix: "Sistema {n}",

    resultsEyebrow: "Nuestro proyecto · Resultados",
    resultsTitle: "Primero, la misión.\nDespués, las conclusiones.",
    resultsDescription:
      "Los resultados están pendientes. No publicamos cifras, gráficas ni telemetría hasta que dispongamos de datos reales y verificados.",
    resultsPending: "Resultados pendientes",
    resultsNoData: "Sin datos publicados",
    resultsNoDataText:
      "Cuando existan resultados, aquí encontrarás los datos, la metodología de análisis y las conclusiones del equipo.",
    resultsStatusMono: "ESTADO / PENDIENTE DE RESULTADOS",
    resultsRoadmapTag: "Pendiente",
    resultsRoadmapNote: "Ningún valor de esta sección es una simulación de telemetría.",

    galleryEyebrow: "Nuestro proyecto · Galería",
    galleryTitle: "La misión,\ntambién en imágenes.",
    galleryDescription:
      "Un espacio para documentar el trabajo del equipo, la evolución del diseño y el lanzamiento. Todas las imágenes están pendientes de añadir.",
    galleryImagePending: "Imagen pendiente",
    galleryPendingAria: "Imagen pendiente: {category}",
    galleryMonoPrefix: "GAL / {n}",

    contactEyebrow: "07 · Contacto",
    contactTitle: "¿Quieres saber más?\nHablemos.",
    contactText:
      "Para cualquier pregunta sobre canceloni.grax, este será nuestro punto de contacto.",
    contactPending: "[PENDIENTE: CORREO DE CONTACTO]",
    contactPendingHelp:
      "Para activar el correo, sustituye el valor de contactEmail en src/content.ts.",

    footerTagline: "Ciencia y tecnología a escala de lata.",
    footerSchoolLabel: "Centro educativo",
    footerSchoolSr: "(Se abre en una ventana nueva)",
    footerNavAria: "Navegación del pie de página",
    footerCollaborators: "Colaboradores",
    footerEducational: "Página educativa",
    footerBackToTop: "Volver al inicio",
    footerInfoNote:
      "Información general basada en fuentes de la ESA y ESERO España · Consulta: diciembre de 2026.",
    footerInformative: "Versión informativa · Sin telemetría en vivo",
    footerSocialAria: "Redes sociales",
    footerSocialNewWindow: "(Se abre en una ventana nueva)",
  },

  cansat: {
    skipLink: "Saltar al contenido principal",
    headerBrandAria: "canceloni.grax, volver a la página principal",
    headerLabel: "Página educativa",
    headerNavAria: "Navegación de la página",
    headerNavDefinicio: "Definición",
    headerNavRecorregut: "Recorrido",
    headerNavNota: "Nota editorial",
    headerBack: "Volver al inicio",

    heroEyebrow: "Página educativa · Contexto general",
    heroTitleLine1: "Qué es",
    heroTitleLine2: "un CanSat?",
    heroLeadLine1: "Un satélite en miniatura.",
    heroLeadLine2: "Una misión que cabe en una lata.",
    heroDescription:
      "Esta guía explica, sin tecnicismos, cómo funciona un CanSat: el formato, los sensores, el descenso y los datos. Un recorrido conceptual para entender el proyecto antes de mirarlo de cerca.",
    heroStart: "Comienza el recorrido",
    heroBack: "Volver al inicio",
    heroMetaAria: "Características de la página",
    heroMeta1: "Formato de lata",
    heroMeta2: "Descenso atmosférico",
    heroMeta3: "Ilustraciones conceptuales",

    definicioEyebrow: "Definición · Fuentes ESA y ESERO",
    definicioTitle: "Un satélite simulado.\nUna experiencia real.",
    definicioDescription:
      "Un CanSat reproduce los sistemas esenciales de un satélite en un formato muy pequeño. El equipo lo diseña, lo integra, lo prueba y analiza sus datos.",
    definitionTag: "Definición",
    definitionMono: "CAN + SATÉLITE",
    definitionStatement: "Una lata no es una órbita.",
    definitionParagraph1:
      "Un CanSat es una simulación de un satélite real, integrada dentro del volumen y la forma de una lata de refresco. No se pone en órbita: se lanza, toma medidas durante el descenso y se analiza después del vuelo.",
    definitionParagraph2:
      "El reto consiste en integrar alimentación, sensores y comunicaciones, hacerlo funcionar durante la misión y recuperarlo para estudiar los datos.",
    definitionMidaDt: "Tamaño",
    definitionMidaDd: "Volumen y forma de una lata",
    definitionEntornDt: "Entorno",
    definitionEntornDd: "Descenso atmosférico, no orbital",
    definitionFinalitatDt: "Finalidad",
    definitionFinalitatDd: "Experimentar, medir y aprender",
    definitionReferenciaDt: "Referencia",
    definitionReferenciaDd: "Reto educativo de la ESA y ESERO",
    projectCardTag: "Nuestro proyecto",
    projectCardTitle: "Cuatro variables confirmadas",
    projectCardText:
      "Por el momento, el CanSat de canceloni.grax recoge estas cuatro variables. No hay resultados ni valores publicados.",
    projectCardNote:
      "El diseño, el sistema de descenso y los resultados todavía están pendientes de documentar.",
    projectCardLink: "Ver la misión del proyecto",

    journeyEyebrow: "Recorrido · Ilustraciones conceptuales",
    journeyTitle: "Del formato de lata\na los datos.",
    journeyDescription:
      "Cuatro estaciones para entender cómo funciona un CanSat. Los esquemas son dibujos conceptuales: no son fotografías ni representan el diseño real de nuestro prototipo.",
    journeyRailAria: "Etapas del recorrido",
    journeyIllustrationMono: "Ilustración conceptual / {n}",
    journeyTagsAria: "Conceptos clave",

    notaEyebrow: "Nota editorial · Transparencia",
    notaTitle: "Qué es real\ny qué es conceptual.",
    notaDescription:
      "Esta página combina información general contrastada con ilustraciones creadas para explicar conceptos. No publica medidas, cifras ni resultados del proyecto.",
    noteCard1Tag: "Información contrastada",
    noteCard1Title: "Con fuentes",
    noteCard1Items: [
      "Definición general, fases y formato del reto: ESA Education y ESERO España.",
      "Subsistemas esenciales: alimentación, sensores y comunicaciones.",
      "Misión primaria de la ESA: temperatura y presión transmitidas por radio al menos una vez por segundo durante el descenso.",
      "Variables de nuestro proyecto: temperatura, presión, altitud y ubicación, confirmadas por el equipo.",
    ],
    noteCard2Tag: "Ilustraciones conceptuales",
    noteCard2Title: "Dibujos, no fotografías",
    noteCard2Items: [
      "Todos los esquemas de esta página son dibujos vectoriales creados para la web.",
      "No son fotografías, renders del prototipo ni capturas de telemetría.",
      "No muestran medidas, dimensiones ni componentes reales de nuestro CanSat.",
      "El diseño, el sistema de descenso y los resultados todavía están pendientes.",
    ],
    pendingDesign: "Diseño técnico · Pendiente",
    pendingDescent: "Sistema de descenso · Pendiente",
    pendingResults: "Resultados y medidas · Pendientes",
    sourcesAriaLabel: "Fuentes de la información general",
    sourcesLabel: "Fuentes contrastadas",
    sourcesDate: "Consulta · 10.12.2026",
    externalLinkSr: " (se abre en una ventana nueva)",

    ctaEyebrow: "Vuelve al proyecto",
    ctaTitle: "La misión continúa\nen la página principal.",
    ctaBack: "Volver al inicio",
    ctaMission: "Ver la misión",

    footerCopyright: "© {year} canceloni.grax · Página educativa",
    footerNavAria: "Enlaces de la página educativa",
    footerMain: "Página principal",
    footerCanSat: "Proyecto CanSat",
    footerContact: "Contacto",
    footerNote: "Ilustraciones conceptuales · Sin datos reales",

    journeyStages: [
      {
        id: "format",
        index: "01",
        eyebrow: "El formato",
        title: "Una lata con sistemas de satélite.",
        text: "El CanSat ocupa el volumen y la forma de una lata de refresco. En su interior se integran los subsistemas esenciales —alimentación, sensores y comunicaciones— para que el conjunto pueda funcionar durante el vuelo.",
        extra: "No es un satélite orbital: es una simulación educativa que se lanza y desciende por la atmósfera.",
        tags: ["Volumen de lata", "Alimentación · sensores · comunicaciones"],
        caption:
          "Esquema conceptual del volumen de lata y sus subsistemas. No muestra medidas ni componentes reales.",
      },
      {
        id: "sensors",
        index: "02",
        eyebrow: "Los sensores",
        title: "Sensores para leer el entorno.",
        text: "Durante el descenso, el CanSat recoge datos de su entorno. En nuestro proyecto, las variables confirmadas son temperatura, presión, altitud y ubicación.",
        extra: "Los sensores y el diseño técnico concreto todavía deben documentarse; esta página no los inventa.",
        tags: ["Temperatura", "Presión", "Altitud", "Ubicación"],
        caption:
          "Ilustración conceptual de las cuatro variables confirmadas. No representa sensores ni conexiones reales.",
      },
      {
        id: "descens",
        index: "03",
        eyebrow: "El descenso",
        title: "Un descenso controlado.",
        text: "Tras la liberación, el CanSat inicia el descenso. Un paracaídas puede frenar la caída y aportar estabilidad mientras se toman las medidas.",
        extra: "En el formato educativo de la ESA, se puede elevar con un cohete hasta cerca de un kilómetro o liberar desde una plataforma, un dron o un globo cautivo. Las condiciones dependen de cada convocatoria.",
        tags: ["Descenso atmosférico", "Recuperación"],
        caption:
          "Ilustración conceptual del descenso con paracaídas. No es una fotografía ni representa nuestro diseño.",
      },
      {
        id: "dades",
        index: "04",
        eyebrow: "Los datos",
        title: "Datos para entender el vuelo.",
        text: "Las medidas se pueden transmitir por radio y analizar después del vuelo para extraer conclusiones. En nuestro proyecto, los datos corresponden a las cuatro variables confirmadas.",
        extra: "Todavía no hay resultados ni valores publicados. Esta página no muestra cifras, gráficas ni telemetría simulada.",
        tags: ["Transmisión por radio", "Análisis posterior", "Sin resultados publicados"],
        caption:
          "Ilustración conceptual del registro de datos. Las casillas vacías indican que todavía no hay valores publicados.",
      },
    ],
  },

  components: {
    langSwitcherAria: "Selector de idioma",
    headerBrandAria: "canceloni.grax, volver al inicio",
    headerSchoolAria: "Institut Escola Pallerola",
    headerNavAria: "Navegación principal",
    headerContact: "Hablemos",
    headerMenuOpen: "Abrir el menú",
    headerMenuClose: "Cerrar el menú",
    headerMobileNavAria: "Navegación móvil",

    stageCompactHint:
      "Alternativa estática. El modelo 3D solo se carga si lo solicitas.",
    stageLoadingHint:
      "Se está preparando el modelo 3D. Mientras tanto se muestra la ilustración estática.",
    stageShow3d: "Mostrar el modelo 3D",
    stageLoading: "Se está cargando el modelo…",
    stageError:
      "El modelo 3D no se ha podido cargar. Se mantiene la ilustración estática.",
    stageViewportAria:
      "Modelo conceptual del CanSat. No es una representación técnica del prototipo.",
    stageCaption: "Ilustración conceptual · No representa el diseño técnico del prototipo",

    visualCoordinate: "CIENCIA A ESCALA",
    visualTitle: "Ilustración conceptual de un CanSat con paracaídas",
    visualCaption: "Ilustración conceptual · No representa el diseño técnico del prototipo",

    journeyDiagramLabels: [
      "Esquema conceptual del volumen de lata y los subsistemas esenciales.",
      "Esquema conceptual de las cuatro variables confirmadas del proyecto.",
      "Esquema conceptual del descenso con paracaídas.",
      "Esquema conceptual de las cuatro variables registradas, sin valores.",
    ],
    journeyFormatEnergy: "ENERGÍA",
    journeyFormatSensors: "SENSORES",
    journeyFormatRadio: "RADIO",
    journeyFormatVolume: "VOLUMEN DE LATA",
    journeyFormatSubsystems: "SUBSISTEMAS",
    journeyFormatNotOrbital: "NO ES UN SATÉLITE ORBITAL",
    journeyVariablesLabel: "VARIABLES CONFIRMADAS",
    journeySensorsBottom: "LECTURA CONCEPTUAL DEL ENTORNO",
    journeyDescentCanSat: "CANSAT",
    journeyDescentBottom: "MEDICIÓN DURANTE EL DESCENSO",
    journeyDataLabel: "4 VARIABLES CONFIRMADAS",
    journeyDataBottom: "SIN VALORES PUBLICADOS",
    journeySensorRows: sensorRowsEs,
    journeyDataRows: dataRowsEs,

    missionIllustrationAria:
      "Ilustración conceptual de la misión secundaria: captura de imágenes, reconstrucción del relieve y posibles rutas de escorrentía.",
    missionIllustrationCamera: "cámara",
    missionIllustrationCapture: "Captura de imágenes",
    missionIllustrationReconstruction: "Reconstrucción del relieve",
    missionIllustrationRunoff: "Posibles rutas para inundaciones",
    missionIllustrationNote: "Ilustración conceptual",
  },
};

const en: Messages = {
  meta: {
    title: "canceloni.grax — CanSat Project",
    description:
      "Discover canceloni.grax: our CanSat project, the variables we measure and how a can-sized mission works.",
    ogTitle: "canceloni.grax — CanSat Project",
    ogDescription:
      "Discover canceloni.grax: our CanSat project, the variables we measure and how a can-sized mission works.",
    ogLocale: "en_US",
  },
  metaCansat: {
    title: "What is a CanSat? — canceloni.grax",
    description:
      "An educational page about what a CanSat is: the can format, the sensors, the parachute descent and the four confirmed variables of the canceloni.grax project.",
    ogTitle: "What is a CanSat? — canceloni.grax",
    ogDescription:
      "A conceptual journey through the can format, the sensors, the descent and the data of a CanSat. Conceptual illustrations, no invented data.",
    ogLocale: "en_US",
  },

  navItems: [
    { id: "inici", label: "Home" },
    { id: "cansat", label: "What is a CanSat" },
    { id: "missio", label: "Mission" },
    { id: "equip", label: "Team" },
    { id: "disseny", label: "Design" },
    { id: "resultats", label: "Results" },
    { id: "galeria", label: "Gallery" },
    { id: "contacte", label: "Contact" },
  ],

  researchSources: [
    {
      label: "ESA Education · CanSat 2026–2027",
      url: "https://education.esa.int/cansat_2026-2027_challenge_your_students_to_build_a_can-sized_satellite/",
    },
    {
      label: "ESERO Spain · CanSat Challenge",
      url: "https://esero.es/desafios/cansat/",
    },
    {
      label: "ESA Education · Primary and secondary missions",
      url: "https://education.esa.int/choose_your_mission/",
    },
  ],

  canSatSteps: [
    {
      number: "01",
      title: "Design and integrate",
      text: "Sensors, power and communications are organised into a very small volume.",
    },
    {
      number: "02",
      title: "Launch and release",
      text: "In the ESA format, a rocket can lift it up to about 1 km; it can also be released from a drone, a platform or a tethered balloon.",
    },
    {
      number: "03",
      title: "Measure during descent",
      text: "The CanSat collects data and carries out its mission while it descends in a controlled way.",
    },
    {
      number: "04",
      title: "Recover and analyse",
      text: "After landing, the team recovers the device, analyses the data and draws conclusions.",
    },
  ],

  missionVariables: [
    {
      icon: "thermometer",
      title: "Temperature",
      description: "Air temperature during the mission.",
    },
    {
      icon: "pressure",
      title: "Pressure",
      description: "Atmospheric pressure recorded by the CanSat.",
    },
    {
      icon: "altitude",
      title: "Altitude",
      description:
        "Height during the journey, calculated from atmospheric pressure with a barometric altimeter.",
    },
    {
      icon: "location",
      title: "Location",
      description:
        "Position of the CanSat, obtained with a GPS receiver throughout the descent.",
    },
  ],

  secondaryMission: {
    title: "Terrain reconstruction and runoff study",
    paragraphs: [
      "During the descent, our CanSat will record images of the terrain with a downward-facing camera. It will also collect position, altitude and orientation data to locate the images and understand the conditions in which they were obtained.",
      "After the flight, we will combine the images using photogrammetry to create an approximate three-dimensional model of the surface. We will analyse it to identify low areas and possible runoff channels — in other words, the paths rainwater could follow. Finally, we will compare the model with reference topographic data to assess its accuracy.",
      "This mission will let us explore how images captured from the air can be used to study the relief and the movement of water over the terrain.",
    ],
  },

  teamMembers: [
    {
      number: "01",
      name: "Aitor Rodriguez",
      role: "CTO · Technical lead",
      bio: "He is in charge of the CanSat software and electronics: microcontroller, sensors and communications. He enjoys turning code into real flight data.",
      photo: "/images/aitor-rodriguez.jpg",
    },
    {
      number: "02",
      name: "Youness Garrouj",
      role: "Structure lead",
      bio: "Responsible for the CanSat structure and protection: materials, design and impact resistance so everything reaches the ground safe and sound.",
      photo: "/images/youness-garrouj.jpg",
    },
    {
      number: "03",
      name: "Ilyass Atrar",
      role: "Marketing lead · Descent engineer",
      bio: "Coordinates the project's outreach and image and studies the descent system so the CanSat falls in a controlled and stable way.",
      photo: "/images/ilyass-atrar.jpg",
    },
  ],

  designSystems: [
    {
      icon: "structure",
      title: "Structure and protection",
      text: "[PENDING: materials, dimensions, internal layout and protection system].",
    },
    {
      icon: "chip",
      title: "Electronics and sensors",
      text: "[PENDING: microcontroller, sensors, connections and software].",
    },
    {
      icon: "energy",
      title: "Power and communications",
      text: "[PENDING: power supply, autonomy, antenna and communication system].",
    },
    {
      icon: "parachute",
      title: "Descent and recovery",
      text: "[PENDING: landing system, tests and recovery method].",
    },
  ],

  pendingResults: [
    {
      title: "Flight data",
      text: "They will be added once there is verified real data.",
    },
    {
      title: "Charts and analysis",
      text: "Space reserved to visualise and interpret the measurements.",
    },
    {
      title: "Conclusions",
      text: "Reserved to explain the lessons learned and the mission results.",
    },
  ],

  galleryItems: [
    {
      category: "Team",
      title: "[PENDING: TEAM PHOTO]",
      src: null,
      alt: "",
      featured: true,
    },
    {
      category: "Design",
      title: "[PENDING: DESIGN IMAGE]",
      src: null,
      alt: "",
    },
    {
      category: "Process",
      title: "[PENDING: ASSEMBLY PHOTO]",
      src: null,
      alt: "",
    },
    {
      category: "Tests",
      title: "[PENDING: TEST PHOTO]",
      src: null,
      alt: "",
    },
    {
      category: "Launch",
      title: "[PENDING: LAUNCH PHOTO]",
      src: null,
      alt: "",
      featured: true,
    },
    {
      category: "Mission",
      title: "[PENDING: RECOVERY PHOTO]",
      src: null,
      alt: "",
    },
  ],

  collaborators: [
    { name: "[PENDING: COMPANY NAME]", contribution: null, logo: null, url: null },
    { name: "[PENDING: COMPANY NAME]", contribution: null, logo: null, url: null },
    { name: "[PENDING: COMPANY NAME]", contribution: null, logo: null, url: null },
  ],

  home: {
    skipLink: "Skip to main content",
    heroEyebrow: "CanSat Project · Science at scale",
    heroTagline: "A can-sized mission.",
    heroCta: "Explore the mission",
    scrollCue: "Discover the project",

    cansatEyebrow: "General context · ESA and ESERO sources",
    cansatTitle: "A simulated satellite.\nA real experience.",
    cansatDescription:
      "A practical gateway to space science and engineering, with a full mission inside the volume and shape of a soft-drink can.",
    definitionTag: "Definition",
    definitionMono: "CAN + SATELLITE",
    definitionStatement: "You don't have to reach orbit to think like a space team.",
    definitionParagraph:
      "A CanSat reproduces the essential systems of a satellite — power, sensors and communications — in a very small format. The team takes care of the design, integration, testing and analysis of the mission.",
    definitionMidaDt: "Size",
    definitionMidaDd: "Volume and shape of a can",
    definitionEntornDt: "Environment",
    definitionEntornDd: "Atmospheric descent, not orbital",
    definitionFinalitatDt: "Purpose",
    definitionFinalitatDd: "Experiment and learn",
    contextNote:
      "The exact altitude and procedure depend on the call and the organisation of each launch.",
    sectionLinkLabel: "Educational page",
    sectionLinkTitle: "What is a CanSat? The full journey",
    missionTypesIntro: "In the ESA educational project",
    missionTypesTitle: "Two missions,\none descent.",
    primaryTag: "Primary · Mandatory",
    primaryTitle: "Measure and communicate",
    primaryText:
      "Measure the air temperature and pressure and transmit the data by radio at least once per second during the descent.",
    secondaryTag: "Secondary · Open",
    secondaryTitle: "Propose an experiment",
    secondaryText:
      "Each team defines its own mission with scientific, technological or innovative value: new measurements, a technical demonstration or another viable idea.",
    sourcesAriaLabel: "Sources of general information",
    sourcesLabel: "Verified sources",
    sourcesDate: "Checked · 10.12.2026",
    externalLinkSr: " (opens in a new window)",

    collaboratorsEyebrow: "SUPPORT NETWORK",
    collaboratorsTitle: "Ground Station",
    collaboratorsDescription: "Companies and institutions that support canceloni.grax.",
    collaboratorPlaceholder: "Space reserved for the logo",

    missionEyebrow: "Our project · Confirmed data",
    missionTitleLead: "Four variables.",
    missionTitleAccent: "One mission to discover.",
    missionDescription:
      "Our CanSat collects temperature, pressure, altitude and location. On top of these four primary variables there is our own secondary mission: to reconstruct the terrain relief and locate possible runoff routes.",
    missionObjectiveLabel: "Mission objective",
    missionSecondaryLabel: "Secondary mission",
    missionIllustrationMono: "Conceptual illustration",
    missionIllustrationCaption:
      "Three-step process: image capture during the descent, terrain reconstruction by photogrammetry and locating possible runoff routes.",

    teamEyebrow: "Our project · Team",
    teamTitle: "The people behind\nevery small big step.",
    teamDescription:
      "This space presents who we are and how we share the tasks within the team.",
    teamPhotoAlt: "Photo of {name}",
    teamPhotoPlaceholder: "Space for a photo",

    designEyebrow: "Our project · Design",
    designTitle: "Engineering,\npiece by piece.",
    designDescription:
      "A content guide to explain the prototype once the design is documented. The categories do not describe any confirmed technical solution yet.",
    designImageMono: "IMAGE 01 · PENDING",
    designImagePlaceholder: "[ADD AN EXPLODED VIEW OR A PHOTO OF THE PROTOTYPE]",
    designImageCaption:
      "Image pending · Add a caption with the view and the elements shown.",
    designSystemPrefix: "System {n}",

    resultsEyebrow: "Our project · Results",
    resultsTitle: "First the mission.\nThen the conclusions.",
    resultsDescription:
      "The results are pending. We do not publish figures, charts or telemetry until we have real, verified data.",
    resultsPending: "Results pending",
    resultsNoData: "No data published",
    resultsNoDataText:
      "Once there are results, you will find the data, the analysis methodology and the team's conclusions here.",
    resultsStatusMono: "STATUS / RESULTS PENDING",
    resultsRoadmapTag: "Pending",
    resultsRoadmapNote: "No value in this section is a telemetry simulation.",

    galleryEyebrow: "Our project · Gallery",
    galleryTitle: "The mission,\nin pictures too.",
    galleryDescription:
      "A space to document the team's work, the evolution of the design and the launch. All images are still to be added.",
    galleryImagePending: "Image pending",
    galleryPendingAria: "Image pending: {category}",
    galleryMonoPrefix: "GAL / {n}",

    contactEyebrow: "07 · Contact",
    contactTitle: "Want to know more?\nLet's talk.",
    contactText:
      "For any question about canceloni.grax, this will be our point of contact.",
    contactPending: "[PENDING: CONTACT EMAIL]",
    contactPendingHelp:
      "To enable the email, replace the value of contactEmail in src/content.ts.",

    footerTagline: "Science and technology at can scale.",
    footerSchoolLabel: "Educational centre",
    footerSchoolSr: "(Opens in a new window)",
    footerNavAria: "Footer navigation",
    footerCollaborators: "Collaborators",
    footerEducational: "Educational page",
    footerBackToTop: "Back to top",
    footerInfoNote:
      "General information based on ESA and ESERO Spain sources · Checked: December 2026.",
    footerInformative: "Informational version · No live telemetry",
    footerSocialAria: "Social media",
    footerSocialNewWindow: "(Opens in a new window)",
  },

  cansat: {
    skipLink: "Skip to main content",
    headerBrandAria: "canceloni.grax, back to the main page",
    headerLabel: "Educational page",
    headerNavAria: "Page navigation",
    headerNavDefinicio: "Definition",
    headerNavRecorregut: "Journey",
    headerNavNota: "Editorial note",
    headerBack: "Back to home",

    heroEyebrow: "Educational page · General context",
    heroTitleLine1: "What is",
    heroTitleLine2: "a CanSat?",
    heroLeadLine1: "A miniature satellite.",
    heroLeadLine2: "A mission that fits in a can.",
    heroDescription:
      "This guide explains, without jargon, how a CanSat works: the format, the sensors, the descent and the data. A conceptual journey to understand the project before looking at it up close.",
    heroStart: "Start the journey",
    heroBack: "Back to home",
    heroMetaAria: "Page features",
    heroMeta1: "Can format",
    heroMeta2: "Atmospheric descent",
    heroMeta3: "Conceptual illustrations",

    definicioEyebrow: "Definition · ESA and ESERO sources",
    definicioTitle: "A simulated satellite.\nA real experience.",
    definicioDescription:
      "A CanSat reproduces the essential systems of a satellite in a very small format. The team designs, integrates, tests and analyses its data.",
    definitionTag: "Definition",
    definitionMono: "CAN + SATELLITE",
    definitionStatement: "A can is not an orbit.",
    definitionParagraph1:
      "A CanSat is a simulation of a real satellite, built inside the volume and shape of a soft-drink can. It is not put into orbit: it is launched, takes measurements during the descent and is analysed after the flight.",
    definitionParagraph2:
      "The challenge is to integrate power, sensors and communications, make it work during the mission and recover it to study the data.",
    definitionMidaDt: "Size",
    definitionMidaDd: "Volume and shape of a can",
    definitionEntornDt: "Environment",
    definitionEntornDd: "Atmospheric descent, not orbital",
    definitionFinalitatDt: "Purpose",
    definitionFinalitatDd: "Experiment, measure and learn",
    definitionReferenciaDt: "Reference",
    definitionReferenciaDd: "ESA and ESERO educational challenge",
    projectCardTag: "Our project",
    projectCardTitle: "Four confirmed variables",
    projectCardText:
      "For now, the canceloni.grax CanSat collects these four variables. There are no published results or values yet.",
    projectCardNote:
      "The design, the descent system and the results are still to be documented.",
    projectCardLink: "See the project mission",

    journeyEyebrow: "Journey · Conceptual illustrations",
    journeyTitle: "From the can format\nto the data.",
    journeyDescription:
      "Four stations to understand how a CanSat works. The diagrams are conceptual drawings: they are not photographs and do not represent the real design of our prototype.",
    journeyRailAria: "Stages of the journey",
    journeyIllustrationMono: "Conceptual illustration / {n}",
    journeyTagsAria: "Key concepts",

    notaEyebrow: "Editorial note · Transparency",
    notaTitle: "What is real\nand what is conceptual.",
    notaDescription:
      "This page combines verified general information with illustrations created to explain concepts. It does not publish measurements, figures or project results.",
    noteCard1Tag: "Verified information",
    noteCard1Title: "With sources",
    noteCard1Items: [
      "General definition, phases and format of the challenge: ESA Education and ESERO Spain.",
      "Essential subsystems: power, sensors and communications.",
      "ESA primary mission: temperature and pressure transmitted by radio at least once per second during the descent.",
      "Variables of our project: temperature, pressure, altitude and location, confirmed by the team.",
    ],
    noteCard2Tag: "Conceptual illustrations",
    noteCard2Title: "Drawings, not photographs",
    noteCard2Items: [
      "All the diagrams on this page are vector drawings created for the web.",
      "They are not photographs, renders of the prototype or telemetry captures.",
      "They do not show real measurements, dimensions or components of our CanSat.",
      "The design, the descent system and the results are still pending.",
    ],
    pendingDesign: "Technical design · Pending",
    pendingDescent: "Descent system · Pending",
    pendingResults: "Results and measurements · Pending",
    sourcesAriaLabel: "Sources of general information",
    sourcesLabel: "Verified sources",
    sourcesDate: "Checked · 10.12.2026",
    externalLinkSr: " (opens in a new window)",

    ctaEyebrow: "Back to the project",
    ctaTitle: "The mission continues\non the main page.",
    ctaBack: "Back to home",
    ctaMission: "See the mission",

    footerCopyright: "© {year} canceloni.grax · Educational page",
    footerNavAria: "Educational page links",
    footerMain: "Main page",
    footerCanSat: "CanSat project",
    footerContact: "Contact",
    footerNote: "Conceptual illustrations · No real data",

    journeyStages: [
      {
        id: "format",
        index: "01",
        eyebrow: "The format",
        title: "A can with satellite systems.",
        text: "The CanSat occupies the volume and shape of a soft-drink can. The essential subsystems — power, sensors and communications — are integrated inside so the whole can work during the flight.",
        extra: "It is not an orbital satellite: it is an educational simulation that is launched and descends through the atmosphere.",
        tags: ["Can volume", "Power · sensors · communications"],
        caption:
          "Conceptual diagram of the can volume and its subsystems. It does not show real measurements or components.",
      },
      {
        id: "sensors",
        index: "02",
        eyebrow: "The sensors",
        title: "Sensors to read the environment.",
        text: "During the descent, the CanSat collects data from its surroundings. In our project, the confirmed variables are temperature, pressure, altitude and location.",
        extra: "The sensors and the exact technical design still have to be documented; this page does not invent them.",
        tags: ["Temperature", "Pressure", "Altitude", "Location"],
        caption:
          "Conceptual illustration of the four confirmed variables. It does not represent real sensors or connections.",
      },
      {
        id: "descens",
        index: "03",
        eyebrow: "The descent",
        title: "A controlled descent.",
        text: "After release, the CanSat begins its descent. A parachute can slow the fall and add stability while the measurements are taken.",
        extra: "In the ESA educational format, it can be launched with a rocket up to about one kilometre or released from a platform, a drone or a tethered balloon. The conditions depend on each call.",
        tags: ["Atmospheric descent", "Recovery"],
        caption:
          "Conceptual illustration of the descent with a parachute. It is not a photograph and does not represent our design.",
      },
      {
        id: "dades",
        index: "04",
        eyebrow: "The data",
        title: "Data to understand the flight.",
        text: "The measurements can be transmitted by radio and analysed after the flight to draw conclusions. In our project, the data corresponds to the four confirmed variables.",
        extra: "There are no published results or values yet. This page does not show figures, charts or simulated telemetry.",
        tags: ["Radio transmission", "Later analysis", "No published results"],
        caption:
          "Conceptual illustration of the data log. The empty boxes indicate that there are no published values yet.",
      },
    ],
  },

  components: {
    langSwitcherAria: "Language selector",
    headerBrandAria: "canceloni.grax, back to top",
    headerSchoolAria: "Institut Escola Pallerola",
    headerNavAria: "Main navigation",
    headerContact: "Let's talk",
    headerMenuOpen: "Open menu",
    headerMenuClose: "Close menu",
    headerMobileNavAria: "Mobile navigation",

    stageCompactHint:
      "Static alternative. The 3D model only loads if you ask for it.",
    stageLoadingHint:
      "The 3D model is being prepared. The static illustration is shown meanwhile.",
    stageShow3d: "Show 3D model",
    stageLoading: "Loading the model…",
    stageError:
      "The 3D model could not be loaded. The static illustration is kept.",
    stageViewportAria:
      "Conceptual model of the CanSat. It is not a technical representation of the prototype.",
    stageCaption: "Conceptual illustration · Does not represent the technical design of the prototype",

    visualCoordinate: "SCIENCE AT SCALE",
    visualTitle: "Conceptual illustration of a CanSat with a parachute",
    visualCaption: "Conceptual illustration · Does not represent the technical design of the prototype",

    journeyDiagramLabels: [
      "Conceptual diagram of the can volume and its essential subsystems.",
      "Conceptual diagram of the four confirmed variables of the project.",
      "Conceptual diagram of the descent with a parachute.",
      "Conceptual diagram of the four recorded variables, without values.",
    ],
    journeyFormatEnergy: "ENERGY",
    journeyFormatSensors: "SENSORS",
    journeyFormatRadio: "RADIO",
    journeyFormatVolume: "CAN VOLUME",
    journeyFormatSubsystems: "SUBSYSTEMS",
    journeyFormatNotOrbital: "NOT AN ORBITAL SATELLITE",
    journeyVariablesLabel: "CONFIRMED VARIABLES",
    journeySensorsBottom: "CONCEPTUAL READING OF THE ENVIRONMENT",
    journeyDescentCanSat: "CANSAT",
    journeyDescentBottom: "MEASUREMENT DURING DESCENT",
    journeyDataLabel: "4 CONFIRMED VARIABLES",
    journeyDataBottom: "NO PUBLISHED VALUES",
    journeySensorRows: sensorRowsEn,
    journeyDataRows: dataRowsEn,

    missionIllustrationAria:
      "Conceptual illustration of the secondary mission: image capture, terrain reconstruction and possible runoff routes.",
    missionIllustrationCamera: "camera",
    missionIllustrationCapture: "Image capture",
    missionIllustrationReconstruction: "Terrain reconstruction",
    missionIllustrationRunoff: "Possible flood routes",
    missionIllustrationNote: "Conceptual illustration",
  },
};

export const messages: Record<Lang, Messages> = { ca, es, en };
