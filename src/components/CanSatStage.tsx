import { useEffect, useId, useRef, useState } from "react";
import { CanSatVisual } from "./CanSatVisual";
import type { CanSatSceneController } from "./cansat/createCanSatScene";
import { useI18n } from "../i18n";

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
  const { messages } = useI18n();
  const c = messages.components;
  const viewportRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<CanSatSceneController | null>(null);
  const reducedRef = useRef(prefersReducedMotion());
  const compactRef = useRef(prefersCompactScene());
  const [mode, setMode] = useState<StageMode>("static");
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion);
  const [compact, setCompact] = useState(prefersCompactScene);
  const [armed, setArmed] = useState(false);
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

  const hint = mode === "ready"
    ? reducedMotion
      ? ""
      : ""
    : compact
      ? c.stageCompactHint
      : c.stageLoadingHint;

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
          aria-label={c.stageViewportAria}
          aria-describedby={hintId}
        />
      </div>

      <div className="cansat-stage__controls">
        {compact && mode !== "ready" && mode !== "loading" && (
          <button type="button" className="button button--ghost cansat-stage__action" onClick={() => setArmed(true)}>
            {c.stageShow3d}
          </button>
        )}
        {mode === "loading" && <p className="cansat-stage__status">{c.stageLoading}</p>}
        {mode === "error" && (
          <p className="cansat-stage__status" role="status">
            {c.stageError}
          </p>
        )}
        <p id={hintId} className="cansat-stage__hint">{hint}</p>
      </div>

      <figcaption id={captionId}>{c.stageCaption}</figcaption>
    </figure>
  );
}
