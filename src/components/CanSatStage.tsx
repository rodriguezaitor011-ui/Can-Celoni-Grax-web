import { useEffect, useId, useRef, useState } from "react";
import { missionVariables } from "../content";
import { CanSatVisual } from "./CanSatVisual";
import type { CanSatSceneController } from "./cansat/createCanSatScene";

type StageMode = "static" | "loading" | "ready" | "error";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function prefersCompactScene() {
  const narrow = window.matchMedia("(max-width: 760px)").matches;
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
  return narrow || saveData;
}

export function CanSatStage() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<CanSatSceneController | null>(null);
  const reducedRef = useRef(prefersReducedMotion());
  const compactRef = useRef(prefersCompactScene());
  const [mode, setMode] = useState<StageMode>("static");
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion);
  const [compact, setCompact] = useState(prefersCompactScene);
  const [armed, setArmed] = useState(false);
  const [live, setLive] = useState("");
  const captionId = useId();
  const hintId = useId();

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compactQuery = window.matchMedia("(max-width: 760px)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const sync = () => {
      const nextReduced = motion.matches;
      const nextCompact = compactQuery.matches || connection?.saveData === true;
      reducedRef.current = nextReduced;
      compactRef.current = nextCompact;
      setReducedMotion(nextReduced);
      setCompact(nextCompact);
    };
    sync();
    motion.addEventListener("change", sync);
    compactQuery.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      compactQuery.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (compact) return;
    const node = viewportRef.current?.closest(".cansat-stage");
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setArmed(true);
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [compact]);

  useEffect(() => {
    if (!armed) return;
    const host = viewportRef.current;
    if (!host) return;
    let cancelled = false;
    setMode("loading");

    void import("./cansat/createCanSatScene")
      .then(({ createCanSatScene }) =>
        createCanSatScene(host, {
          reducedMotion: reducedRef.current,
          mobile: compactRef.current || window.matchMedia("(max-width: 760px)").matches,
        }),
      )
      .then((controller) => {
        if (cancelled || !controller) {
          controller?.dispose();
          if (!cancelled) setMode("error");
          return;
        }
        sceneRef.current = controller;
        setMode("ready");
      })
      .catch(() => {
        if (!cancelled) setMode("error");
      });

    return () => {
      cancelled = true;
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [armed]);

  useEffect(() => {
    sceneRef.current?.setReducedMotion(reducedMotion);
  }, [reducedMotion, mode]);

  useEffect(() => {
    const host = viewportRef.current;
    if (!host || mode !== "ready") return;
    const observer = new IntersectionObserver((entries) => {
      sceneRef.current?.setVisible(entries.some((entry) => entry.isIntersecting));
    });
    observer.observe(host);
    return () => observer.disconnect();
  }, [mode]);

  function replay() {
    sceneRef.current?.replayDeploy();
    setLive(
      reducedMotion
        ? "El paracaigudes es mostra desplegat, sense animació."
        : "S'ha tornat a iniciar el desplegament del paracaigudes.",
    );
  }

  const hint = mode === "ready"
    ? reducedMotion
      ? "Arrossega o usa les fletxes per girar. Sense rotació automàtica."
      : "Arrossega o usa les fletxes per girar. La rotació automàtica és molt lenta i es pausa en interactuar."
    : compact
      ? "Alternativa estàtica. El model 3D només es carrega si el demanes."
      : "S'està preparant el model 3D. Mentrestant es mostra la il·lustració estàtica.";

  return (
    <figure className={`cansat-stage${mode === "ready" ? " is-ready" : ""}`} aria-labelledby={captionId}>
      <div className="cansat-stage__frame">
        <div className="cansat-stage__fallback" hidden={mode === "ready"}>
          <CanSatVisual embedded />
        </div>
        <div
          ref={viewportRef}
          className="cansat-viewport"
          tabIndex={mode === "ready" ? 0 : -1}
          aria-hidden={mode !== "ready" ? true : undefined}
          aria-label="Model conceptual del CanSat. No és una representació tècnica del prototip."
          aria-describedby={hintId}
        />
      </div>

      <ul className="cansat-callouts" aria-label="Variables confirmades, sense valors mesurats">
        {missionVariables.map((variable) => (
          <li key={variable.title}>{variable.title}</li>
        ))}
      </ul>

      <div className="cansat-stage__controls">
        {compact && mode !== "ready" && mode !== "loading" && (
          <button type="button" className="button button--ghost cansat-stage__action" onClick={() => setArmed(true)}>
            Mostra el model 3D
          </button>
        )}
        {mode === "loading" && <p className="cansat-stage__status">S'està carregant el model…</p>}
        {mode === "error" && (
          <p className="cansat-stage__status" role="status">
            El model 3D no s'ha pogut carregar. Es manté la il·lustració estàtica.
          </p>
        )}
        {mode === "ready" && (
          <button type="button" className="button button--ghost cansat-stage__action" onClick={replay}>
            Torna a veure el desplegament
          </button>
        )}
        <p id={hintId} className="cansat-stage__hint">{hint}</p>
      </div>

      <p className="sr-only" aria-live="polite">{live}</p>
      <figcaption id={captionId}>Il·lustració conceptual · No representa el disseny tècnic del prototip</figcaption>
    </figure>
  );
}
