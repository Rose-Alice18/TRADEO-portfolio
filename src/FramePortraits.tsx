import React, { useRef } from "react";
import { motion, useInView } from "motion/react";

const FRAMES = [
  { src: "/images/portrait.webp", alt: "Roseline with braids tied up, in a white shirt and black waistcoat", word: "Creative", line: "Letters, piano, audiobooks and ideas." },
  { src: "/images/portrait-2.webp", alt: "Roseline with long red braids, glasses and a blue shirt", word: "Developer", line: "AI agents, apps and systems for people." },
];

// Photos only, not links: she did not want them to take visitors away from the home page.
// With a mouse, pointing at a photo brings its colour and word. On phones both arrive when the photo reaches the middle of the screen.
const Frame = ({ frame, className }: { frame: (typeof FRAMES)[number]; className: string; key?: React.Key }) => {
  const box = useRef<HTMLDivElement>(null);
  const middle = useInView(box, { margin: "-42% 0px -42% 0px" });
  return (
    <motion.div ref={box} whileHover={{ scale: 0.98 }} className={className}>
      <div data-on={middle || undefined}
        className="frame group relative block aspect-[4/5] md:aspect-square rounded-[2.25rem] md:rounded-[4rem] overflow-hidden">
        <img src={frame.src} alt={frame.alt} loading="lazy"
          className="w-full h-full object-cover object-top origin-top grayscale transition-[scale,filter] duration-[1.2s] md:duration-[3s] group-hover:scale-125 group-hover:grayscale-0" />
        <div className="frame-word absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
          <p className="text-white font-display font-black text-5xl tracking-tighter uppercase">{frame.word}</p>
        </div>
        <div className="frame-caption absolute inset-x-0 bottom-0 px-6 pb-6 pt-28 text-white bg-gradient-to-t from-black/85 via-black/45 to-transparent">
          <div>
            <p className="font-display font-bold text-4xl tracking-tight leading-none">{frame.word}</p>
            <p className="mt-2 text-[15px] leading-snug text-white/85">{frame.line}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const FramePortraits = () => (
  <section aria-label="Creative and developer" className="mb-24 md:mb-32 max-md:px-4">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-12">
      {FRAMES.map((frame, i) => <Frame key={frame.word} frame={frame} className={i ? "md:mt-48" : ""} />)}
    </div>
  </section>
);
