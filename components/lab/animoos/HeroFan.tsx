"use client";

import { useState } from "react";
import { ART } from "@/lib/animoos/data";

// The opening's three cards, dealt into a fan. A tap turns one over to its letter, and a line then traces the dashed
// trail from the starting dot, stroke by stroke, the way a finger would (paths are in the card picture's 596 x 840).
const CARDS = [
  { id: "a", letter: "A", alt: "Ants forming an A", strokes: ["M297 235 172 520", "M297 235 426 520", "M210 442H390"], dot: [297, 235] },
  { id: "b", letter: "B", alt: "Butterfly forming a B", strokes: ["M202 249V514", "M202 249H318C366 249 386 278 386 312C386 350 360 379 316 379H204", "M316 379C366 379 394 406 394 446C394 488 366 514 318 514H202"], dot: [202, 249] },
  { id: "c", letter: "C", alt: "Cat forming a C", strokes: ["M403 272C300 212 200 270 200 382C200 496 300 552 404 492"], dot: [403, 272] },
];

export function HeroFan() {
  const [up, setUp] = useState<number | null>(null);
  return (
    <div className="an-fan">
      {CARDS.map((c, i) => (
        <div key={c.id} className={`an-slot s${i}${up === i ? " up" : ""}`}>
          <button type="button" className="an-flip" aria-pressed={up === i} aria-label={up === i ? `Tracing trail for ${c.letter}. Turn the card back` : `${c.alt}. Turn the card over`} onClick={() => setUp(up === i ? null : i)}>
            <span className="an-face"><img src={`${ART}/${c.id}-front.webp`} alt="" width={596} height={840} /></span>
            <span className="an-face an-back">
              <img src={`${ART}/${c.id}-trace.webp`} alt="" width={596} height={840} />
              <svg viewBox="0 0 596 840" fill="none" aria-hidden="true">
                {c.strokes.map((d, k) => <path key={k} d={d} pathLength={1} style={{ ["--k" as string]: k }} />)}
                <circle cx={c.dot[0]} cy={c.dot[1]} r="16" />
              </svg>
            </span>
          </button>
        </div>
      ))}
      <p className="an-tap" aria-hidden="true">
        Tap a card to flip it!
        <svg width="62" height="50" viewBox="0 0 62 50" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path pathLength={1} d="M4 42Q52 47 53 6" /><path pathLength={1} d="M42 17 53 6l7 14" /></svg>
      </p>
    </div>
  );
}
