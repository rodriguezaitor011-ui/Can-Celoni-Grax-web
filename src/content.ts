import type { IconName } from "./components/Icons";

/**
 * Contingut editable del projecte.
 * Els marcadors [PENDENT: ...] indiquen informació que cal substituir.
 * No hi ha dades de vol, noms propis ni especificacions tècniques inventades.
 */

// Correu oficial del projecte.
export const contactEmail = "canceloni.grax@gmail.com";

export const navItems = [
  { id: "inici", label: "Inici" },
  { id: "cansat", label: "Què és un CanSat" },
  { id: "missio", label: "Missió" },
  { id: "equip", label: "Equip" },
  { id: "disseny", label: "Disseny" },
  { id: "resultats", label: "Resultats" },
  { id: "galeria", label: "Galeria" },
  { id: "contacte", label: "Contacte" },
] as const;

export const researchSources = [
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
] as const;

export const canSatSteps = [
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
] as const;

export type MissionVariable = {
  icon: IconName;
  title: string;
  description: string;
};

export const missionVariables: MissionVariable[] = [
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
    description: "Alçada durant el recorregut, calculada a partir de la pressió atmosfèrica amb un altímetre baromètric.",
  },
  {
    icon: "location",
    title: "Ubicació",
    description: "Posició del CanSat, obtinguda amb un receptor GPS durant tot el descens.",
  },
];

export const secondaryMission = {
  title: "Reconstrucció del terreny i estudi de l’escorrentia",
  paragraphs: [
    "Durant el descens, el nostre CanSat enregistrarà imatges del terreny amb una càmera orientada cap a terra. També recollirà dades de posició, altura i orientació per situar les imatges i conèixer les condicions en què s’han obtingut.",
    "Després del vol, combinarem les imatges mitjançant fotogrametria per crear un model tridimensional aproximat de la superfície. L’analitzarem per identificar zones baixes i possibles canals d’escorrentia, és a dir, els camins que podria seguir l’aigua de pluja. Finalment, compararem el model amb dades topogràfiques de referència per valorar-ne la precisió.",
    "Aquesta missió ens permetrà explorar com es poden utilitzar les imatges captades des de l’aire per estudiar el relleu i el moviment de l’aigua sobre el terreny.",
  ],
} as const;

export const teamMembers = [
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
] as const;

export type DesignSystem = {
  icon: IconName;
  title: string;
  text: string;
};

export const designSystems: DesignSystem[] = [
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
];

export const pendingResults = [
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
] as const;

export type GalleryItem = {
  category: string;
  title: string;
  src: string | null;
  alt: string;
  featured?: boolean;
};

// Per afegir una foto: deseu-la a public/images i indiqueu src: "/images/nom.jpg".
// Escriviu sempre un text alternatiu descriptiu a alt.
export const galleryItems: GalleryItem[] = [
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
];

export type Collaborator = {
  name: string;
  contribution: string | null;
  logo: string | null;
  url: string | null;
};

export const collaborators: Collaborator[] = [
  {
    name: "[PENDENT: NOM DE L’EMPRESA]",
    contribution: null,
    logo: null,
    url: null,
  },
  {
    name: "[PENDENT: NOM DE L’EMPRESA]",
    contribution: null,
    logo: null,
    url: null,
  },
  {
    name: "[PENDENT: NOM DE L’EMPRESA]",
    contribution: null,
    logo: null,
    url: null,
  },
] as const;
