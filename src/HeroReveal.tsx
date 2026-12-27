import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { createRevealCanvas, type World } from "./revealCanvas";

gsap.registerPlugin(ScrollTrigger);

// Swapping a photo? It needs a transparent background. Measure `eyes` (the
// midpoint between them) in pixels of `size`; `scale` matches the face sizes.
const ROSELINE: World = {
  name: "ROSELINE",
  background: [0.875, 0.89, 0.91],
  pattern: [0.77, 0.79, 0.825],
  portrait: { src: "/images/hero-roseline.webp", size: [1020, 1365], eyes: [541, 414], scale: 1 },
};
const TSATSU: World = {
  name: "TSATSU",
  background: [1, 0.56, 0.68],
  pattern: [0.95, 0.38, 0.55],
  portrait: { src: "/images/hero-mystique.webp", size: [1500, 2000], eyes: [717, 513], scale: 1.42 },
};

const VENTURES_LINE = ["Veelake", "FrɛDoctor", "PERPway", "Lettered Petals"];
const ROLES_LINE = ["BUILDER", "RESEARCHER", "FOUNDER", "SCHOLAR"];

/** Home hero: the cursor paints a second portrait, and TSATSU, over ROSELINE; scrolling shrinks it to a card. */
export const HeroReveal = () => {
  const reduceMotion = useReducedMotion();
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [noWebgl, setNoWebgl] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current, stage = stageRef.current;
    if (!canvas || !stage) return;
    const reveal = createRevealCanvas(canvas, ROSELINE, TSATSU, !reduceMotion, () => copyRef.current?.offsetTop ?? Infinity);
    if (!reveal) { setNoWebgl(true); return; }

    let visible = true;
    const tick = (_t: number, deltaMs: number) => { if (visible) reveal.frame(deltaMs / 1000); };
    gsap.ticker.add(tick);
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    seen.observe(stage);
    const sized = new ResizeObserver(() => reveal.resize());
    sized.observe(canvas);
    if (copyRef.current) sized.observe(copyRef.current);

    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = 1 - (e.clientY - r.top) / r.height;
      if (x > -0.1 && x < 1.1 && y > -0.1 && y < 1.1) reveal.point(x, y);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      gsap.ticker.remove(tick);
      seen.disconnect();
      sized.disconnect();
      reveal.destroy();
    };
  }, [reduceMotion]);

  // Scroll: hero → card, with the two lines running behind it
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    // The fixed menu and icons are white; flip them while the pale hero is under them
    const setLight = (on: boolean) => document.documentElement.toggleAttribute("data-light", on);
    setLight(true);

    const ctx = gsap.context(() => {
      if (reduceMotion) {
        ScrollTrigger.create({ trigger: root, start: "top top", end: "bottom 80px", onToggle: s => setLight(s.isActive) });
        return;
      }
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root, pin: true, refreshPriority: 2, scrub: true, start: "top top", end: () => "+=" + window.innerHeight * 1.5,
          // …until the shrinking card has slid out from under the menu
          onUpdate: s => setLight(s.progress < 0.28),
        },
      });
      tl.to(copyRef.current, { autoAlpha: 0, duration: 0.15 }, 0)
        .to(stageRef.current, { scale: 0.46, borderRadius: 40, duration: 0.75, ease: "power2.inOut" }, 0)
        .fromTo("[data-line='a']", { xPercent: -5 }, { xPercent: -42, duration: 1 }, 0)
        .fromTo("[data-line='b']", { xPercent: -45 }, { xPercent: -8, duration: 1 }, 0);
    }, root);
    return () => { ctx.revert(); setLight(false); };
  }, [reduceMotion]);

  const run = (words: string[]) => [...words, ...words, ...words, ...words];

  return (
    <section ref={rootRef} className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-[#0c0c0f]">
      <h1 className="sr-only">Roseline Tsatsu</h1>

      <div aria-hidden className="absolute inset-0 flex flex-col justify-center gap-2 md:gap-4 whitespace-nowrap select-none">
        <div data-line="a" className="flex w-max gap-[0.5em] font-serif font-light tracking-tight leading-none text-[#ff8fae] text-[19vw] md:text-[11vw]">
          {run(VENTURES_LINE).map((w, i) => <span key={i}>{w}</span>)}
        </div>
        <div data-line="b" className="flex w-max gap-[0.4em] font-display font-bold tracking-tight leading-none text-white text-[19vw] md:text-[11vw]">
          {run(ROLES_LINE).map((w, i) => <span key={i}>{w}</span>)}
        </div>
      </div>

      <div ref={stageRef} className="absolute inset-0 overflow-hidden bg-[#dfe3e8] will-change-transform">
        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
        {noWebgl && (
          <img src={ROSELINE.portrait.src} alt="" className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[90%] w-auto max-w-none object-cover object-top" />
        )}

        <div ref={copyRef} className="absolute inset-x-0 bottom-0 px-6 pb-28 lg:pb-12 lg:pl-28 lg:pr-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 text-[#17171c]">
          <p className="lg:max-w-[10.5rem] xl:max-w-[15rem] text-base xl:text-lg leading-snug">
            Architecting the future of inclusive digital systems and AI-powered accessibility solutions.
          </p>
          <div className="lg:max-w-[16rem] flex flex-col lg:items-end lg:text-right gap-4">
            <p className="hidden lg:block text-sm leading-snug">Mastercard Foundation Scholar, Ashesi University graduate. Available for collaboration.</p>
            <Link to="/work" className="group inline-flex w-max items-center gap-3 rounded-full bg-[#17171c] text-white pl-6 pr-5 py-3.5 text-sm font-semibold">
              Explore my work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
