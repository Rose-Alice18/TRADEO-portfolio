import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { KetaScene } from "./KetaScene";
import { EndButtons, PlayIcon, SpeedButton, storySpeed } from "./StorySpeed";
import { scrollToY } from "./smoothScroll";

gsap.registerPlugin(ScrollTrigger);

interface Moment {
  year?: string;    // set on the first moment of each year; shown large
  when: string;
  title: string;
  text: string;
  picture: string;  // a file in public/images/story, or any image address. Swap a drawing for a real photo here.
  small?: boolean;
  link?: string;
  linkName?: string; // when the link isn't to the title itself
}

// ── Edit the timeline here. Keep it in date order ──
const MOMENTS: Moment[] = [
  { year: "Keta", when: "Primary and junior high school", title: "Keta Convent Girls", picture: "convent.webp",
    text: "Where it all started, by the sea in the Volta Region. I was the library prefect." },
  { when: "Growing up in Keta", title: "Keta Community Library", picture: "library.webp", small: true,
    text: "Recognised for reading and for always being there." },
  { year: "2018", when: "2018 to 2021, Akwatia", title: "St. Rose's Senior High School", picture: "roses.webp",
    text: "General Science. Graphic designer for the Child Rights Club, vice president of the Arts Club and member of the live band." },
  { when: "In high school", title: "Shout Out letter papers", picture: "shout-out.webp",
    text: "Designed, drew and sold writing paper for the letters students sent between schools." },
  { year: "2021", when: "St. Rose's", title: "Best Student in Creative Arts", picture: "creative-arts.webp", small: true,
    text: "A General Science student, recognised for the arts." },
  { year: "2022", when: "Berekuso", title: "Ashesi University", picture: "ashesi.webp",
    text: "Accepted as a Mastercard Foundation Scholar to study Management Information Systems." },
  { year: "2023", when: "February to December", title: "Welfare Committee, Student Council", picture: "welfare.webp", small: true,
    text: "Organised events on mental health and inclusivity." },
  { year: "2024", when: "January to December", title: "Academic Committee, Student Council", picture: "academic.webp", small: true,
    text: "Worked with administration on scheduling conflicts through a difficult trimester." },
  { when: "2024", title: "FrɛDoctor, now LyluHealth", picture: "fredoctor.webp",
    text: "Founded an AI health triage platform for Ghana. Later pitched at AHCI Demo Day, in May 2026." },
  { when: "From September 2024", title: "Teaching assistant at Twafoman", picture: "teaching.webp",
    text: "Volunteered at Twafoman Senior High Technical School: English, essay writing and WASSCE preparation." },
  { when: "At Twafoman", title: "Soap-making project", picture: "soap.webp",
    text: "Taught students to make soap, sanitizer, detergent and softener." },
  { when: "At Twafoman", title: "Sanitation club", picture: "sanitation.webp", small: true,
    text: "Set up the club at the school." },
  { when: "Volunteering", title: "HIECH Foundation", picture: "hiech.webp", small: true,
    text: "A Ghanaian nonprofit that supports children through education and outreach." },
  { when: "Late 2024, still active", title: "Lettered Petals", picture: "lettered-petals.webp",
    text: "Founded it to bring letter writing back at Ashesi: handwritten letters, scrolls and message jars, tied with twine." },
  { year: "2025", when: "January to December", title: "Entrepreneurship Committee, Student Council", picture: "entrepreneurship.webp", small: true,
    text: "Designed monitoring and reporting for student business loans." },
  { when: "At Ashesi", title: "Peer coach, then Peer Coach Captain", picture: "peer-coach.webp", small: true,
    text: "With the Coaching, Counselling and Academic Advising Unit." },
  { when: "2025", title: "PERPway", picture: "perpway.webp",
    text: "Founded a way to book campus rides and deliveries, by app and by USSD. It's coming back as PERP: Personalised Easy Rides and Packages." },
  { when: "May to August", title: "Nokwary Technologies", picture: "nokwary.svg", small: true,
    text: "Software engineer intern. My first professional development role." },
  { when: "2025", title: "BashcoFreeze, second place", picture: "bashcofreeze.webp",
    text: "Led the project and pitched it at an international convening of Mastercard Foundation Scholars." },
  { when: "2025 to 2026", title: "Agent Mrika", picture: "agent-mrika.webp",
    text: "My capstone research, an AI agent that replies to customers for small businesses. Selected for the National Conference on Undergraduate Research 2026." },
  { year: "2026", when: "Ashesi University", title: "BSc Management Information Systems", picture: "graduation.svg",
    text: "Graduated as a Mastercard Foundation Scholar, on the Dean's List from 2024 to 2026." },
  { when: "Since June 2026", title: "Veelake AI", picture: "veelake.webp",
    text: "Co-founder and Chief Business Officer." },
  { when: "Since September 2026", title: "Warren Library, Ashesi", picture: "warren-library.webp",
    text: "Library assistant, for national service. The library prefect is back in the library." },
  { when: "Now", title: "Some of the projects I'm working on", picture: "saynest.webp", link: "https://saynest.me", linkName: "SayNest",
    text: "SayNest, for looking up and keeping new words. SunHarv, a solar drying project in Techiman." },
];

