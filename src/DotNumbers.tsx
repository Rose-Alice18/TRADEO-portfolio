import React, { useEffect, useRef } from "react";

// ── About her, not about users or prizes. Every number is backed by the names under it. ──
const NUMBERS = [
  { number: "4", label: "ventures started", names: "Veelake, PERPway, Lettered Petals and FrɛDoctor", colour: "#ff8fae" },
  { number: "15+", label: "projects built", names: "SayNest, Agent Mrika, ChatChain AI, PharmaVault, Scrib and more", colour: "#7fe3b6" },
  { number: "7+", label: "leadership roles served", names: "Peer Coach Captain, three student council committees, project team lead, vice president of my high school Arts Club and more", colour: "#b9c4ff" },
];

/** Where the dots go to spell a number, from the left edge, and how far apart they are. */
function spell(text: string, W: number, H: number) {
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  const font = (px: number) => { g.font = `700 ${px}px "Space Grotesk", sans-serif`; };
  font(100);
  // sized by the widest number, so all three match
  const px = Math.min(H * 1.25, (W * 0.94 / Math.max(...NUMBERS.map(n => g.measureText(n.number).width))) * 100);
  font(px);
  const m = g.measureText(text);
  g.fillText(text, m.actualBoundingBoxLeft + 2, H / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
  const ink = g.getImageData(0, 0, W, H).data;
  const step = Math.max(3, px / 36);
  const spots: [number, number][] = [];
  for (let row = 0, y = step / 2; y < H; row++, y += step * 0.866)
    for (let x = row % 2 ? step : step / 2; x < W; x += step)
      if (ink[((y | 0) * W + (x | 0)) * 4 + 3] > 120) spots.push([x, y]);
  return { spots, size: step * 0.41 };
}

const DotNumber = ({ number, colour }: { number: string; colour: string }) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = canvas.current!, g = cv.getContext("2d")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dots: { x: number; y: number; vx: number; vy: number; tx: number; ty: number; wait: number }[] = [];
    let W = 0, H = 0, size = 1, frame = 0, awake = 0, onScreen = false, gathered = false;
    const mouse = { x: -9999, y: -9999 };

    const tick = (ms: number) => {
      const reach = Math.min(90, W * 0.24);
      g.clearRect(0, 0, W, H);
      g.fillStyle = colour;
      g.beginPath();
      for (const d of dots) {
        if (gathered && ms > d.wait) { d.vx += (d.tx - d.x) * 0.045; d.vy += (d.ty - d.y) * 0.045; }
        const dx = d.x - mouse.x, dy = d.y - mouse.y, far = Math.hypot(dx, dy);
        if (far < reach && far > 0) { const push = (1 - far / reach) ** 2 * 7; d.vx += dx / far * push; d.vy += dy / far * push; }
        d.vx *= 0.8; d.vy *= 0.8; d.x += d.vx; d.y += d.vy;
        g.moveTo(d.x + size, d.y);
        g.arc(d.x, d.y, size, 0, 6.2832);
      }
      g.fill();
      // sleeps once everything has settled
      frame = onScreen && ms < awake ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { awake = performance.now() + 2600; if (!frame) frame = requestAnimationFrame(tick); };

    const fit = () => {
      const w = cv.clientWidth, h = cv.clientHeight;
      if (!w || !h) return;
      W = w; H = h;
      const d = Math.min(devicePixelRatio || 1, 2);
      cv.width = W * d; cv.height = H * d;
      g.setTransform(d, 0, 0, d, 0, 0);
      const s = spell(number, W, H);
      size = s.size;
      const placed = gathered || reduced;
      dots = s.spots.map(([tx, ty]) => ({ tx, ty, vx: 0, vy: 0, wait: 0, x: placed ? tx : Math.random() * W, y: placed ? ty : Math.random() * H }));
      wake();
    };
    const gather = () => {
      if (gathered) return;
      gathered = true;
      const now = performance.now();
      for (const d of dots) d.wait = now + (d.tx / W) * 500 + Math.random() * 350;
      wake();
    };

    const resize = new ResizeObserver(() => { if (cv.clientWidth !== W || cv.clientHeight !== H) fit(); });
    const watch = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (e.intersectionRatio > 0.6) gather(); if (onScreen) wake(); }, { threshold: [0, 0.65] });
    let gone = false;
    document.fonts.load('700 100px "Space Grotesk"').catch(() => {}).then(() => { if (gone) return; fit(); resize.observe(cv); watch.observe(cv); });
    const move = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; wake(); };
    const leave = () => { mouse.x = mouse.y = -9999; wake(); };
    if (!reduced) { cv.addEventListener("pointermove", move); cv.addEventListener("pointerdown", move); for (const n of ["pointerleave", "pointercancel", "pointerup"]) cv.addEventListener(n, leave); }
    return () => {
      gone = true; cancelAnimationFrame(frame); resize.disconnect(); watch.disconnect();
      cv.removeEventListener("pointermove", move); cv.removeEventListener("pointerdown", move);
      for (const n of ["pointerleave", "pointercancel", "pointerup"]) cv.removeEventListener(n, leave);
    };
  }, []);
  return <canvas ref={canvas} aria-hidden className="block w-full h-[36vw] md:h-[12vw] max-h-[172px] touch-pan-y" />;
};

/** Ventures, projects and roles, each number drawn by dots that gather when it comes into view and part around the mouse. */
export const DotNumbers = () => (
  <ul className="pt-10 md:pt-14 border-t border-white/5 grid md:grid-cols-3 gap-x-10 lg:gap-x-16 gap-y-10">
    {NUMBERS.map(n => (
      <li key={n.label}>
        <DotNumber number={n.number} colour={n.colour} />
        <p className="mt-3 md:mt-5 font-serif font-light tracking-tight leading-[1.1] text-[1.9rem] lg:text-4xl"><span className="sr-only">{n.number} </span>{n.label}</p>
        <p className="mt-2 text-[15px] md:text-base leading-relaxed text-white/60 max-w-[22rem] text-pretty">{n.names}</p>
      </li>
    ))}
  </ul>
);
