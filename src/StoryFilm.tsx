import React, { useEffect, useRef } from "react";
import { createStoryFilm } from "./filmScenes.js";
import { EndButtons, glideTo, PlayIcon, SpeedButton, storySpeed } from "./StorySpeed";

// ── Edit the words here. Keep all 20 scenes, in this order: each belongs to a drawing in filmScenes.js ──
interface Caption { when?: string; title: string; text: React.ReactNode; dark?: boolean }
const CAPTIONS: Caption[] = [
  { title: "Hi, I'm Roseline.",
    text: "I'm from Keta, in the Volta Region of Ghana. Let me show you how I got from this shore to where I am now." },
  { title: "I was the library prefect.", dark: true,
    text: "I went to Keta Convent Girls for primary school and junior high school." },
  { title: "I was always at the community library too.", dark: true,
    text: "I won recognitions at the Keta Community Library for always turning up and for reading." },
  { when: "2018 to 2021, St. Rose's in Akwatia", title: "I studied science and lived for the arts.",
    text: "My course was General Science. I also designed for the Child Rights Club, helped lead the Arts Club and was in the live band." },
  { when: "2022 to 2026, Berekuso", title: "Then I got into Ashesi.",
    text: "I studied Management Information Systems as a Mastercard Foundation Scholar, and made the Dean's List from 2024 to 2026." },
  { when: "At Ashesi", title: "I showed up for other students.",
    text: "I served on the Welfare, Academic and Entrepreneurship committees. I was a peer coach, then Peer Coach Captain." },
  { when: "Twafoman Senior High Technical", title: "I taught in a high school nearby.",
    text: "I was a teaching assistant. I helped students with English and essay writing as they prepared for WASSCE." },
  { when: "A separate project at Twafoman", title: "Another time, I taught them to make soap.",
    text: "We made hand sanitizer, detergent and fabric softener too." },
  { when: "Also at Twafoman", title: "I set up a sanitation club.",
    text: "It was a project of its own, for the students at the school." },
  { when: "Volunteering, HIECH Foundation", title: "I give my time to children.",
    text: "HIECH is a Ghanaian nonprofit that supports children through education and outreach. I'm one of its volunteers." },
  { when: "In high school, Shout Out", title: "I drew the paper people wrote their letters on.",
    text: "Shout Out was how students sent letters to other schools. I designed the pages, drew on them by hand and sold them." },
  { when: "At Ashesi, Lettered Petals", title: "So I brought letter writing back.",
    text: "Lettered Petals is that same idea, grown up: handwritten letters, scrolls and message jars, tied with twine." },
  { when: "2024, FrɛDoctor, now LyluHealth", title: "I built a way to reach a doctor.",
    text: "It's an AI health triage platform for Ghana, and I'm the founder and CEO. Each dot is one of 128 students who helped me test the need for it." },
  { when: "2025, PERPway", title: "I helped my campus get around.",
    text: "Students booked rides and deliveries in our app, or by USSD without internet. We served over 1,000 people. It's coming back as PERP: Personalised Easy Rides and Packages." },
  { when: "2025, BashcoFreeze", title: "We won second place.",
    text: "BashcoFreeze is a cold storage idea to stop harvests going to waste. We pitched it at the Lancaster Hotel, at an international convening of Mastercard Foundation Scholars." },
  { when: "2025 to 2026, Agent Mrika", title: "My capstone talks to customers.",
    text: "It replies for small businesses on WhatsApp and Instagram. We ran 51 test cases and it got 48 right. It was selected for NCUR 2026." },
  { when: "Now, Veelake AI", title: "Today I'm building Veelake AI.",
    text: "I'm co-founder and Chief Business Officer. I also run our short videos explaining trending Ghanaian stories." },
  { when: "Now, some of the projects I'm working on", title: "I love projects that solve real problems.", dark: true,
    text: <><a href="https://saynest.me" target="_blank" rel="noreferrer">SayNest</a> helps people look up, hear and keep new words. SunHarv dries tomatoes and peppers in Techiman. <span className="film-more">And I'm not done: there are many more to come.</span></> },
  { when: "Now, national service", title: "I'm back in the library.",
    text: "The library prefect from Keta is now a library assistant at Ashesi's Warren Library." },
  { title: "Now you know me a little.",
    text: "I'd love to know you too. Keep scrolling to say hello." },
];

// One per scene; blank = no link of its own
const CHAPTER_LINKS = ["Keta", "Convent", "", "St. Rose's", "Ashesi", "Service", "", "", "", "", "Ventures", "", "", "", "", "", "Now", "", "Library", "Home"];

// Small phones only have room for the first sentence (filmScenes.js decides)
const FirstThenMore = ({ text }: { text: string }) => {
  const [first, ...rest] = text.split(/(?<=\.) (?=[A-Z])/);
  return <>{first}{rest.length > 0 && <span className="film-more"> {rest.join(" ")}</span>}</>;
};

/** Her life as one continuous drawn film that follows the scroll. */
export const StoryFilm = () => {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const play = useRef<HTMLButtonElement>(null);
  const hint = useRef<HTMLButtonElement>(null);
  const cardLink = useRef<HTMLAnchorElement>(null);
  const film = useRef<ReturnType<typeof createStoryFilm> | null>(null);

  useEffect(() => {
    const root = section.current!;
    const links: (HTMLElement | undefined)[] = [];
    root.querySelectorAll<HTMLElement>("[data-chapter]").forEach(a => { links[Number(a.dataset.chapter)] = a; });
    film.current = createStoryFilm({
      section: root, stage: stage.current!, canvas: canvas.current!, captions: [...root.querySelectorAll<HTMLElement>(".film-caption")],
      links, playButton: play.current!, hint: hint.current!, cardLink: cardLink.current!,
      timeline: document.getElementById("timeline")!, finale: document.getElementById("mystique")!, speed: storySpeed,
    });
    return () => { film.current?.destroy(); film.current = null; };
  }, []);

  return (
      <section ref={section} aria-label="My story" className="relative" style={{ height: "1650vh" }}>
        <div ref={stage} className="film-stage sticky top-0 h-[100svh] overflow-hidden bg-[#1c3fc4] text-white">
          <canvas ref={canvas} role="img" className="absolute inset-0 block h-full w-full"
            aria-label="An illustrated film. Waves at Keta become the lines of a library card, a paper plane, a rose in a flask, the hills of Berekuso and a road. The road becomes one line that draws each job and venture, until a drying mat becomes a bookcase, and a book opens back onto the sea at Keta." />
          {CAPTIONS.map((c, i) => {
            const Heading = i === 0 ? "h1" : "h2";
            return (
              <div key={c.title} className={"film-caption" + (c.dark ? " text-[#1b1238]" : "") + (i === 0 || i === CAPTIONS.length - 1 ? " film-high" : "")}>
                {c.when && <p className="film-when">{c.when}</p>}
                <Heading>{c.title}</Heading>
                <p>{typeof c.text === "string" ? <FirstThenMore text={c.text} /> : c.text}</p>
              </div>
            );
          })}
          {/* lies over the drawn SayNest card; the link in the words does the same for keyboards and screen readers */}
          <a ref={cardLink} href="https://saynest.me/" target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden title="Visit SayNest"
            className="absolute left-0 top-0" style={{ visibility: "hidden" }} />
          <button ref={hint} type="button" className="film-hint" onClick={() => film.current?.step(1)}>
            <span>Scroll to begin the story</span>
            <svg viewBox="0 0 24 24" aria-hidden><path d="M12 4v15M6 13l6 6 6-6" /></svg>
          </button>
          <div className="film-bar">
            <button ref={play} type="button" className="film-play" aria-label="Play the story" onClick={() => film.current?.toggle()}><PlayIcon /></button>
            <span className="film-steps">
              <button type="button" aria-label="Previous chapter" onClick={() => film.current?.step(-1)}><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg></button>
              <button type="button" aria-label="Next chapter" onClick={() => film.current?.step(1)}><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg></button>
            </span>
            <SpeedButton />
            <EndButtons first={() => film.current?.stop()} />
            <button type="button" className="film-timeline" data-glide onClick={() => { film.current?.stop(); glideTo("timeline"); }}>Timeline</button>
            <nav aria-label="Chapters">
              {CHAPTER_LINKS.map((name, i) => name && <button key={name} type="button" data-chapter={i} onClick={() => film.current?.go(i)}>{name}</button>)}
            </nav>
          </div>
        </div>
      </section>
  );
};