const SCREENS_A_SECOND = 0.285; // how fast it plays at normal speed

const source = (picture: string) => (/^(https?:|\/)/.test(picture) ? picture : `/images/story/${picture}`);

const YEARS = MOMENTS.flatMap((m, i) => (m.year ? [{ name: m.year, index: i }] : []));

/** The shore at Keta, then every moment in date order along one line that draws itself with the scroll, or plays by itself. */
export const StoryTimeline = () => {
  const list = useRef<HTMLOListElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const player = useRef({ toggle: () => {}, play: (_: 1 | -1) => {}, go: (_: number) => {}, pause: () => {} });
  const [playing, setPlaying] = useState<0 | 1 | -1>(0); // 1 travels down the timeline, -1 back up
  const [showBar, setShowBar] = useState(false);
  const [year, setYear] = useState(YEARS[0].name);

  useEffect(() => {
    const ol = list.current!;
    const drawn = line.current!;
    const items = [...ol.children].filter((el): el is HTMLElement => el.tagName === "LI");
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const draw = (progress: number) => {
        const reach = progress * ol.offsetHeight;
        drawn.style.transform = `scaleY(${progress})`;
        items.forEach(li => li.toggleAttribute("data-reached", li.offsetTop + li.offsetHeight / 2 <= reach + 1));
      };
      draw(0);
      ScrollTrigger.create({ trigger: ol, start: "top 65%", end: "bottom 65%", onUpdate: self => draw(self.progress), onRefresh: self => draw(self.progress) });
    });
    mm.add("(prefers-reduced-motion: reduce)", () => {
      drawn.style.transform = "none";
      items.forEach(li => li.setAttribute("data-reached", ""));
    });
    return () => mm.revert();
  }, []);

  // Play, up, down and years: travel the timeline without scrolling by hand
  useEffect(() => {
    const items = [...list.current!.children].filter((el): el is HTMLElement => el.tagName === "LI");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const off = new AbortController();
    let frame = 0, last = 0, position = 0;
    let direction: 1 | -1 = 1;

    // Where to scroll so that a moment sits in the middle of the screen
    const stopAt = (i: number) => { const r = items[i].getBoundingClientRect(); return r.top + scrollY + r.height / 2 - innerHeight / 2; };
    const nearest = () => items.reduce((best, _, i) => (Math.abs(stopAt(i) - scrollY) < Math.abs(stopAt(best) - scrollY) ? i : best), 0);
    const pause = () => { cancelAnimationFrame(frame); frame = 0; setPlaying(0); };
    const go = (i: number) => {
      pause();
      const y = stopAt(i), seconds = still ? 0 : Math.min(1.6, 0.7 + Math.abs(y - scrollY) / innerHeight * 0.08) / storySpeed();
      scrollToY(y, seconds);
    };
    const tick = (now: number) => {
      const seconds = Math.min(0.05, (now - last) / 1000);
      last = now;
      position += direction * innerHeight * SCREENS_A_SECOND * storySpeed() * seconds;
      const end = stopAt(direction > 0 ? items.length - 1 : 0);
      const arrived = direction > 0 ? position >= end : position <= end;
      scrollToY(arrived ? end : position, 0);
      if (arrived) return pause();
      frame = requestAnimationFrame(tick);
    };
    const play = (way: 1 | -1) => {
      cancelAnimationFrame(frame);
      direction = way;
      position = scrollY;
      last = performance.now();
      setPlaying(way);
      frame = requestAnimationFrame(tick);
    };
    player.current = {
      go,
      pause,
      // An arrow starts that way, turns the journey round, or pauses it if it was already going that way
      play: way => (frame && direction === way ? pause() : play(way)),
      // Play carries on the way it was last going; from the very end it starts again
      toggle: () => {
        if (frame) return pause();
        if (scrollY >= stopAt(items.length - 1) - 4) { scrollToY(stopAt(0), 0); return play(1); }
        play(scrollY <= stopAt(0) + 4 ? 1 : direction);
      },
    };
    // Any scrolling by hand takes over
    const takeOver = () => { direction = 1; if (frame) pause(); };
    addEventListener("wheel", takeOver, { passive: true, signal: off.signal });
    addEventListener("touchmove", takeOver, { passive: true, signal: off.signal });
    addEventListener("keydown", e => { if (!(e.target as HTMLElement).closest?.("button")) takeOver(); }, { signal: off.signal });
    const track = () => {
      const i = nearest();
      setYear([...YEARS].reverse().find(y => y.index <= i)!.name);
    };
    const watch = ScrollTrigger.create({ trigger: list.current!, start: "top bottom", end: "bottom top", onUpdate: track });
    // Only while the timeline fills the screen, so it never sits on the film's own buttons
    const bar = ScrollTrigger.create({ trigger: list.current!.closest("section")!, start: "top 25%", end: "bottom 70%", onToggle: self => setShowBar(self.isActive), onRefresh: self => setShowBar(self.isActive) });
    return () => { cancelAnimationFrame(frame); off.abort(); watch.kill(); bar.kill(); };
  }, []);

  return (
    <section id="timeline" aria-label="Timeline" className="relative bg-[#f0bd6a] text-[#1b1238]">
      {/* keeps the site menu readable while the timeline passes beneath it */}
      <div aria-hidden className="absolute inset-0 z-10 pointer-events-none">
        <div className="sticky top-0 h-32" style={{ background: "linear-gradient(#f0bd6a 62%, rgba(240,189,106,0))" }} />
      </div>
      <KetaScene />
      <div className="max-w-[1240px] mx-auto px-6 md:px-20 xl:px-12 pt-10 md:pt-16 pb-32 md:pb-44">
        <ol ref={list} className="relative">
          <div aria-hidden className="absolute top-0 bottom-0 left-[7px] md:left-1/2 md:-ml-[2px] w-1 rounded-full bg-[#1b1238]/15">
            <div ref={line} className="h-full w-full rounded-full bg-[#b3124f] origin-top" />
          </div>
          {MOMENTS.map((m, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={m.title} className="group relative pl-10 md:pl-0 py-8 md:py-10 grid md:grid-cols-2 gap-6 md:gap-28 xl:gap-36 items-center">
                <span aria-hidden className="absolute left-0 md:left-1/2 md:-ml-[9px] top-11 md:top-1/2 md:-mt-[9px] w-[18px] h-[18px] rounded-full border-4 border-[#1b1238]/30 bg-[#f0bd6a] transition-[background-color,border-color,transform] duration-500 group-data-[reached]:bg-[#b3124f] group-data-[reached]:border-[#b3124f] group-data-[reached]:scale-125" />
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7 }}
                  className={"w-full max-w-md " + (flip ? "md:order-2" : "md:justify-self-end")}>
                  {m.year && <p className="font-serif font-light tracking-tight leading-none text-6xl md:text-7xl xl:text-8xl text-[#b3124f] mb-5">{m.year}</p>}
                  <p className="mb-2 font-medium">{m.when}</p>
                  <h3 className="font-serif tracking-tight leading-tight text-[1.75rem] md:text-3xl text-balance">{m.title}</h3>
                  <p className="mt-3 text-base md:text-[17px] leading-relaxed">{m.text}</p>
                  {m.link && <a href={m.link} target="_blank" rel="noreferrer" className="inline-block mt-3 py-1 font-medium underline underline-offset-4 decoration-2 decoration-[#b3124f]">Visit {m.linkName ?? m.title}</a>}
                </motion.div>
                <motion.img src={source(m.picture)} alt="" loading="lazy" width={760} height={760}
                  initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, delay: 0.08 }}
                  className={"aspect-square h-auto object-cover rounded-[2rem] " + (m.small ? "w-44 md:w-60 " : "w-full max-w-[300px] md:max-w-[380px] ") + (flip ? "md:order-1 md:justify-self-end" : "")} />
              </li>
            );
          })}
        </ol>
        <p className="pl-10 md:pl-0 mt-8 md:text-center font-serif font-light tracking-tight text-3xl md:text-5xl">And there's more to come.</p>
      </div>

      <div className="sticky bottom-0 h-0 z-20">
        <div className={"film-bar transition-[opacity,visibility] duration-300 " + (showBar ? "" : "opacity-0 invisible")}>
          <button type="button" className="film-play" data-playing={playing !== 0 || undefined} aria-label={playing ? "Pause" : "Play the timeline"} onClick={() => player.current.toggle()}>
            <PlayIcon />
          </button>
          <span className="film-steps">
            <button type="button" aria-label="Play upwards" aria-pressed={playing === -1} onClick={() => player.current.play(-1)}><svg viewBox="0 0 24 24"><path d="M5 15l7-7 7 7" /></svg></button>
            <button type="button" aria-label="Play downwards" aria-pressed={playing === 1} onClick={() => player.current.play(1)}><svg viewBox="0 0 24 24"><path d="M5 9l7 7 7-7" /></svg></button>
          </span>
          <SpeedButton />
          <EndButtons first={() => player.current.pause()} />
          <nav aria-label="Years">
            {YEARS.map(y => <button key={y.name} type="button" aria-current={y.name === year ? "step" : undefined} onClick={() => player.current.go(y.index)}>{y.name}</button>)}
          </nav>
        </div>
      </div>
    </section>
  );
};
