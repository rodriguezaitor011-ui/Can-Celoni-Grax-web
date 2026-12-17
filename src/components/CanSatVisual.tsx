import { useI18n } from "../i18n";

type CanSatVisualProps = {
  embedded?: boolean;
};

export function CanSatVisual({ embedded = false }: CanSatVisualProps) {
  const { messages } = useI18n();
  const c = messages.components;
  const Tag = embedded ? "div" : "figure";

  return (
    <Tag className="cansat-visual">
      <div className="visual-orbit visual-orbit--outer" aria-hidden="true" />
      <div className="visual-orbit visual-orbit--inner" aria-hidden="true" />
      <span className="visual-coordinate visual-coordinate--top" aria-hidden="true">CANSAT / 01</span>
      <span className="visual-coordinate visual-coordinate--side" aria-hidden="true">{c.visualCoordinate}</span>
      <svg viewBox="0 0 560 610" role="img" aria-labelledby="cansat-illustration-title">
        <title id="cansat-illustration-title">{c.visualTitle}</title>
        <defs>
          <linearGradient id="canBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f2f2f0" />
            <stop offset="0.52" stopColor="#a6a6a6" />
            <stop offset="1" stopColor="#505050" />
          </linearGradient>
          <linearGradient id="canTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#858585" />
          </linearGradient>
          <linearGradient id="chute" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#676767" />
            <stop offset="0.5" stopColor="#dedede" />
            <stop offset="1" stopColor="#858585" />
          </linearGradient>
        </defs>

        <g className="visual-stars" fill="#bcbcbc">
          <circle cx="76" cy="162" r="1.5" />
          <circle cx="467" cy="113" r="1.5" />
          <circle cx="487" cy="364" r="1.25" />
          <circle cx="96" cy="418" r="1.25" />
          <circle cx="155" cy="95" r="1" />
          <circle cx="410" cy="480" r="1.25" />
          <circle cx="320" cy="85" r="1" />
          <circle cx="85" cy="510" r="1.25" />
          <circle cx="520" cy="210" r="1" />
          <path d="M112 93v12m-6-6h12" stroke="#8c8c8c" strokeWidth="1" />
          <path d="M446 466v12m-6-6h12" stroke="#8c8c8c" strokeWidth="1" />
        </g>

        {/* Extra faint orbit for depth */}
        <ellipse cx="280" cy="320" rx="195" ry="195" fill="none" stroke="#2a2a2a" strokeWidth="0.75" strokeDasharray="3 6" />

        <g className="visual-assembly">
          <path d="M125 154C145 55 415 55 435 154c-48-18-89-18-155 0-65-18-107-18-155 0Z" fill="url(#chute)" />
          <path d="M125 154c39-14 74-10 155 0 81-10 116-14 155 0M280 66v88M203 76l77 78 77-78" fill="none" stroke="#202020" strokeOpacity=".55" strokeWidth="1.5" />
          <path d="m125 154 128 220m182-220L307 374M203 144l58 229m96-229-58 229" fill="none" stroke="#c8c8c8" strokeWidth="1.25" />
          <ellipse cx="280" cy="364" rx="78" ry="23" fill="url(#canTop)" stroke="#efefef" strokeWidth="1.5" />
          <path d="M202 364v167c0 13 35 24 78 24s78-11 78-24V364c0 13-35 24-78 24s-78-11-78-24Z" fill="url(#canBody)" />
          <ellipse cx="280" cy="364" rx="78" ry="23" fill="url(#canTop)" stroke="#efefef" strokeWidth="1.5" />
          <ellipse cx="280" cy="364" rx="54" ry="13" fill="none" stroke="#525252" strokeWidth="1.5" />
          <path d="M202 402c0 13 35 24 78 24s78-11 78-24M202 495c0 13 35 24 78 24s78-11 78-24M202 531c0 13 35 24 78 24s78-11 78-24" fill="none" stroke="#4c4c4c" strokeOpacity=".65" />
          <path d="M224 390v137" stroke="#fff" strokeOpacity=".42" strokeWidth="3" />
          <rect x="239" y="437" width="82" height="43" rx="1" fill="#0a0a0a" />
          <text x="280" y="454" fill="#ffffff" textAnchor="middle" fontSize="10" fontFamily="monospace" letterSpacing="2">CANSAT</text>
          <text x="280" y="469" fill="#c8c8c8" textAnchor="middle" fontSize="8" fontFamily="monospace" letterSpacing="1">CANCELONI.GRAX</text>
          <path d="M270 341v-19h20v19" fill="none" stroke="#d5d5d5" strokeWidth="2" />
          <circle cx="280" cy="319" r="4" fill="#dedede" />
        </g>

        <g className="visual-label visual-label--t">
          <path d="M105 311h67l32 42" fill="none" stroke="#696969" strokeDasharray="2 5" />
          <circle cx="82" cy="311" r="23" fill="#101010" stroke="#505050" />
          <text x="82" y="317" fill="#e5e5e5" textAnchor="middle" fontSize="16" fontFamily="monospace">T</text>
        </g>
        <g className="visual-label visual-label--p">
          <path d="M455 299h-63l-34 58" fill="none" stroke="#696969" strokeDasharray="2 5" />
          <circle cx="478" cy="299" r="23" fill="#101010" stroke="#505050" />
          <text x="478" y="305" fill="#e5e5e5" textAnchor="middle" fontSize="16" fontFamily="monospace">P</text>
        </g>
        <g className="visual-label visual-label--h">
          <path d="M111 512h59l32-27" fill="none" stroke="#696969" strokeDasharray="2 5" />
          <circle cx="88" cy="512" r="23" fill="#101010" stroke="#505050" />
          <text x="88" y="518" fill="#e5e5e5" textAnchor="middle" fontSize="16" fontFamily="monospace">h</text>
        </g>
        <g className="visual-label visual-label--gps">
          <path d="M442 535h-50l-34-43" fill="none" stroke="#696969" strokeDasharray="2 5" />
          <circle cx="465" cy="535" r="29" fill="#101010" stroke="#505050" />
          <text x="465" y="540" fill="#e5e5e5" textAnchor="middle" fontSize="11" fontFamily="monospace">GPS</text>
        </g>
      </svg>
      {!embedded && (
        <figcaption>{c.visualCaption}</figcaption>
      )}
    </Tag>
  );
}
