export function CanSatVisual() {
  return (
    <figure className="cansat-visual">
      <div className="visual-orbit visual-orbit--outer" aria-hidden="true" />
      <div className="visual-orbit visual-orbit--inner" aria-hidden="true" />
      <span className="visual-coordinate visual-coordinate--top" aria-hidden="true">CANSAT / 01</span>
      <span className="visual-coordinate visual-coordinate--side" aria-hidden="true">CIÈNCIA A ESCALA</span>
      <svg viewBox="0 0 560 610" role="img" aria-labelledby="cansat-illustration-title">
        <title id="cansat-illustration-title">Il·lustració conceptual d’un CanSat amb paracaigudes</title>
        <defs>
          <linearGradient id="canBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#eef4ec" />
            <stop offset="0.52" stopColor="#bac9c5" />
            <stop offset="1" stopColor="#728a88" />
          </linearGradient>
          <linearGradient id="canTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f8fbf4" />
            <stop offset="1" stopColor="#91a5a1" />
          </linearGradient>
          <linearGradient id="chute" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#a6ce5a" />
            <stop offset="0.5" stopColor="#d7ff8b" />
            <stop offset="1" stopColor="#91b94c" />
          </linearGradient>
        </defs>

        <g className="visual-stars" fill="#d7ff8b">
          <circle cx="76" cy="162" r="2" />
          <circle cx="467" cy="113" r="2" />
          <circle cx="487" cy="364" r="1.5" />
          <circle cx="96" cy="418" r="1.5" />
          <path d="M112 93v12m-6-6h12" stroke="#d7ff8b" strokeWidth="1.5" />
          <path d="M446 466v12m-6-6h12" stroke="#d7ff8b" strokeWidth="1.5" />
        </g>

        <g className="visual-assembly">
          <path d="M125 154C145 55 415 55 435 154c-48-18-89-18-155 0-65-18-107-18-155 0Z" fill="url(#chute)" />
          <path d="M125 154c39-14 74-10 155 0 81-10 116-14 155 0M280 66v88M203 76l77 78 77-78" fill="none" stroke="#18352f" strokeOpacity=".5" strokeWidth="2" />
          <path d="m125 154 128 220m182-220L307 374M203 144l58 229m96-229-58 229" fill="none" stroke="#dce8df" strokeWidth="1.5" />
          <ellipse cx="280" cy="364" rx="78" ry="23" fill="url(#canTop)" stroke="#ecf5ed" strokeWidth="2" />
          <path d="M202 364v167c0 13 35 24 78 24s78-11 78-24V364c0 13-35 24-78 24s-78-11-78-24Z" fill="url(#canBody)" />
          <ellipse cx="280" cy="364" rx="78" ry="23" fill="url(#canTop)" stroke="#ecf5ed" strokeWidth="2" />
          <ellipse cx="280" cy="364" rx="54" ry="13" fill="none" stroke="#526c68" strokeWidth="2" />
          <path d="M202 402c0 13 35 24 78 24s78-11 78-24M202 495c0 13 35 24 78 24s78-11 78-24M202 531c0 13 35 24 78 24s78-11 78-24" fill="none" stroke="#516c69" strokeOpacity=".65" />
          <path d="M224 390v137" stroke="#fff" strokeOpacity=".48" strokeWidth="4" />
          <rect x="239" y="437" width="82" height="43" rx="4" fill="#0b2226" />
          <text x="280" y="454" fill="#d7ff8b" textAnchor="middle" fontSize="10" fontFamily="monospace" letterSpacing="2">CANSAT</text>
          <text x="280" y="469" fill="#f3f6ef" textAnchor="middle" fontSize="8" fontFamily="monospace" letterSpacing="1">CANCELONI.GRAX</text>
          <path d="M270 341v-19h20v19" fill="none" stroke="#d5e2da" strokeWidth="3" />
          <circle cx="280" cy="319" r="5" fill="#d7ff8b" />
        </g>

        <g className="visual-label visual-label--t">
          <path d="M105 311h67l32 42" fill="none" stroke="#79928e" strokeDasharray="3 5" />
          <circle cx="82" cy="311" r="23" fill="#112c30" stroke="#47625e" />
          <text x="82" y="317" fill="#d7ff8b" textAnchor="middle" fontSize="16" fontFamily="monospace">T</text>
        </g>
        <g className="visual-label visual-label--p">
          <path d="M455 299h-63l-34 58" fill="none" stroke="#79928e" strokeDasharray="3 5" />
          <circle cx="478" cy="299" r="23" fill="#112c30" stroke="#47625e" />
          <text x="478" y="305" fill="#d7ff8b" textAnchor="middle" fontSize="16" fontFamily="monospace">P</text>
        </g>
        <g className="visual-label visual-label--h">
          <path d="M111 512h59l32-27" fill="none" stroke="#79928e" strokeDasharray="3 5" />
          <circle cx="88" cy="512" r="23" fill="#112c30" stroke="#47625e" />
          <text x="88" y="518" fill="#d7ff8b" textAnchor="middle" fontSize="16" fontFamily="monospace">h</text>
        </g>
        <g className="visual-label visual-label--gps">
          <path d="M442 535h-50l-34-43" fill="none" stroke="#79928e" strokeDasharray="3 5" />
          <circle cx="465" cy="535" r="29" fill="#112c30" stroke="#47625e" />
          <text x="465" y="540" fill="#d7ff8b" textAnchor="middle" fontSize="11" fontFamily="monospace">GPS</text>
        </g>
      </svg>
      <figcaption>Il·lustració conceptual · No representa el disseny tècnic del prototip</figcaption>
    </figure>
  );
}
