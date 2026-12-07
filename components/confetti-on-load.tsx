"use client";

import { useEffect, useState } from "react";

type ConfettiComponent = typeof import("react-confetti").default;

export function ConfettiOnLoad() {
  const [Confetti, setConfetti] = useState<ConfettiComponent | null>(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let cancelled = false;

    const load = () => {
      void import("react-confetti").then((module) => {
        if (!cancelled) {
          setConfetti(() => module.default);
        }
      });
    };

    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(load, { timeout: 1500 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(id);
      };
    }

    const id = window.setTimeout(load, 200);
    return () => {
      cancelled = true;
      window.clearTimeout(id);
    };
  }, []);

  if (finished || !Confetti) {
    return null;
  }

  return (
    <Confetti
      width={window.innerWidth}
      height={window.innerHeight}
      recycle={false}
      aria-hidden="true"
      style={{ position: "fixed", pointerEvents: "none" }}
      onConfettiComplete={() => {
        setFinished(true);
      }}
    />
  );
}
