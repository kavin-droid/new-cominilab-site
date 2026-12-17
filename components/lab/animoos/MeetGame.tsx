"use client";

import { useEffect, useRef, useState } from "react";
import { MEET } from "@/lib/animoos/data";
import { ArrowDown, ArrowRight, Check } from "../Icons";
import { useConfetti } from "./Confetti";

// Meet the Animoos: three cards, one at a time. The child taps the animal and what it's holding, hears (says) that both
// start the same way, then sees the letter the animal makes. After 6 quiet seconds the next thing to tap glows.
type Step = "intro" | "find" | "sound" | "letter" | "end";
type Key = "animal" | "object";
const HINT_MS = 6000;

const lead = (name: string) => <span><b>{name[0].toLowerCase()}</b>{name.slice(1)}</span>;

export function MeetGame() {
  const [step, setStep] = useState<Step>("intro");
  const [ci, setCi] = useState(0);
  const [found, setFound] = useState<Key[]>([]);
  const [hint, setHint] = useState(false);
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const { burst, confetti } = useConfetti();
  const card = MEET[ci];
  const want: Key | null = !found.includes("animal") ? "animal" : !found.includes("object") ? "object" : null;

  // both found: the names stay up a moment, then the sound they share
  useEffect(() => {
    if (step !== "find" || want) return;
    const t = window.setTimeout(() => { setStep("sound"); burst(10); }, 900);
    return () => window.clearTimeout(t);
  }, [step, want, burst]);

  // the hint waits only while the card is on screen
  useEffect(() => {
    const el = stage.current;
    if (step !== "find" || !el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.intersectionRatio >= 0.6), { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [step, ci]);
  useEffect(() => {
    const t = step === "find" && want && seen ? window.setTimeout(() => setHint(true), HINT_MS) : 0;
    return () => { window.clearTimeout(t); setHint(false); };
  }, [step, want, seen, ci]);

  // each step keeps the card and its button on screen
  useEffect(() => {
    const el = box.current;
    if (!el || !moved.current) return;
    const r = el.getBoundingClientRect();
    if (r.top < 68 || r.bottom > window.innerHeight) el.scrollIntoView({ block: r.height > window.innerHeight - 68 ? "start" : "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [step, ci]);

  const open = (i: number) => { moved.current = true; setCi(i); setFound([]); setSeen(false); setStep("find"); };
  const tap = (k: Key) => { if (step === "find" && !found.includes(k)) setFound((f) => [...f, k]); };
  const letter = () => { setStep("letter"); burst(14); };
  const next = () => { if (ci < MEET.length - 1) open(ci + 1); else { setStep("end"); burst(26); } };

  const title = step === "find" ? "What can you see?" : step === "sound" ? "Same sound!" : `Meet the letter ${card.letter}!`;
  const sound = <b>/{card.letter.toLowerCase()}/</b>;
  const line = step === "letter" ? <><b>{card.letter}</b> makes the {sound} sound in <b>{card.animal.name.toLowerCase()}</b> and <b>{card.object.name.toLowerCase()}</b>.</> : step === "sound" ? card.say : !found.length ? "Tap the animal, then what it’s holding." : want === "object" ? "Now tap what it’s holding." : want === "animal" ? "Now tap the animal." : "You found both!";

  return (
    <section id="meet" className="an-band an-meet" aria-label="Meet the Animoos" data-no-reveal>
      <div className="lab-wrap">
        <p className="an-set"><b>Animoos + Animoo Ditto</b>For pre-readers · Typically ages 4–5</p>
        <div className="an-meet-in" ref={box}>
          {step === "intro" ? (
            <div className="an-panel" key="intro">
              <span className="lab-note">Sneak peek: 3 cards</span>
              <h2 className="lab-h2">Can you spot the letter?</h2>
              <p className="an-sub">Find the animal and what it&rsquo;s holding. Say both names out loud. Can you hear the same sound at the start?</p>
              <div className="an-peek">{MEET.map((c) => <img key={c.letter} src={c.img} alt={c.animal.name} width={600} height={873} />)}</div>
              <div className="an-actions">
                <a className="lab-link" href="#play">Matching games <ArrowDown size={18} /></a>
                <button type="button" className="lab-btn lab-btn-teal" onClick={() => open(0)}>Start playing <ArrowRight /></button>
              </div>
            </div>
          ) : step === "end" ? (
            <div className="an-panel" key="end">
              <span className="lab-note">Sneak peek: 3 cards</span>
              <h2 className="lab-h2">You found all three!</h2>
              <p className="an-sub">A to Z, one playful card at a time.</p>
              <ul className="an-feat">
                {["Spot the letter in the animal’s shape.", "“What can you see?” They find it themselves.", "Flip the card to trace the letter.", "Screen-free, from A to Z."].map((t, i) => (
                  <li key={t} style={{ ["--i" as string]: i }}><Check size={22} />{t}</li>
                ))}
              </ul>
              <div className="an-actions">
                <button type="button" className="lab-btn lab-btn-white" onClick={() => open(0)}>Play again</button>
                <a className="lab-btn lab-btn-teal" href="#play">Matching games <ArrowDown /></a>
              </div>
            </div>
          ) : (
            <div className="an-turn" key="turn">
              <div className="an-prompt" aria-live="polite">
                <h2 className="an-h" key={step}>{title}</h2>
                <p>{line}</p>
              </div>
              <div className="an-dots" role="img" aria-label={`Card ${ci + 1} of ${MEET.length}`}>{MEET.map((c, i) => <i key={c.letter} className={i < ci ? "done" : i === ci ? "on" : ""} />)}</div>
              <div className="an-stage" ref={stage}>
                <div className="an-card" key={card.letter}>
                  <img src={card.img} alt="An Animoo card: find the animal and what it’s holding" width={600} height={873} />
                  {(["animal", "object"] as const).map((k) => card[k].boxes.map((b, i) => (
                    <button key={k + i} type="button" tabIndex={i || step !== "find" ? -1 : 0} disabled={step !== "find"} aria-label={card[k].name} aria-pressed={found.includes(k)} onClick={() => tap(k)}
                      className={`an-hot${found.includes(k) ? " found" : ""}${hint && want === k ? " hint" : ""}`}
                      style={{ left: `${b[0] * 100}%`, top: `${b[1] * 100}%`, width: `${(b[2] - b[0]) * 100}%`, height: `${(b[3] - b[1]) * 100}%` }} />
                  )))}
                  {step === "find" && found.map((k) => <span key={k} className={`an-chip ${k}`}>{card[k].name}</span>)}
                  {step === "sound" ? (
                    <div className="an-reveal" key="sound">
                      <span className="an-words">{lead(card.animal.name)} <em>and</em> {lead(card.object.name)}</span>
                      <span className="an-both">both start with<br />the {sound} sound</span>
                    </div>
                  ) : null}
                  {step === "letter" ? (
                    <div className="an-reveal" key="letter">
                      <span className="an-big">{card.letter}</span>
                      <span className="an-shape">{card.shape}</span>
                    </div>
                  ) : null}
                </div>
              </div>
              <div className="an-ctrl">
                {step === "sound" ? <button key="s" type="button" className="lab-btn lab-btn-teal" onClick={letter}>See the letter <ArrowRight /></button> : null}
                {step === "letter" ? <button key="l" type="button" className="lab-btn lab-btn-teal" onClick={next}>{ci < MEET.length - 1 ? "Next card" : "Finish"} <ArrowRight /></button> : null}
              </div>
            </div>
          )}
          {confetti}
        </div>
      </div>
    </section>
  );
}
