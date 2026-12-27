import React, { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { X } from "lucide-react";
import { setScrollLocked } from "./smoothScroll";

const EASE: [number, number, number, number] = [0.77, 0, 0.175, 1];

interface MenuProps {
  items: { label: string; path: string }[];
  socials: { label: string; url: string; icon: React.ReactNode }[];
  onClose: () => void;
}

/** The phone menu: a white curtain with the page names. Sizes follow the screen's width and height, so nothing is ever cut off. */
export const MobileMenu = ({ items, socials, onClose }: MenuProps) => {
  const { pathname } = useLocation();
  const close = useRef<HTMLButtonElement>(null);
  const leave = useRef(onClose);
  leave.current = onClose;

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    const wide = matchMedia("(min-width: 768px)");
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") leave.current(); };
    const onWide = () => { if (wide.matches) leave.current(); };
    setScrollLocked(true);
    close.current?.focus({ preventScroll: true });
    addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      setScrollLocked(false);
      removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      before?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <motion.div role="dialog" aria-modal="true" aria-label="Menu" data-lenis-prevent
      initial={{ clipPath: "inset(0% 0% 100% 0%)" }} animate={{ clipPath: "inset(0% 0% 0% 0%)" }} exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
      transition={{ duration: 0.6, ease: EASE }}
      className="md:hidden fixed inset-0 z-[110] flex flex-col overflow-y-auto bg-white text-[#0c0c0f] px-6 pt-8 pb-7">
      <div className="flex items-center justify-between">
        <Link to="/" onClick={onClose} className="font-display font-black text-2xl tracking-tighter">ROSE<br /><span className="opacity-40">TSATSU</span></Link>
        <button ref={close} type="button" aria-label="Close the menu" onClick={onClose} className="-mr-1.5 grid place-items-center w-11 h-11 rounded-full outline-none focus-visible:ring-2 ring-[#0c0c0f]"><X size={24} /></button>
      </div>

      <nav aria-label="Pages" className="my-auto py-6">
        {items.map((item, i) => {
          const here = pathname === item.path;
          return (
            <div key={item.path} className="overflow-hidden">
              <motion.div initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.7, delay: 0.25 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}>
                <Link to={item.path} onClick={onClose} aria-current={here ? "page" : undefined}
                  className={"flex items-center h-[1.36em] leading-none tracking-tight whitespace-nowrap text-[min(14.5vw,9svh,64px)] " +
                    (here ? "font-serif font-light" : "font-display font-bold active:opacity-60")}>
                  <span className={here ? "relative top-[0.07em] text-[1.12em]" : undefined}>{item.label}</span>
                </Link>
              </motion.div>
            </div>
          );
        })}
      </nav>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.5 }}
        className="-mx-2.5 flex flex-wrap max-w-[360px] justify-between max-[300px]:justify-start">
        {socials.map(s => (
          <a key={s.label} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label}
            className="grid place-items-center w-9 min-[350px]:w-[38px] h-11 text-[#0c0c0f]/65 active:text-[#0c0c0f]">{s.icon}</a>
        ))}
      </motion.div>
    </motion.div>
  );
};
