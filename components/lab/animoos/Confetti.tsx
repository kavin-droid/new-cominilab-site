"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

const COLOURS = ["#4ac1bd", "#ffc23d", "#ff7eb6", "#a98bff", "#7ed957", "#fff186"];
type Piece = { id: number; style: CSSProperties };

/** a small burst of paper: `burst(n)` drops n pieces over the nearest positioned box, gone after two seconds */
export function useConfetti() {
  const [pieces, setPieces] = useState<Piece[]>([]);
  const id = useRef(0);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  const burst = useCallback((n: number) => {
    const first = id.current;
    const more = Array.from({ length: n }, (_, i) => ({
      id: id.current++,
      style: {
        left: `${12 + Math.random() * 76}%`,
        background: COLOURS[i % COLOURS.length],
        animationDuration: `${1.1 + Math.random() * 0.8}s`,
        animationDelay: `${Math.random() * 0.15}s`,
        ["--r" as string]: `${360 + Math.random() * 360}deg`,
        ["--dx" as string]: `${(Math.random() - 0.5) * 90}px`,
      },
    }));
    setPieces((p) => [...p, ...more]);
    timers.current.push(window.setTimeout(() => setPieces((p) => p.filter((x) => x.id < first || x.id >= first + n)), 2200));
  }, []);
  const confetti = <span className="an-confetti" aria-hidden="true">{pieces.map((p) => <i key={p.id} style={p.style} />)}</span>;
  return { burst, confetti };
}
