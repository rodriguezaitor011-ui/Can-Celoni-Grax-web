type JourneyDiagramProps = {
  stage: number;
};

const diagramLabels = [
  "Esquema conceptual del volum de llauna i els subsistemes essencials.",
  "Esquema conceptual de les quatre variables confirmades del projecte.",
  "Esquema conceptual del descens amb paracaigudes.",
  "Esquema conceptual de les quatre variables registrades, sense valors.",
];

function Guides() {
  return (
    <g fill="none" stroke="#454545" strokeWidth="1">
      <circle cx="260" cy="278" r="204" strokeDasharray="3 8" />
      <path d="M30 278h22M468 278h22M260 52v-22M260 504v22" />
      <path d="M60 82h14M60 82v14M460 474h-14M460 474v-14" stroke="#505050" />
    </g>
  );
}

function FormatDiagram() {
  return (
    <>
      <Guides />
      <g fill="none" stroke="#dedede" strokeWidth="1.8">
        <ellipse cx="260" cy="148" rx="62" ry="16" fill="#1a1a1a" />
        <path d="M198 148v282c0 10 28 18 62 18s62-8 62-18V148" fill="#0f0f0f" />
        <ellipse cx="260" cy="430" rx="62" ry="16" fill="#151515" stroke="#b5b5b5" />
        <path d="M198 214c0 9 28 16 62 16s62-7 62-16M198 370c0 9 28 16 62 16s62-7 62-16" stroke="#5c5c5c" />
      </g>
      <g fill="none" stroke="#d0d0d0" strokeWidth="1.6">
        <path d="M244 132v-24M260 132v-36M276 132v-24" />
        <circle cx="260" cy="92" r="4" fill="#dedede" stroke="none" />
      </g>
      <g fill="#141414" stroke="#808080">
        <rect x="216" y="240" width="88" height="34" />
        <rect x="216" y="290" width="88" height="34" />
        <rect x="216" y="340" width="88" height="34" />
      </g>
      <g className="diagram-text diagram-text--small" textAnchor="middle">
        <text x="260" y="261">ENERGIA</text>
        <text x="260" y="311">SENSORS</text>
        <text x="260" y="361">RÀDIO</text>
      </g>
      <g className="diagram-text diagram-text--dim">
        <path d="M322 257h58" fill="none" stroke="#737373" strokeDasharray="2 4" />
        <text x="392" y="261">VOLUM DE LLAUNA</text>
        <path d="M198 307h-58" fill="none" stroke="#737373" strokeDasharray="2 4" />
        <text x="128" y="311" textAnchor="end">SUBSISTEMES</text>
      </g>
      <text x="260" y="505" textAnchor="middle" className="diagram-text diagram-text--dim">
        NO ÉS UN SATÈL·LIT ORBITAL
      </text>
    </>
  );
}

function SensorsDiagram() {
  const rows = [
    { code: "T", label: "TEMPERATURA", y: 198 },
    { code: "P", label: "PRESSIÓ", y: 266 },
    { code: "h", label: "ALTITUD", y: 334 },
    { code: "GPS", label: "UBICACIÓ", y: 402 },
  ];

  return (
    <>
      <Guides />
      <g fill="none" stroke="#dedede" strokeWidth="1.8">
        <ellipse cx="210" cy="150" rx="54" ry="14" fill="#1a1a1a" />
        <path d="M156 150v248c0 9 24 16 54 16s54-7 54-16V150" fill="#0f0f0f" />
        <ellipse cx="210" cy="398" rx="54" ry="14" fill="#151515" stroke="#b5b5b5" />
        <path d="M156 210c0 8 24 14 54 14s54-6 54-14M156 348c0 8 24 14 54 14s54-6 54-14" stroke="#5c5c5c" />
      </g>
      <path d="M192 132v-22M228 132v-22" fill="none" stroke="#d0d0d0" strokeWidth="1.6" />
      <circle cx="210" cy="106" r="3.5" fill="#dedede" />
      <g className="diagram-text diagram-text--dim">
        <text x="308" y="140">VARIABLES CONFIRMADES</text>
      </g>
      {rows.map((row) => (
        <g key={row.code}>
          <path
            d={`M214 ${row.y}h62`}
            fill="none"
            stroke="#737373"
            strokeDasharray="2 4"
          />
          <circle cx="292" cy={row.y} r="15" fill="#101010" stroke="#6d6d6d" />
          <text x="292" y={row.y + 4} textAnchor="middle" className="diagram-text diagram-text--bright">
            {row.code}
          </text>
          <text x="320" y={row.y + 4} className="diagram-text">
            {row.label}
          </text>
        </g>
      ))}
      <text x="260" y="505" textAnchor="middle" className="diagram-text diagram-text--dim">
        LECTURA CONCEPTUAL DE L’ENTORN
      </text>
    </>
  );
}

