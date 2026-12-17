"use client";

import { useEffect, useRef, useState } from "react";
import { ART, DITTO, WORDS } from "@/lib/animoos/data";
import { ArrowRight } from "../Icons";
import { useConfetti } from "./Confetti";

// Two matching games, four rounds each: tap one thing on each card. A wrong pair shakes and clears; the right one pops
// and stays. After 7 quiet seconds, with the cards on screen, the pair glows.
const GAMES = [
  { name: "Animoo Ditto", level: "Included with Animoos · For pre-readers", help: "Tap one item on each card. Look for an Animoo and its letter, two identical letters or two of the same Animoo." },
  { name: "Ditto Ditto", level: "Ditto Ditto · For beginning readers", help: "Tap a picture on one card and the letter or letters that start its name on the other." },
];
const HINT_MS = 7000;
type Picks = [number | null, number | null];
const NONE: Picks = [null, null];

export function MatchGames() {
  const [game, setGame] = useState(0);
  const [round, setRound] = useState(0);
  const [picks, setPicks] = useState<Picks>(NONE);
  const [wrong, setWrong] = useState<Picks>(NONE);
  const [miss, setMiss] = useState(false); // the last pair was wrong: the words stay until the next tap
  const [done, setDone] = useState(false);
  const [hint, setHint] = useState(false);
  const [seen, setSeen] = useState(false);
  const [beat, setBeat] = useState(0); // every tap starts the hint's wait again
  const board = useRef<HTMLDivElement>(null);
  const nextBtn = useRef<HTMLButtonElement>(null);
  const { burst, confetti } = useConfetti();

  const rounds = game ? WORDS : DITTO;
  const last = round === rounds.length - 1;
  const answers = game ? WORDS[round].cards.map((c) => c.findIndex((x) => x.match)) : DITTO[round].cards.map((c) => c.match);

  useEffect(() => {
    const el = board.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.intersectionRatio >= 0.6), { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const t = !done && seen ? window.setTimeout(() => setHint(true), HINT_MS) : 0;
    return () => { window.clearTimeout(t); setHint(false); };
  }, [game, round, done, seen, beat]);
  useEffect(() => {
    if (wrong === NONE) return;
    const t = window.setTimeout(() => setWrong(NONE), 450);
    return () => window.clearTimeout(t);
  }, [wrong]);
  useEffect(() => { if (done) nextBtn.current?.focus({ preventScroll: true }); }, [done]);
  // the next round's cards are ready before they're dealt
  useEffect(() => {
    if (!seen || game || last) return;
    DITTO[round + 1].cards.forEach((c) => { new Image().src = c.img; });
  }, [seen, game, round, last]);

  const deal = (g: number, r: number) => { setGame(g); setRound(r); setPicks(NONE); setWrong(NONE); setMiss(false); setDone(false); };
  const tap = (side: 0 | 1, i: number) => {
    if (done) return;
    setBeat((b) => b + 1);
    setWrong(NONE);
    setMiss(false);
    const now: Picks = [...picks];
    now[side] = now[side] === i ? null : i;
    if (now[0] === null || now[1] === null) { setPicks(now); return; }
    if (now[0] === answers[0] && now[1] === answers[1]) { setPicks(now); setDone(true); burst(18); return; }
    setPicks(NONE);
    setWrong(now);
    setMiss(true);
  };
  const cls = (side: 0 | 1, i: number) => `an-tile${picks[side] === i ? (done ? " win" : " picked") : ""}${wrong[side] === i ? " wrong" : ""}${hint && !done && answers[side] === i ? " hint" : ""}`;

  return (
    <section id="play" className="an-band an-play" aria-labelledby="an-play-h" data-no-reveal>
      <div className="lab-wrap">
        <h2 id="an-play-h" className="lab-h2">Can you find the match?</h2>
        <div className="an-tabs" role="group" aria-label="Choose a game">
          {GAMES.map((g, i) => <button key={g.name} type="button" aria-pressed={game === i} onClick={() => i !== game && deal(i, 0)}>{g.name}</button>)}
        </div>
        <p className="an-level" aria-live="polite">{GAMES[game].level}</p>
        <p className="an-help">{GAMES[game].help}</p>
        <div className="an-tools">
          <b>Round {round + 1} of {rounds.length}</b>
          <button type="button" className="lab-link" disabled={done} onClick={() => (hint ? (setHint(false), setBeat((b) => b + 1)) : setHint(true))}>{done ? "Matched!" : hint ? "Hide hint" : "Show a hint"}</button>
        </div>
        <div className="an-board" ref={board}>
          {([0, 1] as const).map((side) => {
            const label = side ? "Right card" : "Left card";
            if (game) {
              return (
                <div key={`w${round}${side}`} className={`an-deal an-word side${side}`} role="group" aria-label={label}>
                  {WORDS[round].cards[side].map((x, i) => (
                    <button key={i} type="button" className={cls(side, i)} aria-pressed={picks[side] === i} onClick={() => tap(side, i)} style={{ ["--i" as string]: i }}>
                      {x.pic ? <img src={`${ART}/words/${x.pic}.webp`} alt={x.pic} /> : x.text}
                    </button>
                  ))}
                </div>
              );
            }
            const c = DITTO[round].cards[side];
            return (
              <div key={`d${round}${side}`} className={`an-deal an-ditto side${side}`} role="group" aria-label={label}>
                <img src={c.img} alt="" width={566} height={820} />
                {c.names.map((n, i) => (
                  <button key={n} type="button" className={cls(side, i)} aria-label={n} aria-pressed={picks[side] === i} onClick={() => tap(side, i)} style={{ left: `${5 + 46 * (i % 2)}%`, top: `${3.5 + 32 * Math.floor(i / 2)}%` }} />
                ))}
              </div>
            );
          })}
          {confetti}
        </div>
        <div className="an-result">
          <strong role="status">{done ? <span>{rounds[round].say}</span> : miss ? <span>Try another pair!</span> : null}</strong>
          {done ? <button ref={nextBtn} type="button" className="lab-btn lab-btn-teal" onClick={() => deal(game, last ? 0 : round + 1)}>{last ? "Play again" : "Next round"} <ArrowRight /></button> : null}
        </div>
      </div>
    </section>
  );
}
