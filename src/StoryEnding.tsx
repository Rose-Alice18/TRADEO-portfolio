import React, { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Wave } from "./KetaScene";
import { EndButtons, SpeedButton } from "./StorySpeed";

gsap.registerPlugin(ScrollTrigger);

const TEXT = "My creative, entrepreneurial, experimental side. Roseline Tsatsu is the scholar and developer. Mystique is what she builds.";
const LOVES = "Audiobooks, piano, entrepreneurship for Africa, AI for good and the Ashesi community.";

// The same scattered stars every time: across (%), down (%), size (px), twinkle delay (s)
const STARS = Array.from({ length: 70 }, (_, i) => {
  const r = (n: number) => { const v = Math.sin((i + 1) * n) * 43758.5453; return v - Math.floor(v); };
  return { left: r(12.9898) * 100, top: r(78.233) * 100, size: 1.5 + r(37.719) * 2, delay: -r(94.673) * 6 };
}).filter(s => s.left > 48 || s.top < 8 || s.top > 60); // none behind the words

interface Contact { email: string; linkedin: string; github: string }

/** The end of the Story page: the timeline's sand turns to dusk, then a night by the same sea, where the moon rises behind Mystique_Rossie. */
export const StoryEnding = ({ email, linkedin, github }: Contact) => {
  const root = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia(root.current!);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: scene.current!, start: "top 75%", end: "bottom bottom", scrub: true } })
        .fromTo("[data-moon]", { yPercent: 75 }, { yPercent: 0, duration: 1 }, 0)
        .fromTo("[data-her]", { yPercent: 16 }, { yPercent: 0, duration: 1 }, 0);

      // The moon, and she in front of it, shift a little with the mouse
      const layers = gsap.utils.toArray<HTMLElement>("[data-depth]").map(el => ({
        depth: Number(el.dataset.depth), x: gsap.quickTo(el, "x", { duration: 1, ease: "power3" }),
      }));
      const lean = (e: PointerEvent) => {
        if (e.pointerType === "mouse") layers.forEach(l => l.x((e.clientX / innerWidth - 0.5) * l.depth));
      };
      addEventListener("pointermove", lean, { passive: true });
      return () => removeEventListener("pointermove", lean);
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="mystique" ref={root} aria-label="Mystique_Rossie, and say hello" className="relative overflow-hidden text-[#fff3dc]"
      style={{ background: "linear-gradient(#f0bd6a, #e8795a 26svh, #8a2f6b 50svh, #2a1550 80svh, #140d2e 125svh)" }}>
      <div aria-hidden className="absolute inset-x-0 top-[50svh] bottom-0">
        {STARS.map((s, i) => <span key={i} className={"night-star " + (s.top > 8 && s.top < 46 ? "portrait:hidden" : "")} style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, animationDelay: `${s.delay}s` }} />)}
      </div>
      <div aria-hidden className="h-[62svh]" />

      <div ref={scene} className="relative h-[100svh] min-h-[900px] landscape:min-h-[600px]">
        <div aria-hidden className="absolute left-1/2 landscape:left-[72%] -translate-x-1/2 bottom-[290px] landscape:bottom-[25%]">
          <div data-depth="-18"><div data-moon className="night-moon w-[min(66vw,270px)] landscape:w-[min(36vw,60svh)] aspect-square rounded-full" /></div>
        </div>
        <div className="absolute left-1/2 landscape:left-[72%] -translate-x-1/2 bottom-[190px] landscape:bottom-[4%] h-[min(43svh,390px)] landscape:h-[76%]">
          <div data-depth="16" className="h-full"><img data-her src="/images/hero-mystique.webp" alt="Roseline with long red braids, glasses and a blue shirt" loading="lazy"
            className="h-full w-auto max-w-none" /></div>
        </div>

        <Wave rise={26} seconds={34} color="#34318c" className="bottom-0 h-[290px] landscape:h-[27%]" />
        <Wave rise={34} seconds={25} color="#221f66" className="bottom-0 h-[262px] landscape:h-[23%]" />
        <div aria-hidden className="portrait:hidden absolute left-[72%] bottom-0 h-[18%]">
          {[[230, 0], [120, 34], [170, -22], [70, 18], [96, -6]].map(([width, shift], i) => <span key={i} className="night-glint" style={{ top: `${i * 17}%`, left: shift, width, animationDelay: `${-i * 1.3}s` }} />)}
        </div>

        <div className="absolute left-6 right-6 landscape:left-[max(6.5vw,96px)] landscape:right-auto top-10 landscape:top-[21%] landscape:max-w-[min(38vw,34rem)]">
          <p className="text-base md:text-lg text-[#ffd9a0]">There's another side to me.</p>
          <h2 className="mt-2 font-serif font-light tracking-tight leading-none text-[min(12.5vw,64px)] landscape:text-[min(6vw,12svh,88px)]">Mystique_Rossie</h2>
          <p className="mt-5 text-base landscape:xl:text-lg leading-relaxed text-pretty">{TEXT}</p>
          <p className="mt-3 text-base leading-relaxed text-pretty text-[#fff3dc]/75">{LOVES}</p>
        </div>

        <div className="absolute left-6 right-6 landscape:left-[max(6.5vw,96px)] landscape:right-auto bottom-[92px] landscape:bottom-[6%]">
          <h3 className="font-serif font-light tracking-tight leading-none text-3xl md:text-4xl">Say hello.</h3>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 max-[280px]:gap-x-3 gap-y-1 max-[280px]:text-xs">
            <a href={`mailto:${email}`} className="inline-flex items-center min-h-11 px-5 max-[280px]:px-3 rounded-full bg-[#ffe9b8] text-[#1b1238] font-semibold hover:bg-white transition-colors">{email}</a>
            {[["LinkedIn", linkedin], ["GitHub", github]].map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 min-h-11 font-medium underline underline-offset-4 decoration-[#ffe9b8]/50 hover:decoration-[#ffe9b8]">
                {name}<ArrowUpRight size={16} aria-hidden />
              </a>
            ))}
          </div>
        </div>
        <div className="film-bar film-bar-end"><EndButtons only="top" /><SpeedButton /></div>
      </div>
    </section>
  );
};
