# canceloni.grax — Web del projecte CanSat

Web informativa i promocional en català per a l'equip **canceloni.grax**. És una pàgina estàtica (React + Vite + TypeScript) pensada per publicar-se a **Vercel**, sense backend ni telemetria en viu.

## Requisits

- [Node.js](https://nodejs.org/) 20.19 o superior (recomanat: LTS actual)
- npm (inclòs amb Node)

## Execució local

```bash
npm install     # instal·la les dependències
npm run dev     # servidor de desenvolupament (per defecte http://localhost:5173)
```

Altres ordres:

```bash
npm run build    # verificació de tipus + compilació de producció a dist/
npm run preview  # serveix la compilació de producció localment
```

## Publicació a Vercel

Opció 1 — des del panell de Vercel (recomanada):

1. Puja el projecte a un repositori (GitHub, GitLab o Bitbucket).
2. A [vercel.com](https://vercel.com), tria **Add New → Project** i importa el repositori.
3. Vercel detectarà la configuració de `vercel.json` (framework **Vite**, ordre `npm run build`, directori de sortida `dist`). No cal afegir variables d'entorn.
4. Prem **Deploy**. Cada `git push` a la branca principal publicarà automàticament una nova versió.

Opció 2 — des del terminal:

```bash
npm i -g vercel   # només la primera vegada
vercel            # desplegament de prova
vercel --prod     # desplegament a producció
```

## Contingut pendent i com editar-lo

Tots els continguts editables viuen a **`src/content.ts`**. Els marcadors `[PENDENT: ...]` i `[AFEGIU ...]` indiquen informació provisional que cal substituir. La web no inventa dades: no hi ha xifres, noms ni telemetria simulada.

### Pasos ràpids

| Què vols canviar | On es fa |
| --- | --- |
| Correu de contacte | `contactEmail` a `src/content.ts` (si queda buit, la web mostra un marcador i no crea cap enllaç `mailto`) |
| Integrants de l'equip | `teamMembers` a `src/content.ts` (nom, rol i bio) |
| Detalls del disseny | `designSystems` a `src/content.ts` |
| Objectius de missió | Secció `missio` a `src/App.tsx` + `missionVariables` |
| Fotos de la galeria | desa-les a `public/images/` i omple `src` i `alt` a `galleryItems` |
| Metadades per compartir | `<title>` i etiquetes `og:*` a `index.html` |

### Afegir una foto a la galeria

```ts
// src/content.ts
{
  category: "Llançament",
  title: "El coet just abans de l'enlairament",
  src: "/images/llancament-01.jpg", // fitxer dins public/images/
  alt: "Descripció visual clara de la foto per a lectors de pantalla",
}
```

Quan `src` tingui valor, la targeta mostra la imatge; si no, mostra un marcador.

## Pàgina educativa «Què és un CanSat?»

La subpàgina educativa viu a **`/que-es-un-cansat`** (a Vercel, gràcies a `cleanUrls`) o a **`/que-es-un-cansat.html`**. És una entrada independent de Vite i no modifica el funcionament de la portada.

- Explica el format de llauna, els sensors, el descens i les quatre variables confirmades.
- El recorregut visual s'activa amb el scroll, però no converteix la resta de la web en una experiència de scroll.
- Tots els esquemes són **il·lustracions conceptuals** creades per a la web; no són fotografies, mesures ni telemetria. Els resultats del projecte continuen pendents.
- L'enllaç «Pàgina educativa» de la secció CanSat i del peu de la portada hi porta directament. La subpàgina sempre ofereix «Torna a l'inici».

## Estructura del projecte

```
├── index.html                  # metadades, títol i punts d'entrada
├── que-es-un-cansat.html       # entrada de la pàgina educativa
├── vercel.json                 # configuració de desplegament a Vercel
├── public/
│   └── favicon.svg
├── src/
│   ├── content.ts              # TOT el contingut editable (equip, galeria, missió…)
│   ├── App.tsx                 # estructura de les 8 seccions de la portada
│   ├── AppCansat.tsx           # pàgina educativa «Què és un CanSat?»
│   ├── main.tsx                # arrencada de React de la portada
│   ├── main-cansat.tsx         # arrencada de React de la pàgina educativa
│   ├── styles.css              # sistema de disseny i estils
│   ├── cansat-page.css         # estils específics de la pàgina educativa
│   └── components/
│       ├── Header.tsx          # navegació (escriptori + menú mòbil accessible)
│       ├── SectionHeading.tsx  # capçaleres de secció
│       ├── CanSatVisual.tsx    # il·lustració conceptual (no és el disseny real)
│       ├── JourneyDiagram.tsx  # esquemes conceptuals del recorregut
│       └── Icons.tsx           # icones SVG pròpies
└── RESEARCH.md                 # fonts consultades sobre CanSat (ESA, ESERO)
```

## Notes

- **Accessibilitat**: HTML semàntic, enllaç per saltar al contingut, `aria-current` a la navegació, `aria-expanded` al menú mòbil, text alternatiu a les imatges, foco visible i animacions desactivades amb `prefers-reduced-motion`.
- **Model 3D**: la portada pot mostrar un CanSat conceptual fet amb `three` (sense models externs). Es carrega només quan la portada és a prop; en mòbil o amb estalvi de dades cal demanar-lo. Si WebGL no està disponible, es manté la il·lustració SVG. No és el prototip real i no mostra telemetria.
- **Fonts**: Space Grotesk i DM Sans (Google Fonts). Si no hi ha connexió, es fa servir la pila de sistemes.
- **Fonts de la informació general**: ESA Education i ESERO Espanya, documentades a `RESEARCH.md` amb data de consulta.
