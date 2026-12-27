import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface RailVenture {
  id: string; name: string; tagline: string; description: string;
  accent: string; badge: string; url: string; year: string;
}

// Screenshots of the live sites, in public/images. Ventures without one show their tagline.
const SHOTS: Record<string, string> = {
  veelake: "/images/veelake",
  fredoctor: "/images/fredoctor",
  perpway: "/images/perpway",
};

const VentureTile = ({ venture }: { venture: RailVenture; key?: React.Key }) => {
  const shot = SHOTS[venture.id];
  const live = venture.url !== "#";
  const Tag = live ? "a" : "div";
  return (
    <Tag
      data-tile
      {...(live ? { href: venture.url, target: "_blank", rel: "noreferrer" } : {})}
      className="group block shrink-0 w-[80vw] sm:w-[56vw] lg:w-[clamp(430px,35vw,640px)]"
    >
      {/* Stage: the product itself, lit in the venture's colour */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-3xl"
        style={{ background: `radial-gradient(120% 110% at 75% 0%, ${venture.accent} 0%, color-mix(in srgb, ${venture.accent} 38%, #0a0a0d) 55%, #0d0d11 100%)` }}>
        {shot ? (
          <div data-drift className="absolute inset-0">
            <div className="absolute left-[9%] top-[15%] w-[82%] rounded-xl overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-4">
              <img src={`${shot}.webp`} alt={`${venture.name} website`} width={1280} height={800} className="block w-full h-auto" />
            </div>
            <div className="absolute right-[5%] top-[36%] w-[21%] rounded-2xl overflow-hidden border-[3px] border-[#0d0d11] shadow-[0_24px_50px_-10px_rgba(0,0,0,0.85)] transition-transform duration-700 delay-75 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-9">
              <img src={`${shot}-phone.webp`} alt="" width={560} height={1120} className="block w-full h-auto" />
            </div>
          </div>
        ) : (
          <p data-drift aria-hidden className="absolute inset-0 flex items-center justify-center text-center font-serif font-light tracking-tight leading-[0.9] text-white text-[13vw] lg:text-[clamp(3rem,4.7vw,5.5rem)]">
            Where words<br />bloom
          </p>
        )}
      </div>

      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="font-display font-bold tracking-tight leading-none text-3xl xl:text-4xl text-white">{venture.name}</h3>
          <p className="mt-2.5 text-[15px] leading-relaxed text-white/70 max-w-[46ch]">{venture.description}</p>
        </div>
        {live && (
          <span className="shrink-0 mt-0.5 w-11 h-11 rounded-full border border-white/25 text-white flex items-center justify-center transition-colors duration-300 group-hover:bg-white group-hover:text-black group-hover:border-white">
            <ArrowUpRight size={18} />
          </span>
        )}
      </div>
    </Tag>
  );
};

/** Ventures as a dark filmstrip: vertical scroll drives it sideways at every screen size. */
export const VenturesRail = ({ ventures }: { ventures: RailVenture[] }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current, track = trackRef.current;
    if (!section || !track) return;
    const ctx = gsap.context(() => {
      const distance = () => track.scrollWidth - document.documentElement.clientWidth;
      const tiles = gsap.utils.toArray<HTMLElement>("[data-tile]", track);

      // The tile nearest the middle is fully lit; the others sit back
      const light = (p: number) => {
        const mid = window.innerWidth / 2;
        const reach = window.innerWidth * 0.62;
        tiles.forEach((tile, i) => {
          const r = tile.getBoundingClientRect();
          // At either end the outermost tile can't reach the middle, so ease the target there
          const target = gsap.utils.interpolate(mid * 0.7, mid * 1.3, p);
          const away = Math.min(1, Math.abs(r.left + r.width / 2 - target) / reach);
          tile.style.opacity = String(1 - 0.6 * away * away);
        });
      };

      const slide = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        onUpdate() { light(this.progress()); },
        scrollTrigger: {
          trigger: section,
          pin: true,
          refreshPriority: 1, // measured after the hero (2), before the rest
          scrub: true, // Lenis already smooths the scroll
          end: () => "+=" + distance() * 1.25,
          invalidateOnRefresh: true,
        },
      });
      light(0);

      // Inside each tile the product slides slower than the tile, for depth
      gsap.utils.toArray<HTMLElement>("[data-drift]", track).forEach(el => {
        gsap.fromTo(el, { xPercent: 7 }, {
          xPercent: -7, ease: "none",
          scrollTrigger: { trigger: el.parentElement, containerAnimation: slide, start: "left right", end: "right left", scrub: true },
        });
      });
      gsap.fromTo(barRef.current, { scaleX: 0.08 }, {
        scaleX: 1, ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: () => "+=" + distance() * 1.25, scrub: true },
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} aria-label="Ventures"
      className="border-t border-white/5 overflow-hidden h-[100svh] min-h-[600px] flex flex-col justify-center pt-20">
      <div className="px-4 sm:px-6 lg:pl-28 lg:pr-12 mb-9 lg:mb-8 flex items-end justify-between gap-5 sm:gap-8">
        <h2 className="text-4xl min-[440px]:text-5xl xl:text-6xl font-display font-bold tracking-tight leading-none">Ventures</h2>
        <div className="flex items-center gap-5 sm:gap-8">
          <div className="w-12 sm:w-40 h-[2px] rounded-full bg-white/15 overflow-hidden">
            <div ref={barRef} className="h-full w-full bg-white origin-left" />
          </div>
          <Link to="/work" className="group flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-white/80 hover:text-white transition-colors">
            All work
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <div ref={trackRef} className="px-4 sm:px-6 lg:pl-28 lg:pr-28 flex gap-5 sm:gap-7 lg:gap-9 w-max">
        {ventures.map(v => <VentureTile key={v.id} venture={v} />)}
      </div>
    </section>
  );
};
