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

/** Everything people said, in full and in large type. Colour runs through the words as they are scrolled past, and follows the mouse. */
export const KindWords = () => {
  return (
    <section aria-labelledby="kind-words" className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 pt-8 pb-28 md:pb-44">
      <h2 id="kind-words" className="font-serif font-light tracking-tight leading-[1.02] text-5xl md:text-7xl mb-16 md:mb-28">In their words</h2>
      <div className="flex flex-col gap-20 md:gap-32">
        {PEOPLE.map((person, i) => <Quote key={person.name} person={person} tint={TINTS[i % TINTS.length]} right={i % 2 === 1} />)}
      </div>
    </section>
  );
};

const Quote = ({ person, tint, right }: { person: Kind; tint: string; right: boolean; key?: string }) => {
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
    <figure ref={box} style={{ "--tint": tint, "--n": words.length } as React.CSSProperties} className={"max-w-[58rem] " + (right ? "md:ml-auto" : "")}>
      <blockquote onPointerMove={follow} className="kind-quote relative font-display font-bold tracking-tight leading-[1.16] text-[1.75rem] sm:text-4xl lg:text-[3.25rem]">
        <p>{words.map((word, i) => <React.Fragment key={i}><span className="kind-word" style={{ "--i": i } as React.CSSProperties}>{word}</span>{" "}</React.Fragment>)}</p>
        <p aria-hidden className="kind-paint absolute inset-0 pointer-events-none select-none">{text}</p>
      </blockquote>
      <figcaption className="mt-6 md:mt-9">
        <span className="block font-serif text-2xl md:text-3xl tracking-tight" style={{ color: tint }}>{person.name}</span>
        <span className="block mt-1 text-[15px] text-white/60">{person.role}</span>
      </figcaption>
    </figure>
  );
};
