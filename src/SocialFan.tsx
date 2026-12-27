import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { SOCIAL_CARDS } from "./SocialCards";

const MIDDLE = (SOCIAL_CARDS.length - 1) / 2;
const TURNING = "(max-width: 1023px)"; // the same width as .social-fan in index.css
const SPRING = { type: "spring", stiffness: 210, damping: 26 } as const;

interface Social { label: string; url: string; icon: string }
interface Props { socials: Social[]; icons: Record<string, React.ComponentType<{ size?: number }>> }

const STEP = 12;             // degrees between cards in the turning fan
const REACH = 0.67;          // how far apart neighbours sit, in card widths
const LAST = SOCIAL_CARDS.length - 1;

const TurningCard = ({ i, turn, spread, front, url, onPress }: { key?: React.Key; i: number; turn: MotionValue<number>; spread: MotionValue<number>; front: number; url: string; onPress: (e: React.MouseEvent) => void }) => {
  const card = SOCIAL_CARDS[i];
  const rotate = useTransform(() => (i - turn.get()) * STEP * spread.get());
  return (
    <motion.a href={url} target="_blank" rel="noreferrer" draggable={false} aria-label={`Roseline on ${card.opens}`} data-front={i === front || undefined}
      className="social-fan-card" style={{ rotate, zIndex: 10 - Math.abs(i - front), transformOrigin: "50% 230%" }} onClick={onPress}>
      <motion.div aria-hidden className="social-fan-face" initial={false} animate={i === front ? { y: "-2%", scale: 1.03 } : { y: "0%", scale: 0.97 }} transition={SPRING}><card.Page /></motion.div>
    </motion.a>
  );
};

/** Phones and tablets: the same fan with larger cards. Swiping turns it, bringing each card round to the front. */
const TurningFan = ({ socials, still, onFront }: { socials: Social[]; still: boolean; onFront: (i: number) => void }) => {
  const stage = useRef<HTMLDivElement>(null);
  const seen = useInView(stage, { once: true, amount: 0.35 });
  const turn = useMotionValue(still ? MIDDLE : LAST); // which card is at the front; between whole numbers while turning
  const spread = useMotionValue(still ? 1 : 0);
  const [front, setFront] = useState(still ? MIDDLE : LAST);
  const drag = useRef<{ x: number; from: number; lastX: number; lastT: number; speed: number; moved: boolean } | null>(null);
  const dragged = useRef(false);

  useMotionValueEvent(turn, "change", v => setFront(Math.max(0, Math.min(LAST, Math.round(v)))));
  useEffect(() => onFront(front), [front]);

  const turnTo = (i: number) => { animate(turn, Math.max(0, Math.min(LAST, i)), still ? { duration: 0 } : { type: "spring", stiffness: 170, damping: 24 }); };

  // It opens and sweeps round to the middle, which shows that it turns
  useEffect(() => {
    if (!seen || still) return;
    animate(spread, 1, { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] });
    const sweep = animate(turn, MIDDLE, { duration: 1.5, delay: 0.25, ease: [0.4, 0, 0.1, 1] });
    return () => sweep.stop();
  }, [seen, still]);

  const cardWidth = () => (stage.current!.firstElementChild as HTMLElement).offsetWidth;
  const release = () => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    // A short swipe or a quick flick is enough to bring the next card round
    const start = Math.round(d.from), landed = Math.round(turn.get()), moved = turn.get() - d.from;
    const onward = Math.abs(d.speed) > 0.25 ? -Math.sign(d.speed) : Math.abs(moved) > 0.18 ? Math.sign(moved) : 0;
    turnTo(landed === start ? start + onward : landed);
  };

  return (
    <>
      <div ref={stage} className="social-fan-stage social-fan-turning relative mx-auto mt-10"
        onPointerDown={e => {
          dragged.current = false;
          if (e.isPrimary && e.button === 0) drag.current = { x: e.clientX, from: turn.get(), lastX: e.clientX, lastT: e.timeStamp, speed: 0, moved: false };
        }}
        onPointerMove={e => {
          const d = drag.current;
          if (!d || !e.isPrimary) return;
          if (!d.moved) {
            if (Math.abs(e.clientX - d.x) < 6) return;
            d.moved = dragged.current = true;
            d.x = e.clientX; d.from = turn.get();
            turn.stop();
            e.currentTarget.setPointerCapture(e.pointerId);
          }
          if (e.timeStamp > d.lastT) d.speed = (e.clientX - d.lastX) / (e.timeStamp - d.lastT);
          d.lastX = e.clientX; d.lastT = e.timeStamp;
          const to = d.from - (e.clientX - d.x) / (cardWidth() * REACH);
          const held = Math.max(0, Math.min(LAST, to));
          turn.set(held + (to - held) * 0.3); // gives a little past either end
        }}
        onPointerUp={release} onPointerCancel={release}
        onFocus={e => {
          if (!e.target.matches(":focus-visible")) return;
          const i = Array.from(e.currentTarget.children).indexOf(e.target);
          if (i >= 0) turnTo(i);
        }}>
        {SOCIAL_CARDS.map((card, i) => (
          <TurningCard key={card.opens} i={i} turn={turn} spread={spread} front={front} url={socials.find(s => s.label === card.opens)!.url}
            onPress={e => {
              // The front card opens; any other comes round first
              if (dragged.current) e.preventDefault();
              else if (i !== front) { e.preventDefault(); turnTo(i); }
            }} />
        ))}
      </div>
      <div aria-hidden className="mb-9 flex justify-center gap-2">
        {SOCIAL_CARDS.map((card, i) => (
          <span key={card.opens} className={"h-1.5 rounded-full transition-all duration-300 " + (i === front ? "w-6 bg-white" : "w-1.5 bg-white/35")} />
        ))}
      </div>
    </>
  );
};

