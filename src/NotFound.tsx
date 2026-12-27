import { Link } from "react-router-dom";
import { motion } from "motion/react";

// The shelf: [colour, height %, thickness]. The empty place is where the missing page should be.
const BOOKS: ([string, number, number] | null)[] = [
  ["#ff8fae", 78, 1], ["#9cc4ff", 92, 1.4], ["#f4efe6", 70, 0.9], ["#ffd84d", 86, 1.2], ["#0f8f6c", 96, 1], ["#c9b5ff", 74, 1.3],
  null,
  ["#ffb27a", 90, 1.1], ["#1c3fc4", 80, 1.5], ["#a5efe3", 94, 0.9], ["#d81e5b", 72, 1.2], ["#f4efe6", 88, 1], ["#b9e88f", 82, 1.3],
];

/** Shown for any address that isn't a page. She was a library prefect, so it's a gap on the shelf. */
export const NotFound = () => (
  <main className="min-h-[100svh] flex flex-col md:justify-center px-6 md:px-12 lg:pl-28 pt-28 md:pt-32 pb-28 md:pb-24 max-w-[1400px] mx-auto">
    <div aria-hidden className="w-full max-w-3xl">
      <div className="flex items-end gap-[0.6%] h-[17svh] md:h-[32svh] px-[2%]">
        {BOOKS.map((book, i) => book ? (
          <motion.div key={i} className="relative origin-bottom rounded-t-[3px]" style={{ backgroundColor: book[0], height: `${book[1]}%`, flex: book[2] }}
            initial={{ scaleY: 0 }} animate={{ scaleY: 1, rotate: i === 7 ? -9 : 0 }}
            transition={{ duration: 0.6, delay: 0.25 + i * 0.04, ease: [0.2, 0.8, 0.2, 1], rotate: { delay: 1.1, duration: 0.5, ease: [0.4, 0, 0.6, 1] } }}>
            <span className="absolute inset-x-[18%] top-[12%] h-[3px] bg-[#17171c]/50" />
            <span className="absolute inset-x-[18%] top-[17%] h-[3px] bg-[#17171c]/50" />
          </motion.div>
        ) : <div key={i} style={{ flex: 2.6 }} />)}
      </div>
      <div className="h-3 rounded-sm bg-[#a8622e]" />
    </div>

    <h1 className="mt-7 md:mt-12 font-serif font-light tracking-tight text-4xl md:text-7xl leading-[1.02] text-balance">This page isn't on the shelf.</h1>
    <p className="mt-3 md:mt-5 text-base md:text-lg text-white/75 max-w-xl leading-relaxed">It may have moved, or the address has a typing mistake. Try one of these instead.</p>
    <nav aria-label="Other pages" className="mt-5 md:mt-7 flex flex-wrap items-center gap-x-6 md:gap-x-7 gap-y-1">
      <Link to="/" className="inline-flex items-center min-h-12 px-6 rounded-full bg-white text-[#17171c] font-semibold hover:bg-[#ff8fae] transition-colors">Go to the home page</Link>
      {[["My work", "/work"], ["My story", "/about"], ["Say hello", "/contact"]].map(([label, to]) => (
        <Link key={to} to={to} className="inline-flex items-center min-h-12 font-semibold underline underline-offset-8 decoration-2 decoration-white/30 hover:decoration-white transition-colors">{label}</Link>
      ))}
    </nav>
  </main>
);
