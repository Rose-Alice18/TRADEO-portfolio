import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { COLOURS } from "./WorkReel";

// ── Edit the words here. Every number comes from her CV: keep them true. ──
interface Story {
  name: string; line: string; when: string; colour: string; picture: string; wide?: boolean;
  parts: [string, string][]; numbers?: [string, string][]; tools: string; link?: string;
}
export const STORIES: Record<string, Story> = {
  perpway: {
    name: "PERPway", line: "Rides and deliveries for my campus, with or without internet.", when: "Founder, 2025", colour: "#ff9db0", picture: "/images/perpway.webp", wide: true,
    parts: [
      ["The problem", "People at Ashesi needed rides, packages delivered and things from local vendors. Not everyone has data or a smartphone at the moment they need them."],
      ["What I did", "I founded PERPway to bring it all into one place. There was an app, and a USSD service that works on any phone without internet. I also brought in the drivers and vendors who kept it running."],
      ["What happened", "Over a thousand people used it. It's coming back as PERP: Personalised Easy Rides and Packages."],
    ],
    numbers: [["1,000+", "people served"], ["500+", "deliveries"], ["50+", "vendors"], ["20+", "drivers"]],
    tools: "React, Node.js, Express, MongoDB, Paystack and USSD", link: "https://perpway.vercel.app/",
  },
  "agent-mrika": {
    name: "Agent Mrika", line: "An AI agent that answers customers for small businesses.", when: "Capstone research, 2025 to 2026", colour: COLOURS["agent-mrika"], picture: "/images/work/agent-mrika.svg",
    parts: [
      ["The problem", "Many small businesses in Ghana sell through WhatsApp and Instagram. Every question, price check and order is a message that someone has to answer."],
      ["What I did", "I co-built an agent that handles those chats, and we piloted it with iConnect Ghana. Then I designed 51 test cases to find out if it could really be trusted with customers."],
      ["What happened", "It got 48 of the 51 right. The research was selected for the National Conference on Undergraduate Research 2026."],
    ],
    numbers: [["48 of 51", "test cases right"], ["89.6%", "overall score"]],
    tools: "Python, FastAPI, LangGraph, LangChain, OpenAI and PostgreSQL",
  },
  saynest: {
    name: "SayNest", line: "A home for the new words you meet.", when: "Creator, 2026", colour: COLOURS.saynest, picture: "/images/work/saynest.webp",
    parts: [
      ["The problem", "You meet a new word, look it up, and a week later it's gone. You may also never find out how it's said."],
      ["What I did", "I built a web app where you type a word, say it or scan it from a page. You see what it means, hear how it's said and keep it."],
      ["Where it is now", "It's live and open to anyone at saynest.me, and I'm still building it."],
    ],
    tools: "TypeScript, React, Firebase and Gemini", link: "https://saynest.me",
  },
};
const ORDER = Object.keys(STORIES);

/** One project told in a minute: the problem, what she did, what happened. */
export const ProjectStory = ({ id }: { id: string }) => {
  const root = useRef<HTMLElement>(null);
  const story = STORIES[id];
  const nextId = ORDER[(ORDER.indexOf(id) + 1) % ORDER.length];
  const next = STORIES[nextId];

  // The white site menu turns dark while this pale page is under it
  useEffect(() => {
    const page = root.current!;
    const menu = () => document.documentElement.toggleAttribute("data-light", page.getBoundingClientRect().bottom > 60);
    menu();
    addEventListener("scroll", menu, { passive: true });
    return () => { removeEventListener("scroll", menu); document.documentElement.removeAttribute("data-light"); };
  }, []);

  return (
    <article ref={root} className="relative -mb-10 md:-mb-16 text-[#17171c]" style={{ background: story.colour }}>
      {/* keeps the menu readable while the words pass beneath it */}
      <div aria-hidden className="absolute inset-0 z-10 pointer-events-none">
        <div className="sticky top-0 h-32" style={{ background: `linear-gradient(${story.colour} 66%, transparent)` }} />
      </div>
      <div className="max-w-[1240px] mx-auto px-6 md:px-12 lg:pl-24 pt-32 md:pt-44 pb-28 md:pb-32">
        <header className={"grid gap-10 md:gap-16 items-center " + (story.wide ? "md:grid-cols-[1fr_1.15fr]" : "md:grid-cols-[1.25fr_1fr]")}>
          <div>
            <h1 className="font-display font-black tracking-tighter leading-[0.95] text-[min(14vw,92px)] md:text-[min(7vw,104px)]">{story.name}</h1>
            <p className="mt-5 font-serif font-light tracking-tight leading-[1.15] text-[1.75rem] md:text-4xl text-balance">{story.line}</p>
            <p className="mt-5 font-semibold">{story.when}</p>
          </div>
          <img src={story.picture} alt={`${story.name} on screen`}
            className={"block w-full object-cover object-top rounded-[1.75rem] shadow-[0_40px_80px_-30px_rgba(23,23,28,0.5)] " + (story.wide ? "aspect-[16/10]" : "aspect-[3/4] max-w-[300px] md:max-w-[340px] md:justify-self-end")} />
        </header>

        <div className="mt-16 md:mt-28 space-y-10 md:space-y-14">
          {story.parts.map(([title, text]) => (
            <section key={title} className="grid md:grid-cols-[230px_1fr] gap-2 md:gap-12">
              <h2 className="font-display font-bold tracking-tight text-xl md:pt-1.5">{title}</h2>
              <p className="max-w-[36rem] text-lg md:text-[1.4rem] leading-relaxed text-pretty">{text}</p>
            </section>
          ))}
        </div>

        {story.numbers && (
          <dl className="mt-16 md:mt-24 grid grid-cols-2 md:flex gap-x-6 md:gap-x-20 gap-y-8">
            {story.numbers.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1.5">{label}</dt>
                <dd className="font-serif font-light tracking-tight leading-none whitespace-nowrap text-[min(11vw,3.25rem)] md:text-7xl">{value}</dd>
              </div>
            ))}
          </dl>
        )}

        <p className="mt-14 md:mt-20 max-w-[36rem] leading-relaxed">Made with {story.tools}.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          {story.link && (
            <a href={story.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 min-h-12 px-6 rounded-full bg-[#17171c] text-white font-semibold hover:bg-white hover:text-[#17171c] transition-colors">
              Visit {story.name}<ArrowUpRight size={16} aria-hidden />
            </a>
          )}
          <Link to={`/work/${nextId}`} className="inline-flex items-center gap-2 min-h-12 font-semibold underline underline-offset-4 decoration-2 decoration-[#17171c]/35 hover:decoration-[#17171c]">
            Next: {next.name}<ArrowRight size={16} aria-hidden />
          </Link>
          <Link to="/work" className="inline-flex items-center min-h-12 font-semibold underline underline-offset-4 decoration-2 decoration-[#17171c]/35 hover:decoration-[#17171c]">All my work</Link>
        </div>
      </div>
    </article>
  );
};
