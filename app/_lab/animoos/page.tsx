// Animoos (owner, 2026-12-17): a printed card game for children learning letters, with three little games to try and a
// way to ask for a test deck. The words and games are the hand-off page's; the header, footer, type, buttons and motion
// are the site's.
import type { Metadata } from "next";
import { HeroFan } from "@/components/lab/animoos/HeroFan";
import { MeetGame } from "@/components/lab/animoos/MeetGame";
import { MatchGames } from "@/components/lab/animoos/MatchGames";
import { ArrowDown } from "@/components/lab/Icons";
import "./animoos.css";

export const metadata: Metadata = {
  title: "Animoos",
  description: "Find the letters hiding in animals. Play three free games and help Comini test its first deck of Animoos.",
};

const FORM_URL = "https://forms.gle/hcLT3pt43aVFWqtf6";

export default function AnimoosPage() {
  return (
    <main className="an">
      <section className="an-hero" aria-labelledby="an-title">
        <div className="lab-wrap an-hero-in">
          <div className="an-copy">
            <span className="lab-note an-rise">A card game for little readers</span>
            <h1 id="an-title" className="lab-h1"><span className="an-line"><span>Meet the</span></span><span className="an-line"><span><span className="lab-mark">Animoos</span></span></span></h1>
            <p className="lab-lede an-rise">See the butterfly? Can you spot the <b>B</b> in its wings? Say <b>butterfly</b> slowly and listen for the sound at the start.</p>
            <a className="lab-btn lab-btn-teal an-rise" href="#meet">Play the games <ArrowDown /></a>
          </div>
          <HeroFan />
        </div>
      </section>

      <MeetGame />

      <section className="an-notes" aria-label="For parents">
        <div className="lab-wrap">
          <div className="an-note-row">
            <h2 className="an-h">Why animals?</h2>
            <div>
              <p>At Comini, we&rsquo;ve seen how easily children spot a familiar animal, even when a letter is still a puzzle. That observation, together with what we&rsquo;ve learned from the neuroscience of reading, got us wondering. What if the picture itself took the shape of the letter?</p>
              <p>Take the cat. Its curled back draws a <b>C</b>, and the first sound in <b>cat</b> is one you&rsquo;ll often hear that letter make.</p>
            </div>
          </div>
          <div className="an-note-row">
            <h2 className="an-h">Try it out loud</h2>
            <div>
              <p>Reading also involves pulling words apart into sounds and mushing them back together. Even before children know their letters, they can play along.</p>
              <p>Say the three sounds in <b>sun</b> slowly, leaving a little gap between them. <b>&ldquo;Sss &hellip; uh &hellip; nnn.&rdquo;</b> Can your child guess the word? Now swap roles.</p>
            </div>
          </div>
          <div className="an-note-row">
            <h2 className="an-h">Follow the dots</h2>
            <div>
              <p>Turn over an Animoo card. Invite your child to start at the dot and trace the trail with a finger. Feeling the shape as they follow it with their eyes gives them another way to remember it.</p>
            </div>
          </div>
        </div>
      </section>

      <MatchGames />

      <section className="an-notes" aria-labelledby="an-beyond">
        <div className="lab-wrap">
          <div className="an-note-row">
            <h2 id="an-beyond" className="an-h">Moving beyond letters</h2>
            <div>
              <p>Reading words is about matching letters to sounds and putting sounds together. Our matching gameplay allows for plenty of practice with this.</p>
              <p>We have an expansion kit (<b>Ditto Ditto</b>) for practice with blends, for kids who are ready for this.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="test" className="an-band an-test" aria-labelledby="an-test-h">
        <div className="lab-wrap">
          <span className="lab-note">Help us test the first batch</span>
          <h2 id="an-test-h" className="lab-h2">Play with a real deck</h2>
          <p>We&rsquo;re printing our first batch of Animoos and have about 15 copies for families to try. We&rsquo;d love to hear what your child spots straight away, what&rsquo;s tricky and what they want to play again.</p>
          <p><b>Comini parents</b>, please ping Sai for a free copy.</p>
          <p>Got this link on WhatsApp or found us another way? Let us know you&rsquo;re interested.</p>
          <a className="lab-btn lab-btn-teal" href={FORM_URL} target="_blank" rel="noopener">
            Fill in the Google Form
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
        </div>
      </section>
    </main>
  );
}