function DescentDiagram() {
  return (
    <>
      <Guides />
      <g fill="#1b1b1b" stroke="#dedede" strokeWidth="1.8">
        <path d="M96 158C130 48 390 48 424 158c-34-14-67-14-112 0-45-14-78-14-112 0-45-14-78-14-104 0Z" />
        <path d="M96 158c56-11 111-11 164 0s111-11 164 0" fill="none" stroke="#666666" />
        <path d="M260 56v102M166 76l94 82 94-82" fill="none" stroke="#7a7a7a" />
      </g>
      <g fill="none" stroke="#c4c4c4" strokeWidth="1.5">
        <path d="M108 154l128 146M198 150l54 150M322 150l-54 150M412 154L284 300" />
        <circle cx="260" cy="308" r="10" stroke="#6d6d6d" />
        <rect x="237" y="318" width="46" height="66" rx="3" fill="#121212" stroke="#dedede" strokeWidth="1.8" />
        <path d="M237 332h46" stroke="#666666" />
      </g>
      <text x="260" y="360" textAnchor="middle" className="diagram-text diagram-text--small">
        CANSAT
      </text>
      <g fill="none" stroke="#adadad" strokeWidth="1.5" strokeDasharray="3 5">
        <path d="M260 398v82" />
      </g>
      <path d="m253 470 7 12 7-12" fill="none" stroke="#adadad" strokeWidth="1.2" />
      <g stroke="#505050" strokeWidth="1">
        <path d="M82 500h356" />
        <path d="M110 500v10M160 500v10M210 500v10M310 500v10M360 500v10M410 500v10" />
      </g>
      <g fill="none" stroke="#5f5f5f" strokeWidth="1">
        <path d="M64 196c3-8 12-8 15 0 4-7 13-7 16 0M440 330c3-8 12-8 15 0 4-7 13-7 16 0" />
      </g>
      <text x="260" y="545" textAnchor="middle" className="diagram-text diagram-text--dim">
        MESURA DURANT EL DESCENS
      </text>
    </>
  );
}

function DataDiagram() {
  const rows = [
    { code: "T", label: "TEMPERATURA", y: 190 },
    { code: "P", label: "PRESSIÓ", y: 258 },
    { code: "H", label: "ALTITUD", y: 326 },
    { code: "GPS", label: "UBICACIÓ", y: 394 },
  ];

  return (
    <>
      <Guides />
      <g fill="none" stroke="#dedede" strokeWidth="1.8">
        <rect x="86" y="172" width="88" height="238" rx="6" fill="#0f0f0f" />
        <ellipse cx="130" cy="172" rx="44" ry="11" fill="#1a1a1a" />
        <path d="M130 161v-34" />
        <circle cx="130" cy="122" r="4" fill="#dedede" stroke="none" />
      </g>
      <g fill="none" stroke="#adadad" strokeWidth="1.2">
        <path d="M144 128c17 11 17 30 0 41" />
        <path d="M156 118c27 18 27 50 0 68" />
      </g>
      <g className="diagram-text diagram-text--dim">
        <text x="262" y="140">4 VARIABLES CONFIRMADES</text>
      </g>
      {rows.map((row) => (
        <g key={row.code}>
          <rect x="244" y={row.y - 15} width="32" height="30" fill="#141414" stroke="#808080" />
          <text x="260" y={row.y + 4} textAnchor="middle" className="diagram-text diagram-text--bright">
            {row.code}
          </text>
          <text x="292" y={row.y - 1} className="diagram-text">
            {row.label}
          </text>
          <path
            d={`M292 ${row.y + 12}h134`}
            fill="none"
            stroke="#737373"
            strokeDasharray="2 4"
          />
          <rect x="432" y={row.y + 3} width="18" height="18" fill="none" stroke="#737373" />
        </g>
      ))}
      <g fill="none" stroke="#5f5f5f">
        <rect x="170" y="456" width="180" height="34" />
      </g>
      <text x="260" y="478" textAnchor="middle" className="diagram-text diagram-text--dim">
        SENSE VALORS PUBLICATS
      </text>
    </>
  );
}

export function JourneyDiagram({ stage }: JourneyDiagramProps) {
  const content = [
    <FormatDiagram key="format" />,
    <SensorsDiagram key="sensors" />,
    <DescentDiagram key="descent" />,
    <DataDiagram key="data" />,
  ];
  const safeStage = Math.min(Math.max(stage, 0), content.length - 1);

  return (
    <svg
      className="journey-diagram"
      viewBox="0 0 520 560"
      role="img"
      aria-label={diagramLabels[safeStage]}
    >
      {content[safeStage]}
    </svg>
  );
}
