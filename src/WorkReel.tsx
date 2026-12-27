import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollToY } from "./smoothScroll";

gsap.registerPlugin(ScrollTrigger);

interface Project { id: string; title: string; category: string; description: string; image: string; link: string; year: string }

// The whole screen takes the colour of the project in front. All are pale enough for dark text.
export const COLOURS: Record<string, string> = {
  saynest: "#ffd84d", bashco: "#8ed8ee", "agent-mrika": "#b9c4ff", "lylu-summary": "#ffb3d1", sports: "#a8e0a4", laundry: "#9cc4ff", chatchain: "#c9b5ff", scrib: "#ffb27a", "doc-ai": "#a5efe3",
  "fit-inspire": "#ff9db0", pharmavault: "#b9e88f", josephine: "#f6d9b0", "ghana-gov": "#ffcf5c", breathtrack: "#a9dcff", recipe: "#ffb8a0",
};
const colourOf = (p: Project) => COLOURS[p.id] ?? "#dfe3e8";
const firstSentence = (text: string) => text.split(/(?<=\.) /)[0];
const isRepository = (link: string) => /github\.com\/[^/]+\/[^/]+/.test(link);
const isSite = (link: string) => !!link && !link.includes("github.com");

/** Opens the Work page: scrolling flies through the projects, and each brings its own colour. */
export const WorkReel = ({ projects }: { projects: Project[] }) => {
  const root = useRef<HTMLElement>(null);
  const jump = useRef((_: number) => {});
  const toggle = useRef(() => {});
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const section = root.current!;
    const n = projects.length;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mix = gsap.utils.interpolate(projects.map(colourOf));

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".reel-card");
      const words = gsap.utils.toArray<HTMLElement>(".reel-words");
      const index = section.querySelector<HTMLElement>("[data-reel-index]")!;
      const names = [...index.querySelectorAll<HTMLElement>("button")];
      const bars = [...index.querySelectorAll<HTMLElement>("i")];

      // ── Camera fly-through ──
      // Each card sits at depth i. The camera moves forward with the scroll: a card grows and slides out
      // past the left edge while the next arrives. At rest only one project is ever on screen.
      const FOCAL = 0.85; // lower = stronger zoom
      const MAX_SCALE = 9;
      let front = -1;
      let shown = -2; // whose words are up; -1 while between two projects

      const render = (p: number) => {
        // On wide screens the picture rests at the left margin; on phones it is centred
        const wide = innerWidth >= 768;
        const rest = wide ? Math.max(innerWidth * 0.065, 96) + cards[0].offsetWidth / 2 - innerWidth / 2 : 0;
        cards.forEach((card, i) => {
          const dz = i - p; // depth relative to the camera
          const scale = Math.min(MAX_SCALE, FOCAL / Math.max(0.09, FOCAL + dz));
          const gone = Math.min(1, -dz / 0.8);
          const opacity = dz >= 0 ? Math.min(1, Math.max(0, (0.85 - dz) / 0.45)) : gone < 0.4 ? 1 : Math.max(0, 1 - (gone - 0.4) / 0.35);
          gsap.set(card, {
            xPercent: -50, yPercent: -50, x: rest * scale, y: 0,
            scale, opacity, zIndex: Math.round(200 - dz * 10), visibility: opacity <= 0.015 ? "hidden" : "visible", force3D: true,
          });
        });
        section.style.backgroundColor = mix(n > 1 ? p / (n - 1) : 0);
        bars.forEach((bar, i) => { bar.style.transform = `scaleX(${Math.min(1, Math.max(0, p - i + 1))})`; });

        const now = Math.min(n - 1, Math.max(0, Math.round(p)));
        if (now !== front) {
          index.scrollTo({ left: names[now].offsetLeft - 8, behavior: still || front === -1 ? "auto" : "smooth" }); // on phones the row slides along
          front = now;
          names.forEach((name, i) => name.toggleAttribute("aria-current", i === now));
        }
        const up = still || Math.abs(p - now) < 0.28 ? now : -1;
        if (up === shown) return;
        const first = shown === -2;
        shown = up;
        words.forEach((w, i) => {
          const on = i === up;
          w.toggleAttribute("inert", !on);
          gsap.to(w, { autoAlpha: on ? 1 : 0, duration: first || still ? 0 : on ? 0.4 : 0.15, overwrite: "auto" });
          if (on && !first && !still) gsap.fromTo(w.querySelectorAll("[data-rise]"), { y: 24 }, { y: 0, duration: 0.6, ease: "power3.out", stagger: 0.05, overwrite: "auto" });
        });
      };
      render(0);

      // Snap by distance from the card we last rested on, not by GSAP's last-moment direction,
      // which Lenis's soft landing makes unreliable. Under NUDGE of a card it settles back.
      const NUDGE = 0.15;
      let restingCard = 0;
      const snapToCard = (progress: number) => {
        const p = progress * (n - 1);
        const moved = p - restingCard;
        let target = restingCard;
        if (Math.abs(moved) >= NUDGE) {
          target = moved > 0 ? Math.ceil(p - NUDGE) : Math.floor(p + NUDGE);
          target = Math.min(n - 1, Math.max(0, target));
        }
        // GSAP may ask, then abandon the snap: only record a card once we're on it
        if (Math.abs(p - target) < 0.01) restingCard = target;
        return target / (n - 1);
      };

      const st = ScrollTrigger.create({
        trigger: section,
        pin: true,
        anticipatePin: 1,
        start: "top top",
        end: () => "+=" + Math.round(innerHeight * (n - 1) * 0.85),
        scrub: 1.2,
        snap: {
          snapTo: snapToCard,
          inertia: false,
          onComplete: self => { restingCard = Math.round(self.progress * (n - 1)); },
          duration: { min: 0.3, max: 0.8 },
          ease: "power2.inOut",
          delay: 0.08,
        },
        onUpdate: self => render(self.progress * (n - 1)),
        onRefresh: self => render(self.progress * (n - 1)),
        onLeave: () => { restingCard = n - 1; },
        onLeaveBack: () => { restingCard = 0; },
      });

      jump.current = i => scrollToY(st.start + (st.end - st.start) * i / (n - 1), still ? 0 : Math.min(2.2, 0.8 + 0.18 * Math.abs(i - front)));

      // The white site menu turns dark while this is under it
      const menu = () => document.documentElement.toggleAttribute("data-light", section.getBoundingClientRect().bottom > 60);
      menu();
      addEventListener("scroll", menu, { passive: true });

      // ── Plays by itself on arrival; any input pauses it, and the button carries on from the project in front ──
      const inputs = ["wheel", "touchstart", "pointerdown", "keydown"];
      const place = (i: number) => st.start + (st.end - st.start) * i / (n - 1);
      let tour: gsap.core.Timeline | null = null;
      const pause = () => {
        clearTimeout(timer);
        if (!tour) return;
        tour.kill();
        tour = null;
        setPlaying(false);
      };
      const play = (rest: number) => {
        pause();
        const again = front === n - 1;
        const from = again ? 0 : front;
        scrollToY(again ? place(0) : scrollY, again && !still ? 1.6 : 0); // stops any scroll still settling
        // It rests on each project long enough to read, then flies to the next
        tour = gsap.timeline({ onComplete: pause });
        for (let i = from + 1; i < n; i++) tour.to(window, {
          scrollTo: { y: place(i), autoKill: true, onAutoKill: pause }, duration: still ? 0 : 1.5, ease: "power2.inOut",
        }, "+=" + (i > from + 1 ? 2.6 : again ? 1.6 + rest : rest));
        setPlaying(true);
      };
      toggle.current = () => tour ? pause() : play(0.4);
      const onInput = (e: Event) => { if (!(e.target as Element).closest?.("[data-reel-play]")) pause(); };
      const timer = setTimeout(() => { if (!still && scrollY < 60) play(1.2); }, 1300); // unless they are already exploring
      inputs.forEach(name => addEventListener(name, onInput, { passive: true }));

      return () => {
        pause();
        inputs.forEach(name => removeEventListener(name, onInput));
        removeEventListener("scroll", menu);
        document.documentElement.removeAttribute("data-light");
      };
    }, root);
    return () => ctx.revert();
  }, [projects]);

  return (
    <section ref={root} aria-label="Selected projects" className="relative w-full h-[100svh] min-h-[560px] overflow-hidden text-[#17171c]" style={{ background: colourOf(projects[0]), "--pic": "min(30vw, 45svh, calc((100svh - 290px) * 0.75))" } as React.CSSProperties}>
      <h1 className="sr-only">Work</h1>

      <div className="absolute inset-0 z-10">
        {projects.map((p, i) => (
          <div key={p.id} className="reel-card absolute left-1/2 top-[calc(50%-115px)] md:top-[47%] will-change-transform">
            <img src={p.image} alt="" loading={i < 2 ? "eager" : "lazy"}
              className="block max-w-none w-[min(64vw,calc((100svh-440px)*0.75))] md:w-[var(--pic)] aspect-[3/4] object-cover object-top rounded-[1.75rem] shadow-[0_40px_80px_-30px_rgba(23,23,28,0.55)]" />
          </div>
        ))}
      </div>

      {projects.map((p, i) => (
        <div key={p.id} className="reel-words absolute inset-0 z-20 pointer-events-none" style={i ? { visibility: "hidden", opacity: 0 } : undefined}>
          <div className="absolute left-6 right-6 top-[calc(100%-322px)] md:left-[calc(max(6.5vw,96px)+var(--pic)+5vw)] md:right-[4vw] md:top-[47%] md:-translate-y-1/2">
            <h2 data-rise className="font-display font-black tracking-tighter leading-[0.95] whitespace-nowrap pb-[0.16em] text-[min(12vw,calc(var(--fit)*2))] md:text-[min(8vw,14vh,var(--fit))]" style={{ "--fit": `${78 / p.title.length}vw` } as React.CSSProperties}>{p.title}</h2>
            <p data-rise className="hidden md:block mt-2 text-base xl:text-lg font-semibold">{p.category}, {p.year}</p>
            <p data-rise className="md:mt-3 md:max-w-[34rem] text-base xl:text-lg leading-snug md:leading-relaxed text-pretty max-md:line-clamp-3">{firstSentence(p.description)}</p>
            {(isSite(p.link) || isRepository(p.link)) && (
              <a data-rise href={p.link} target="_blank" rel="noreferrer" className="pointer-events-auto mt-4 md:mt-6 inline-flex items-center gap-2 min-h-11 px-5 rounded-full bg-[#17171c] text-white font-semibold hover:bg-white hover:text-[#17171c] transition-colors">
                {isSite(p.link) ? `Visit ${p.title}` : "See the code"}<ArrowUpRight size={16} aria-hidden />
              </a>
            )}
          </div>
        </div>
      ))}

      {/* Every project at a glance; press one to fly to it */}
      <div className="absolute z-30 inset-x-0 bottom-[34px] md:bottom-5 md:pl-[max(6.5vw,96px)] md:pr-[5vw] pointer-events-none">
      <div className="max-md:ml-6 mb-0.5 md:mb-1.5 flex items-center gap-1.5 text-sm font-semibold">
        <button type="button" data-reel-play aria-label={playing ? "Pause the projects" : "Play the projects"} onClick={() => toggle.current()} className="group pointer-events-auto -ml-1.5 w-11 h-11 grid place-items-center">
          <span className="w-8 h-8 rounded-full grid place-items-center bg-[#17171c] text-white group-hover:bg-white group-hover:text-[#17171c] transition-colors">
            {playing ? <Pause size={14} fill="currentColor" strokeWidth={0} aria-hidden /> : <Play size={14} fill="currentColor" strokeWidth={0} className="translate-x-px" aria-hidden />}
          </span>
        </button>
        <p>Scroll, or pick a project</p>
      </div>
      <nav aria-label="All projects" data-reel-index className="reel-index relative pointer-events-auto max-md:ml-[100px] flex md:flex-wrap gap-4 md:gap-y-1 overflow-x-auto md:overflow-visible">
        {projects.map((p, i) => (
          <button key={p.id} type="button" onClick={() => jump.current(i)} className="shrink-0 min-h-12 flex flex-col text-left whitespace-nowrap text-sm leading-tight">
            <span aria-hidden className="block h-1 w-full mb-2 rounded-full overflow-hidden bg-[#17171c]/20"><i className="block h-full bg-[#17171c] origin-left" style={{ transform: "scaleX(0)" }} /></span>
            {p.title}
          </button>
        ))}
      </nav>
      </div>
    </section>
  );
};
