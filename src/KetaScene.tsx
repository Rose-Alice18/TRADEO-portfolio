import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Two identical halves, so the drift loops without a jump
const wave = (rise: number) => {
  let d = `M0 ${rise}`;
  for (let x = 0; x < 2400; x += 300) d += ` q75 ${-rise} 150 0 t150 0`;
  return d + " V400 H0 Z";
};
export const Wave = ({ rise, className, seconds, color }: { rise: number; className: string; seconds: number; color: string }) => (
  <svg aria-hidden viewBox="0 0 2400 400" preserveAspectRatio="none" className={"keta-wave " + className} style={{ animationDuration: `${seconds}s` }}>
    <path d={wave(rise)} fill={color} />
  </svg>
);

/** Opens the timeline: the sun rises behind her at Keta, with the sea at her feet. The timeline's line begins on the sand below. */
export const KetaScene = () => {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current!, start: "top 85%", end: "bottom 45%", scrub: true } })
        .fromTo("[data-sun]", { yPercent: 62, scale: 0.8 }, { yPercent: -10, scale: 1.06, duration: 1 }, 0)
        .fromTo("[data-word]", { yPercent: 26 }, { yPercent: -8, duration: 1 }, 0)
        .fromTo("[data-her]", { yPercent: 14 }, { yPercent: 0, duration: 0.7 }, 0);
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="relative h-[100svh] min-h-[600px] max-h-[1200px] overflow-hidden">
      <div data-sun aria-hidden className="absolute rounded-full bg-[#ffd64a] left-1/2 landscape:left-[73%] top-[34%] landscape:top-[16%] w-[min(86vw,56vh)] landscape:w-[min(44vw,74vh)] aspect-square -translate-x-1/2" />
      <h2 className="absolute left-6 landscape:left-[6.5vw] top-[104px] landscape:top-[15%] font-serif font-light tracking-tight">
        <span className="block text-4xl md:text-5xl xl:text-6xl">It started in</span>
        <span data-word className="block text-[#b3124f] leading-[0.9] tracking-tighter text-[min(46vw,30vh)] landscape:text-[min(31vw,60vh)] -ml-[0.04em] landscape:mt-[2vh]">Keta.</span>
      </h2>
      <img data-her src="/images/hero-roseline.webp" alt="Roseline in a white shirt and dark waistcoat, arms folded, smiling"
        className="absolute bottom-[max(9vh,90px)] left-[54%] landscape:left-[73%] -translate-x-1/2 h-[58%] landscape:h-[82%] w-auto max-w-none" />
      <Wave rise={26} seconds={26} color="#5f8bf0" className="bottom-0 h-[max(32vh,270px)]" />
      <Wave rise={34} seconds={19} color="#1c3fc4" className="bottom-0 h-[max(28vh,238px)]" />
      <p className="absolute left-6 right-6 landscape:left-[6.5vw] landscape:right-auto bottom-[106px] text-white text-base md:text-xl leading-relaxed max-w-lg text-pretty">
        From a library prefect by the sea to AI researcher and founder. Here's how it happened, one thing after another.
      </p>
      {/* foam, then the sand the timeline stands on */}
      <Wave rise={44} seconds={23} color="#ffffff" className="bottom-0 h-[5.4vh]" />
      <Wave rise={44} seconds={23} color="#f0bd6a" className="bottom-0 h-[4.4vh]" />
    </div>
  );
};
