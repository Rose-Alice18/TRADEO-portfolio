import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let locked = false;

/** Site-wide smooth scrolling. Mount once, at the app root. */
export function useSmoothScroll() {
  useEffect(() => {
    // Pages always open at the top; the browser must not jump the old page
    // to a restored position while its exit animation is still playing.
    window.history.scrollRestoration = "manual";

    // Late fonts change text heights, which moves every scroll-driven section
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    // Follows the OS setting live, and tears down when reduced motion turns on
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const instance = new Lenis({ lerp: 0.12 });
      lenis = instance;
      if (locked) instance.stop();

      // Drive Lenis from GSAP's ticker so pinned scenes and scroll share a frame
      const raf = (time: number) => instance.raf(time * 1000);
      instance.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(raf);
        gsap.ticker.lagSmoothing(500, 33);
        instance.destroy();
        lenis = null;
      };
    });
    return () => mm.revert();
  }, []);
}

/** Jump to the top instantly, without a smooth-scroll animation. */
export function resetScroll() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

/** Freeze page scrolling, e.g. behind a full-screen overlay. */
export function setScrollLocked(value: boolean) {
  locked = value;
  document.body.style.overflow = value ? "hidden" : "";
  if (value) lenis?.stop();
  else lenis?.start();
}

/** Glide to a page position over `seconds`; 0 jumps straight there. */
export function scrollToY(y: number, seconds: number) {
  if (lenis) lenis.scrollTo(y, seconds ? { duration: seconds, easing: k => k * k * (3 - 2 * k) } : { immediate: true, force: true });
  else window.scrollTo({ top: y, behavior: "instant" });
}
