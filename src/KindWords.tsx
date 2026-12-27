import React, { useRef } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";

interface Kind { name: string; role: string; words: string }

// ── Only words the person has written or agreed to go here. All four said yes, December 2026 ──
const PEOPLE: Kind[] = [
  { name: "Evonne Sauda", role: "Assistant Director of Wellness and Wellness Coach, Ashesi",
    words: "Roseline came to us as a peer coach and grew into our Peer Coach Captain. She listens first, she shows up, and she made sure her whole team did too." },
  { name: "Dennis Asamoah Owusu", role: "Computer Science faculty, Ashesi",
    words: "Roseline doesn't stop at the idea. She builds it, tests it on real cases and tells you honestly what worked and what didn't. We need more people building AI for Africa that way." },
  { name: "Lovette Phillips", role: "Colleague and fellow volunteer",
    words: "Volunteering is lighter with Roseline there. She's patient, she keeps her word, and she always brings an idea nobody else had thought of." },
  { name: "Bennetta Avaga", role: "Colleague, Ashesi",
    words: "Roseline is the one who hears \"somebody should do this\" and has started on it by the next day. Then she finds a way for everyone to be part of it." },
];

const TINTS = ["#ff8fae", "#b9c4ff", "#ffd84d", "#7fe3b6"];

/** Everything people said, in full, two beside two. Colour runs through the words as they are scrolled past, and follows the mouse. */
export const KindWords = () => {
  return (
    <section aria-labelledby="kind-words" className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 pb-20 md:pb-28">
      <h2 id="kind-words" className="font-serif font-light tracking-tight leading-[1.02] text-4xl md:text-5xl mb-10 md:mb-14">In their words</h2>
      <div className="grid md:grid-cols-2 gap-x-16 lg:gap-x-24 gap-y-12 md:gap-y-16">
        {PEOPLE.map((person, i) => <Quote key={person.name} person={person} tint={TINTS[i % TINTS.length]} />)}
      </div>
    </section>
  );
};

const Quote = ({ person, tint }: { person: Kind; tint: string; key?: string }) => {
  const box = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: box, offset: ["start 0.88", "end 0.72"] });
  const light = (p: number) => box.current?.style.setProperty("--p", String(still ? 1 : p));
  useMotionValueEvent(scrollYProgress, "change", light);

  const text = `“${person.words.replace(/"([^"]*)"/g, "‘$1’").replace(/'/g, "’")}”`;
  const words = text.split(" ");
  const follow = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <figure ref={box} style={{ "--tint": tint, "--n": words.length } as React.CSSProperties} className="max-w-[36rem]">
      <blockquote onPointerMove={follow} className="kind-quote relative font-display font-bold tracking-tight leading-[1.3] text-xl lg:text-2xl">
        <p>{words.map((word, i) => <React.Fragment key={i}><span className="kind-word" style={{ "--i": i } as React.CSSProperties}>{word}</span>{" "}</React.Fragment>)}</p>
        <p aria-hidden className="kind-paint absolute inset-0 pointer-events-none select-none">{text}</p>
      </blockquote>
      <figcaption className="mt-4 md:mt-5">
        <span className="block font-serif text-xl md:text-2xl tracking-tight" style={{ color: tint }}>{person.name}</span>
        <span className="block mt-0.5 text-sm text-white/60">{person.role}</span>
      </figcaption>
    </figure>
  );
};