/** "What's up on socials": a hand of cards that opens as it arrives. The one you point at lifts and the others slide apart. */
export const SocialFan = ({ socials, icons }: Props) => {
  const still = useReducedMotion();
  const fan = useRef<HTMLDivElement>(null);
  const seen = useInView(fan, { once: true, amount: 0.3 });
  const [active, setActive] = useState<number | null>(null);
  const [icon, setIcon] = useState(0);
  const [narrow, setNarrow] = useState(() => matchMedia(TURNING).matches);
  const touched = useRef(false);

  useEffect(() => {
    const query = matchMedia(TURNING);
    const change = () => { setActive(null); setNarrow(query.matches); };
    query.addEventListener("change", change);
    return () => query.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    if (still) return;
    const timer = setInterval(() => setIcon(i => i + 1), 1400);
    return () => clearInterval(timer);
  }, [still]);

  const open = seen || still;
  const angle = (i: number) => {
    if (!open) return 0;
    const away = active === null || active === i ? 0 : (Math.sign(i - active) * 5.5) / Math.abs(i - active);
    return (i - MIDDLE) * 8.6 + away;
  };
  const current = socials[icon % socials.length];
  const Icon = icons[current.icon];

  return (
    <section aria-labelledby="socials-title" className="social-fan py-20 md:py-28 overflow-clip text-center">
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

      {narrow ? <TurningFan socials={socials} still={!!still} onFront={setActive} /> : (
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
                // On a touch screen the first tap brings the card forward, the second opens it
                if (touched.current && active !== i) { e.preventDefault(); setActive(i); }
              }}>
              <motion.div aria-hidden className="social-fan-face" initial={false}
                animate={active === i ? { y: "-4%", scale: 1.07 } : { y: "0%", scale: 1 }} transition={still ? { duration: 0 } : SPRING}><card.Page /></motion.div>
            </motion.a>
          );
        })}
      </div>
      )}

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
