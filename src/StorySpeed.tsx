import { useEffect, useSyncExternalStore } from "react";
import { scrollToY } from "./smoothScroll";

// How fast the Story page plays and travels. The film, the timeline and the closing scene share it.
const SPEEDS = [1, 1.5, 2, 3];
let speed = SPEEDS[0];

type Place = "top" | "timeline" | "bottom";
let heading: Place | null = null; // where a glide is going, while one is under way
let frame = 0;
let hands: AbortController | null = null;

const listeners = new Set<() => void>();
const subscribe = (changed: () => void) => { listeners.add(changed); return () => { listeners.delete(changed); }; };
const tell = () => listeners.forEach(changed => changed());

export const storySpeed = () => speed;

const PLACES: Record<Place, () => number> = {
  top: () => 0,
  timeline: () => document.getElementById("timeline")!.getBoundingClientRect().top + scrollY,
  bottom: () => document.getElementById("mystique")!.getBoundingClientRect().bottom + scrollY - innerHeight,
};
const LONGEST = 6; // seconds from one end of the page to the other at normal speed

export const stopGlide = () => {
  cancelAnimationFrame(frame);
  hands?.abort();
  hands = null;
  document.documentElement.removeAttribute("data-gliding");
  if (heading) { heading = null; tell(); }
};

/** Travel through the page to a place. The speed can be changed on the way; the same button, or scrolling by hand, stops it. */
export const glideTo = (place: Place) => {
  const again = heading === place;
  stopGlide();
  if (again) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return scrollToY(PLACES[place](), 0);

  const from = scrollY;
  const seconds = Math.min(LONGEST, Math.max(1.2, Math.abs(PLACES[place]() - from) / innerHeight * 0.3));
  let last = performance.now(), gone = 0;
  heading = place;
  tell();
  // The timeline passes by with everything already showing, instead of fading in too late to be seen
  document.documentElement.setAttribute("data-gliding", "");
  document.querySelectorAll<HTMLImageElement>("#timeline img").forEach(img => { img.loading = "eager"; });

  hands = new AbortController();
  const listen = { capture: true, passive: true, signal: hands.signal };
  const elsewhere = (e: Event) => { if (!(e.target as HTMLElement).closest?.(".film-speed, [data-glide]")) stopGlide(); };
  for (const type of ["wheel", "touchmove"]) addEventListener(type, stopGlide, listen);
  for (const type of ["pointerdown", "click", "keydown"]) addEventListener(type, elsewhere, listen);

  const tick = (now: number) => {
    gone = Math.min(1, gone + Math.min(0.05, Math.max(0, now - last) / 1000) * speed / seconds);
    last = now;
    scrollToY(from + (PLACES[place]() - from) * gone * gone * (3 - 2 * gone), 0);
    if (gone === 1) return stopGlide();
    frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
};

/** Press for the next speed; after the fastest it goes back to normal. */
export const SpeedButton = () => {
  const now = useSyncExternalStore(subscribe, storySpeed);
  const next = () => {
    speed = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length];
    tell();
  };
  return (
    <button type="button" className="film-speed" title="Change the speed" aria-label={`Speed ${now} times. Press to change`} onClick={next}>{now}×</button>
  );
};

/** Play or pause, drawn by the CSS from data-playing. */
export const PlayIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden className="film-play-icon"><path className="when-paused" d="M8 5.5v13l10.5-6.5z" /><path className="when-playing" d="M8 6v12M16 6v12" /></svg>
);

const ENDS = [
  { place: "top", title: "To the top", label: "Go to the top of the page", lines: "M5 4h14M12 20V9M6.5 14L12 8.5l5.5 5.5" },
  { place: "bottom", title: "To the bottom", label: "Go to the bottom of the page", lines: "M5 20h14M12 4v11M6.5 10l5.5 5.5 5.5-5.5" },
] as const;

/** Glide to the very top, or to the last scene with "Say hello". `first` stops whatever is playing. */
export const EndButtons = ({ first, only }: { first?: () => void; only?: Place }) => {
  const going = useSyncExternalStore(subscribe, () => heading);
  useEffect(() => stopGlide, []);
  return (
    <span className="film-ends">
      {ENDS.filter(end => !only || end.place === only).map(end => (
        <button key={end.place} type="button" data-glide title={going === end.place ? "Stop here" : end.title} aria-label={end.label} aria-pressed={going === end.place}
          onClick={() => { first?.(); glideTo(end.place); }}>
          <svg viewBox="0 0 24 24" aria-hidden><path d={end.lines} /></svg>
        </button>
      ))}
    </span>
  );
};
