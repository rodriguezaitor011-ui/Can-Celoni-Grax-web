/**
 * Il·lustració conceptual de la missió secundària.
 * Tres passos: captura d’imatges → reconstrucció del relleu → rutes d’escorrentia.
 */

import { useI18n } from "../i18n";
import type { Messages } from "../i18n/messages";

type C = Messages["components"];

const C = {
  ink: "#1d1d1d",
  muted: "#6f6f6f",
  grid: "rgba(0, 0, 0, 0.045)",
  line: "rgba(0, 0, 0, 0.18)",
  green: "#6d8f5e",
  greenLight: "#9db98c",
  ochre: "#bfa055",
  ochreLight: "#d7c083",
  blue: "#3f6fa8",
  blueLight: "#7fa7cf",
  canSat: "#2e2e2e",
  paper: "#faf9f6",
};

function ArrowRight({ x }: { x: number }) {
  return (
    <g fill="none" stroke={C.muted} strokeWidth="1.6">
      <path d={`M${x} 210 h22`} />
      <path d={`M${x + 16} 204 l6 6 -6 6`} />
    </g>
  );
}

function TerrainLine({ path, y, x1, x2 }: { path: string; y: number; x1: number; x2: number }) {
  return (
    <g>
      <path d={path} fill="none" stroke={C.green} strokeWidth="2" strokeLinejoin="round" />
      <path
        d={`${path} L${x2} ${y + 6} L${x1} ${y + 6} Z`}
        fill={C.greenLight}
        opacity="0.55"
      />
    </g>
  );
}

function CapturePanel({ c }: { c: C }) {
  const groundY = 300;
  const ground =
    `M48 ${groundY} C 78 ${groundY - 9}, 100 ${groundY + 8}, 130 ${groundY} ` +
    `S 178 ${groundY - 8}, 205 ${groundY} S 252 ${groundY + 8}, 282 ${groundY - 2}`;

  return (
    <g>
      {/* Paracaigudes */}
      <path
        d="M95 90 C 118 46, 212 46, 235 90"
        fill={C.canSat}
        stroke={C.ink}
        strokeWidth="1.8"
      />
      <path
        d="M95 90 q14 10 28 0 q14 10 28 0 q14 10 28 0 q14 10 28 0 q14 10 28 0"
        fill="none"
        stroke={C.ink}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Cordes */}
      <g fill="none" stroke={C.muted} strokeWidth="1.1">
        <path d="M99 88 156 158" />
        <path d="M165 90 165 158" />
        <path d="M231 88 174 158" />
      </g>

      {/* CanSat */}
      <g>
        <rect x="152" y="160" width="26" height="34" rx="3" fill={C.canSat} stroke={C.ink} strokeWidth="1.6" />
        <path d="M152 172h26" stroke={C.ink} strokeWidth="1.2" opacity="0.7" />
        {/* Càmera */}
        <rect x="156" y="194" width="18" height="7" rx="2" fill={C.ink} />
        <circle cx="165" cy="197" r="2.6" fill={C.blueLight} />
      </g>

      {/* Camp de visió */}
      <g fill="none" stroke={C.blue} strokeWidth="1.4" strokeDasharray="4 5">
        <path d={`M165 201 L112 ${groundY}`} />
        <path d={`M165 201 L218 ${groundY}`} />
        <path d={`M165 201 L165 ${groundY}`} />
      </g>
      <text x="196" y={groundY - 26} className="mi-label" textAnchor="middle">
        {c.missionIllustrationCamera}
      </text>

      {/* Terreny */}
      <TerrainLine path={ground} y={groundY} x1={48} x2={282} />
    </g>
  );
}

function ReconstructionPanel() {
  const images = [
    { x: 370, y: 86, r: 3 },
    { x: 420, y: 104, r: -2 },
    { x: 468, y: 86, r: 2 },
  ];

  return (
    <g>
      {/* Imatges aèries solapades */}
      {images.map((img, i) => (
        <g key={i}>
          <rect
            x={img.x}
            y={img.y}
            width="74"
            height="54"
            rx="3"
            fill="#f4f2ec"
            stroke={C.line}
            strokeWidth="1.2"
          />
          <path
            d={`M${img.x + 8} ${img.y + 34} C ${img.x + 24} ${img.y + 24}, ${img.x + 42} ${img.y + 40}, ${img.x + 66} ${img.y + 30}`}
            fill="none"
            stroke={C.green}
            strokeWidth="1.6"
            opacity="0.85"
          />
          <circle cx={img.x + 54} cy={img.y + 12} r="1.6" fill={C.muted} />
          <path d={`M${img.x + 12} ${img.y + 12} l4 -3 5 3`} fill="none" stroke={C.muted} strokeWidth="1" />
        </g>
      ))}
      {/* Fletxa cap al monitor */}
      <path d="M480 172 v18" fill="none" stroke={C.muted} strokeWidth="1.6" />
      <path d="M475 184 l5 6 5 -6" fill="none" stroke={C.muted} strokeWidth="1.6" />

      {/* Monitor / bloc gràfic */}
      <g>
        <rect x="410" y="202" width="140" height="88" rx="3" fill={C.canSat} stroke={C.ink} strokeWidth="1.7" />
        <rect x="418" y="210" width="124" height="66" fill="#eef1ec" stroke={C.line} strokeWidth="1" />
        {/* Reixeta de terreny dins la pantalla */}
        <g fill="none" stroke={C.green} strokeWidth="1.1" opacity="0.9">
          <path d="M428 262 C 448 250, 458 250, 480 262 C 498 250, 510 250, 532 262" />
          <path d="M430 248 C 450 236, 460 236, 480 248 C 498 236, 508 236, 530 248" />
          <path d="M432 234 C 450 222, 462 222, 480 234 C 498 222, 508 222, 528 234" />
        </g>
        <g fill="none" stroke={C.ochre} strokeWidth="1.1" opacity="0.9">
          <path d="M442 268 C 462 256, 498 256, 518 268" />
        </g>
        {/* Base i suport */}
        <rect x="468" y="290" width="24" height="7" fill={C.ink} />
        <rect x="452" y="297" width="56" height="5" fill={C.ink} />
      </g>
    </g>
  );
}

