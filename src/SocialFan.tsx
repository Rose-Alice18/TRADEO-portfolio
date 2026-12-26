import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { SOCIAL_CARDS } from "./SocialCards";

const MIDDLE = (SOCIAL_CARDS.length - 1) / 2;
const SPRING = { type: "spring", stiffness: 210, damping: 26 } as const;

interface Social { label: string; url: string; icon: string }
interface Props { socials: Social[]; icons: Record<string, React.ComponentType<{ size?: number }>> }

/** "What's up on socials": a hand of cards that opens as it arrives. The one you point at lifts and the others slide apart. */
export const SocialFan = ({ socials, icons }: Props) => {
  const still = useReducedMotion();
  const fan = useRef<HTMLDivElement>(null);
  const seen = useInView(fan, { once: true, amount: 0.3 });
  const [active, setActive] = useState<number | null>(null);
  const [icon, setIcon] = useState(0);
  const [narrow, setNarrow] = useState(() => matchMedia("(max-width: 767px)").matches);
  const touched = useRef(false);

  useEffect(() => {
    const query = matchMedia("(max-width: 767px)");
    const change = () => setNarrow(query.matches);
    query.addEventListener("change", change);
    return () => query.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    if (still) return;
    const timer = setInterval(() => setIcon(i => i + 1), 1400);
    return () => clearInterval(timer);
  }, [still]);

  const open = seen || still;
  const step = narrow ? 6.4 : 8.6;
  const angle = (i: number) => {
    if (!open) return 0;
    const away = active === null || active === i ? 0 : (Math.sign(i - active) * (narrow ? 4 : 5.5)) / Math.abs(i - active);
    return (i - MIDDLE) * step + away;
  };
  const current = socials[icon % socials.length];
  const Icon = icons[current.icon];

  return (
    <section aria-labelledby="socials-title" className="social-fan py-20 md:py-28 overflow-hidden text-center">
      <div aria-hidden className="h-8 flex justify-center text-white/70">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={current.label} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ duration: 0.16 }}>
            <Icon size={28} />
          </motion.span>
        </AnimatePresence>
      </div>
      <h2 id="socials-title" className="mt-4 text-5xl md:text-6xl leading-[0.98]">
        <span className="block font-display font-black tracking-tighter">What's up</span>
        <span className="block font-serif font-light tracking-tight">on socials</span>
      </h2>

      <div ref={fan} className="social-fan-stage relative mx-auto mt-10 md:mt-14" onPointerLeave={e => { if (e.pointerType === "mouse") setActive(null); }}>
        {SOCIAL_CARDS.map((card, i) => {
          const social = socials.find(s => s.label === card.opens)!;
          return (
            <motion.a key={card.opens} href={social.url} target="_blank" rel="noreferrer" aria-label={`Roseline on ${card.opens}`}
              className="social-fan-card" initial={false} animate={{ rotate: angle(i) }} transition={still ? { duration: 0 } : SPRING}
              style={{ zIndex: 10 - Math.abs(i - MIDDLE), transformOrigin: "50% 293%" }}
              onPointerDown={e => { touched.current = e.pointerType !== "mouse"; }}
              onPointerEnter={e => { if (e.pointerType === "mouse") setActive(i); }}
              onFocus={e => { if (e.currentTarget.matches(":focus-visible")) setActive(i); }}
              onBlur={() => setActive(null)}
              onClick={e => {
                // On a phone the first tap brings the card forward, the second opens it
                if (touched.current && active !== i) { e.preventDefault(); setActive(i); }
              }}>
              <motion.div aria-hidden className="social-fan-face" initial={false}
                animate={active === i ? { y: "-4%", scale: 1.07 } : { y: "0%", scale: 1 }} transition={still ? { duration: 0 } : SPRING}><card.Page /></motion.div>
            </motion.a>
          );
        })}
      </div>

      <p className="relative inline-block font-serif font-light text-2xl md:text-3xl">
        Follow me on social media
        {!still && <motion.span aria-hidden className="absolute -inset-x-1 inset-y-0 bg-white origin-right" initial={{ scaleX: 1 }} whileInView={{ scaleX: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }} />}
      </p>
      <ul className="mt-4 px-6 flex flex-wrap justify-center gap-x-7">
        {socials.map(s => {
          const lit = active !== null && SOCIAL_CARDS[active].opens === s.label;
          return (
            <li key={s.label}>
              <a href={s.url} target="_blank" rel="noreferrer"
                className={"inline-flex items-center min-h-11 font-semibold underline-offset-8 decoration-2 transition-colors hover:text-white " + (lit ? "text-white underline" : "text-white/70")}>{s.label}</a>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
