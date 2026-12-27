import React, { useRef } from "react";
import { useInView } from "motion/react";

const FRAMES = [
  { src: "/images/portrait.webp", alt: "Roseline with braids tied up, in a white shirt and black waistcoat", word: "Creative", line: "Letters, piano, audiobooks and ideas." },
  { src: "/images/portrait-2.webp", alt: "Roseline with long red braids, glasses and a blue shirt", word: "Developer", line: "AI agents, apps and systems for people." },
];

// Photos only, not links: she did not want them to take visitors away from the home page.
// The word sits under the face, never over it. Colour comes with the mouse or, on phones, when the photo reaches the middle of the screen.
const Frame = ({ frame }: { frame: (typeof FRAMES)[number]; key?: React.Key }) => {
  const box = useRef<HTMLDivElement>(null);
  const middle = useInView(box, { margin: "-42% 0px -42% 0px" });
  return (
    <div ref={box}>
      <div data-on={middle || undefined}
        className="frame group relative block aspect-[4/5] md:aspect-auto md:h-[min(76svh,90vw/2,660px)] rounded-[2.25rem] md:rounded-[2.75rem] overflow-hidden">
        <img src={frame.src} alt={frame.alt} loading="lazy"
          className="w-full h-full object-cover object-top origin-top grayscale transition-[scale,filter] duration-[1.2s] group-hover:scale-105 group-hover:grayscale-0" />
        <div className="frame-caption absolute inset-x-0 bottom-0 px-6 pb-6 md:px-9 md:pb-8 pt-28 text-white bg-gradient-to-t from-black/85 via-black/45 to-transparent">
          <div>
            <p className="font-display font-bold text-4xl tracking-tight leading-none">{frame.word}</p>
            <p className="mt-2 text-[15px] leading-snug text-white/85">{frame.line}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const FramePortraits = () => (
  <section aria-label="Creative and developer" className="max-w-[1400px] mx-auto mb-20 md:mb-28 px-4 sm:px-6 md:px-12">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
      {FRAMES.map(frame => <Frame key={frame.word} frame={frame} />)}
    </div>
  </section>
);