function RunoffPanel() {
  // Marc del model en perspectiva
  const topL = { x: 730, y: 170 };
  const topR = { x: 890, y: 170 };
  const botL = { x: 690, y: 308 };
  const botR = { x: 910, y: 308 };

  return (
    <g>
      {/* Superfície del model */}
      <path
        d={`M${topL.x} ${topL.y} L${topR.x} ${topR.y} L${botR.x} ${botR.y} L${botL.x} ${botL.y} Z`}
        fill={C.greenLight}
        opacity="0.28"
      />
      {/* Línies horitzontals (s'enfonsen al centre) */}
      <g fill="none" stroke={C.green} strokeWidth="1.2">
        <path d="M715 206 C 760 214, 840 214, 885 206" />
        <path d="M704 234 C 760 246, 840 246, 896 234" />
        <path d="M695 262 C 760 276, 840 276, 905 262" />
        <path d="M690 288 C 760 300, 840 300, 910 288" />
      </g>
      {/* Línies verticals en perspectiva */}
      <g fill="none" stroke={C.green} strokeWidth="1.2" opacity="0.7">
        <path d="M744 172 730 306" />
        <path d="M772 171 768 306" />
        <path d="M800 170 800 306" />
        <path d="M828 171 832 306" />
        <path d="M856 172 870 306" />
      </g>

      {/* Depressió (corbes de nivell) */}
      <g fill="none" stroke={C.ochre} strokeWidth="1.4">
        <ellipse cx="800" cy="252" rx="66" ry="16" opacity="0.55" />
        <ellipse cx="800" cy="252" rx="40" ry="9" opacity="0.8" />
        <ellipse cx="800" cy="252" rx="18" ry="4" />
      </g>

      {/* Rutes d'escorrentia (blau) */}
      <g fill="none" stroke={C.blue} strokeWidth="2" strokeLinecap="round">
        <path d="M742 180 C 760 216, 780 232, 800 252" />
        <path d="M812 174 C 812 206, 810 228, 800 252" />
        <path d="M876 184 C 852 214, 826 232, 800 252" />
      </g>
      {/* Puntes de fletxa */}
      <g fill={C.blue}>
        <path d="M800 252 l-7 -6 7 -1 1 7 Z" />
        <path d="M800 252 l7 -6 -7 -1 -1 7 Z" />
      </g>
    </g>
  );
}

export function MissionIllustration() {
  const { messages } = useI18n();
  const c = messages.components;

  return (
    <svg
      className="mission-illustration"
      viewBox="0 0 960 420"
      role="img"
      aria-label={c.missionIllustrationAria}
    >
      {/* Fons de fulla */}
      <rect x="0" y="0" width="960" height="420" fill={C.paper} />
      {/* Reixeta subtil */}
      <g stroke={C.grid} strokeWidth="1">
        {Array.from({ length: 23 }, (_, i) => (
          <line key={`v${i}`} x1={40 * i} y1="0" x2={40 * i} y2="420" />
        ))}
        {Array.from({ length: 11 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={40 * i} x2="960" y2={40 * i} />
        ))}
      </g>

      {/* Separadors entre passos */}
      <g stroke={C.grid} strokeWidth="1">
        <line x1="312" y1="60" x2="312" y2="370" />
        <line x1="648" y1="60" x2="648" y2="370" />
      </g>

      {/* Números de pas */}
      <g className="mi-step">
        <text x="52" y="52">01</text>
        <text x="347" y="52">02</text>
        <text x="682" y="52">03</text>
      </g>

      {/* Panells */}
      <CapturePanel c={c} />
      <ReconstructionPanel />
      <RunoffPanel />

      {/* Fletxes de connexió */}
      <ArrowRight x={300} />
      <ArrowRight x={634} />

      {/* Etiquetes principals */}
      <g className="mi-title" textAnchor="middle">
        <text x="165" y="396">{c.missionIllustrationCapture}</text>
        <text x="480" y="396">{c.missionIllustrationReconstruction}</text>
        <text x="795" y="396">{c.missionIllustrationRunoff}</text>
      </g>

      {/* Nota */}
      <text x="930" y="40" textAnchor="end" className="mi-note">
        {c.missionIllustrationNote}
      </text>
    </svg>
  );
}
