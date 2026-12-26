import React, { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollToY } from "./smoothScroll";

gsap.registerPlugin(ScrollTrigger);

interface Project { id: string; title: string; category: string; description: string; image: string; link: string; year: string }

// The whole screen takes the colour of the project in front. All are pale enough for dark text.
const COLOURS: Record<string, string> = {
  saynest: "#ffd84d", laundry: "#9cc4ff", chatchain: "#c9b5ff", scrib: "#ffb27a", "doc-ai": "#a5efe3",
  "fit-inspire": "#ff9db0", pharmavault: "#b9e88f", josephine: "#f6d9b0", "ghana-gov": "#ffcf5c", breathtrack: "#a9dcff", recipe: "#ffb8a0",
};
const colourOf = (p: Project) => COLOURS[p.id] ?? "#dfe3e8";
const firstSentence = (text: string) => text.split(/(?<=\.) /)[0];
const isRepository = (link: string) => /github\.com\/[^/]+\/[^/]+/.test(link);
const isSite = (link: string) => !link.includes("github.com");

/** Opens the Work page: scrolling flies through the projects, and each brings its own colour. */
export const WorkReel = ({ projects }: { projects: Project[] }) => {
  const root = useRef<HTMLElement>(null);
  const jump = useRef((_: number) => {});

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
      // Each card sits at depth i, to alternating sides. The camera moves forward with the scroll:
      // a card grows and slides out towards its own side until it passes the edge of the screen.
      const FOCAL = 0.85; // lower = stronger zoom
      const MAX_SCALE = 9;
      let front = -1;

      const render = (p: number) => {
        const lane = innerWidth * (innerWidth < 768 ? 0.05 : 0.23);
        cards.forEach((card, i) => {
          const dz = i - p; // depth relative to the camera
          const side = i % 2 === 0 ? -1 : 1;
          const scale = Math.min(MAX_SCALE, FOCAL / Math.max(0.09, FOCAL + dz));
          const gone = Math.min(1, -dz / 0.8);
          const opacity = dz >= 0 ? dz <= 1 ? 1 - dz * 0.12 : Math.max(0, (2 - dz) * 0.88) : gone < 0.62 ? 1 : Math.max(0, 1 - (gone - 0.62) / 0.3);
          gsap.set(card, {
            xPercent: -50, yPercent: -50, x: side * lane * scale, y: 26 * (dz > 0 ? Math.min(dz, 1.6) : 0),
            scale, opacity, zIndex: Math.round(200 - dz * 10), visibility: opacity <= 0.015 ? "hidden" : "visible", force3D: true,
          });
        });
        section.style.backgroundColor = mix(n > 1 ? p / (n - 1) : 0);
        bars.forEach((bar, i) => { bar.style.transform = `scaleX(${Math.min(1, Math.max(0, p - i + 1))})`; });

        const now = Math.min(n - 1, Math.max(0, Math.round(p)));
        if (now === front) return;
        const first = front === -1;
        front = now;
        names.forEach((name, i) => name.toggleAttribute("aria-current", i === now));
        index.scrollTo({ left: names[now].offsetLeft - 8, behavior: still || first ? "auto" : "smooth" }); // on phones the row slides along
        words.forEach((w, i) => {
          const on = i === now;
          w.toggleAttribute("inert", !on);
          gsap.to(w, { autoAlpha: on ? 1 : 0, duration: first || still ? 0 : on ? 0.45 : 0.15, overwrite: "auto" });
          if (on && !first && !still) gsap.fromTo(w.querySelectorAll("[data-rise]"), { yPercent: 40 }, { yPercent: 0, duration: 0.6, ease: "power3.out", stagger: 0.05, overwrite: "auto" });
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

      // ── Plays by itself on arrival; any input hands control back ──
      const badge = section.querySelector<HTMLElement>("[data-reel-autoplay]")!;
      const inputs = ["wheel", "touchstart", "pointerdown", "keydown"];
      let tour: gsap.core.Tween | null = null;
      let tourDone = still;
      const endTour = () => {
        tourDone = true;
        tour?.kill();
        tour = null;
        gsap.to(badge, { autoAlpha: 0, duration: 0.4, overwrite: "auto" });
        inputs.forEach(name => removeEventListener(name, endTour));
      };
      const timer = setTimeout(() => {
        if (tourDone || scrollY > 60) return; // already exploring
        gsap.to(badge, { autoAlpha: 1, duration: 0.5 });
        tour = gsap.to(window, {
          scrollTo: { y: st.end, autoKill: true }, duration: (n - 1) * 3, ease: "power1.inOut", delay: 0.6,
          onComplete: endTour, onInterrupt: endTour,
        });
      }, 1500);
      inputs.forEach(name => addEventListener(name, endTour, { passive: true }));

      return () => {
        clearTimeout(timer);
        endTour();
        removeEventListener("scroll", menu);
        document.documentElement.removeAttribute("data-light");
      };
    }, root);
    return () => ctx.revert();
  }, [projects]);

  return (
    <section ref={root} aria-label="Selected projects" className="relative w-full h-[100svh] min-h-[560px] overflow-hidden text-[#17171c]" style={{ background: colourOf(projects[0]) }}>
      <h1 className="sr-only">Work</h1>

      <div className="absolute inset-0 z-10">
        {projects.map((p, i) => (
          <div key={p.id} className="reel-card absolute left-1/2 top-[34%] md:top-[42%] will-change-transform">
            <img src={p.image} alt="" loading={i < 2 ? "eager" : "lazy"}
              className="block max-w-none w-[min(64vw,calc((100svh-190px)*0.36))] md:w-[min(27vw,44svh)] aspect-[3/4] object-cover object-top rounded-[1.75rem] shadow-[0_40px_80px_-30px_rgba(23,23,28,0.55)]" />
          </div>
        ))}
      </div>

      {projects.map((p, i) => {
        const right = i % 2 === 0; // the words sit across from the card
        return (
          <div key={p.id} className="reel-words absolute inset-0 z-20 pointer-events-none" style={i ? { visibility: "hidden", opacity: 0 } : undefined}>
            <div className={"absolute left-6 right-6 top-[calc(100%-262px)] md:top-[30%] md:w-[22vw] " + (right ? "md:left-auto md:right-[5vw]" : "md:left-[max(6.5vw,96px)] md:right-auto")}>
              <p data-rise className="hidden md:block text-base xl:text-lg font-medium">{p.year}</p>
              <p data-rise className="md:mt-3 text-base xl:text-lg leading-snug md:leading-relaxed text-pretty max-md:line-clamp-3">{firstSentence(p.description)}</p>
              {(isSite(p.link) || isRepository(p.link)) && (
                <a data-rise href={p.link} target="_blank" rel="noreferrer" className="pointer-events-auto mt-4 md:mt-6 inline-flex items-center gap-2 min-h-11 px-5 rounded-full bg-[#17171c] text-white font-semibold hover:bg-white hover:text-[#17171c] transition-colors">
                  {isSite(p.link) ? `Visit ${p.title}` : "See the code"}<ArrowUpRight size={16} aria-hidden />
                </a>
              )}
            </div>
            <div className="absolute left-6 md:left-[max(6.5vw,96px)] right-6 bottom-[272px] md:bottom-[84px] pb-[0.5vh] md:pb-[1.5vh] overflow-hidden">
              <h2 data-rise className="font-display font-black tracking-tighter leading-[0.95] whitespace-nowrap pb-[0.16em] text-[min(12vw,var(--fit))] md:text-[min(10.5vw,17vh,var(--fit))]" style={{ "--fit": `${155 / p.title.length}vw` } as React.CSSProperties}>{p.title}</h2>
            </div>
          </div>
        );
      })}

      <p data-reel-autoplay className="invisible opacity-0 absolute z-30 top-[30px] md:top-[13vh] left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-2 rounded-full bg-[#17171c] text-white text-sm font-medium pointer-events-none">Playing by itself<span className="max-md:hidden">. Scroll to take over.</span></p>
      {/* Every project at a glance; press one to fly to it */}
      <nav aria-label="All projects" data-reel-index className="reel-index absolute z-30 bottom-[34px] md:bottom-5 left-[100px] md:left-[max(6.5vw,96px)] right-0 md:right-[5vw] flex xl:grid xl:grid-flow-col xl:auto-cols-fr gap-4 xl:gap-3 overflow-x-auto xl:overflow-visible">
        {projects.map((p, i) => (
          <button key={p.id} type="button" onClick={() => jump.current(i)} className="shrink-0 xl:shrink xl:min-w-0 min-h-12 flex flex-col text-left whitespace-nowrap xl:whitespace-normal text-sm xl:text-[13px] leading-tight">
            <span aria-hidden className="block h-1 w-full mb-2 rounded-full overflow-hidden bg-[#17171c]/20"><i className="block h-full bg-[#17171c] origin-left" style={{ transform: "scaleX(0)" }} /></span>
            {p.title}
          </button>
        ))}
      </nav>
    </section>
  );
};
