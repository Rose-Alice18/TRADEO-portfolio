import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import * as Si from "react-icons/si";
import { COLOURS } from "./WorkReel";

type Glyph = React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
type Tool = [name: string, icon?: unknown, brand?: string];

// To add a tool, put it in a group here; to show where it was used, add its name to a project below.
const GROUPS: { name: string; tools: Tool[] }[] = [
  { name: "Languages", tools: [
    ["Python", Si.SiPython, "#ffd43b"], ["TypeScript", Si.SiTypescript, "#4c9aea"], ["JavaScript", Si.SiJavascript, "#f7df1e"], ["PHP", Si.SiPhp, "#9ba3e0"],
    ["Dart", Si.SiDart, "#40c4ff"], ["SQL"], ["Java", Si.SiOpenjdk, "#f89820"], ["C"], ["C++", Si.SiCplusplus, "#659ad2"], ["Go", Si.SiGo, "#00add8"],
    ["Motoko"], ["Solidity", Si.SiSolidity], ["HTML", Si.SiHtml5, "#f1693f"], ["CSS", Si.SiCss, "#a06be0"], ["Sass", Si.SiSass, "#cc6699"],
  ] },
  { name: "Apps and websites", tools: [
    ["React", Si.SiReact, "#61dafb"], ["Next.js", Si.SiNextdotjs], ["Flutter", Si.SiFlutter, "#54c5f8"], ["Node.js", Si.SiNodedotjs, "#6cc24a"], ["Express", Si.SiExpress],
    ["FastAPI", Si.SiFastapi, "#13b3a2"], ["Flask", Si.SiFlask], ["Tailwind CSS", Si.SiTailwindcss, "#22c1dc"], ["Vite", Si.SiVite, "#9a7bff"], ["Paystack"],
    ["Internet Computer", Si.SiInternetcomputer, "#c779d0"],
  ] },
  { name: "Databases", tools: [
    ["MongoDB", Si.SiMongodb, "#4faa41"], ["PostgreSQL", Si.SiPostgresql, "#6d93f5"], ["MySQL", Si.SiMysql, "#f29111"], ["Firebase", Si.SiFirebase, "#ffa000"], ["Supabase", Si.SiSupabase, "#3ecf8e"],
    ["SQLAlchemy", Si.SiSqlalchemy, "#e0574f"], ["Alembic"], ["Cloudinary", Si.SiCloudinary, "#6f8bff"],
  ] },
  { name: "AI and data", tools: [
    ["LangGraph", Si.SiLanggraph], ["LangChain", Si.SiLangchain], ["OpenAI", Si.SiOpenai], ["Gemini", Si.SiGooglegemini, "#8ab4f8"], ["Llama", Si.SiMeta, "#3b8cff"], ["RAG"], ["AssemblyAI"], ["XGBoost"],
    ["Hugging Face", Si.SiHuggingface, "#ffd21e"], ["PyTorch", Si.SiPytorch, "#ee5a3a"], ["scikit-learn", Si.SiScikitlearn, "#f7931e"], ["pandas", Si.SiPandas, "#b39cf0"],
    ["NumPy", Si.SiNumpy, "#5fa8e6"], ["Jupyter", Si.SiJupyter, "#f37626"], ["Streamlit", Si.SiStreamlit, "#ff5b5b"],
  ] },
  { name: "Design and delivery", tools: [
    ["Figma", Si.SiFigma, "#f2643d"], ["Adobe"], ["Canva"], ["Git", Si.SiGit, "#f05032"], ["GitHub", Si.SiGithub], ["Docker", Si.SiDocker, "#2f9bf0"], ["Vercel", Si.SiVercel], ["Postman", Si.SiPostman, "#ff6c37"],
  ] },
];

// Taken from each project's own code, so only add what a project really uses
const PROJECTS: { name: string; colour: string; uses: string[] }[] = [
  { name: "SayNest", colour: COLOURS.saynest, uses: ["TypeScript", "React", "Node.js", "Express", "Tailwind CSS", "Vite", "Firebase", "Gemini", "HTML", "CSS"] },
  { name: "PERPway", colour: "#ff9db0", uses: ["JavaScript", "React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Cloudinary", "Paystack", "Vercel", "HTML", "CSS"] },
  { name: "Agent Mrika", colour: "#c9b5ff", uses: ["Python", "FastAPI", "LangGraph", "LangChain", "OpenAI", "PostgreSQL", "SQL", "SQLAlchemy", "Alembic", "pandas"] },
  { name: "PharmaVault", colour: COLOURS.pharmavault, uses: ["Dart", "Flutter", "PHP", "Supabase", "PostgreSQL", "SQL", "Paystack"] },
  { name: "LaundroSphere", colour: COLOURS.laundry, uses: ["PHP", "JavaScript", "MySQL", "SQL", "HTML", "CSS"] },
  { name: "Doctor AI", colour: COLOURS["doc-ai"], uses: ["Python", "Llama", "Hugging Face", "PyTorch", "Jupyter", "Flask", "pandas", "NumPy"] },
  { name: "Lylu Summary Agent", colour: COLOURS["lylu-summary"], uses: ["Python", "AssemblyAI", "LangGraph", "LangChain", "OpenAI", "NumPy", "Jupyter"] },
  { name: "Sports Prediction", colour: COLOURS.sports, uses: ["Python", "scikit-learn", "XGBoost", "pandas", "NumPy", "Streamlit", "Jupyter"] },
  { name: "ChatChain AI", colour: "#e3b8ff", uses: ["Motoko", "Internet Computer", "JavaScript", "HTML", "CSS"] },
  { name: "Scrib", colour: COLOURS.scrib, uses: ["Dart", "Flutter", "JavaScript", "Node.js", "Express"] },
  { name: "Fit Inspire", colour: "#ffc2cd", uses: ["PHP", "JavaScript", "MySQL", "SQL", "HTML", "CSS"] },
];

type Pick = { project: number } | { tool: string };

/** "What I Work With": press a project and the tools it was made with light up; press a tool to see where it was used. */
export const Toolbox = () => {
  const root = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const seen = useInView(root, { amount: 0.3 });
  const [pick, setPick] = useState<Pick>({ project: 0 });
  const [playing, setPlaying] = useState(true);

  // Steps through the projects by itself until someone takes over
  useEffect(() => {
    if (!playing || !seen || still) return;
    const timer = setInterval(() => setPick(p => ({ project: "project" in p ? (p.project + 1) % PROJECTS.length : 0 })), 2800);
    return () => clearInterval(timer);
  }, [playing, seen, still]);
  const choose = (next: Pick) => { setPlaying(false); setPick(next); };

  const project = "project" in pick ? PROJECTS[pick.project] : null;
  const tool = "tool" in pick ? pick.tool : null;
  const lit = (name: string) => (project ? project.uses.includes(name) : name === tool);
  const usedIn = tool ? PROJECTS.filter(p => p.uses.includes(tool)) : [];

  return (
    <div ref={root} className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 lg:pl-24 pt-16 md:pt-24 pb-24 md:pb-32 border-t border-white/[0.05]">
      <h2 className="text-4xl md:text-6xl font-display font-black tracking-tight">What I Work With</h2>
      <p className="mt-4 font-serif font-light text-xl md:text-2xl text-white/80">Pick a project to see what it's made with, or a tool to see where I've used it.</p>

      <div className="mt-10 md:mt-14 grid lg:grid-cols-[230px_1fr] gap-x-14 gap-y-10">
        <div role="group" aria-label="Projects" className="flex flex-wrap lg:flex-col items-start gap-x-5 lg:gap-x-0 lg:sticky lg:top-32 lg:self-start">
          {PROJECTS.map((p, i) => {
            const on = p === project || usedIn.includes(p);
            return (
              <button key={p.name} type="button" aria-pressed={p === project} onClick={() => choose({ project: i })}
                className={"min-h-11 text-left font-display font-bold tracking-tight text-xl lg:text-[1.7rem] leading-none transition-colors duration-300 " + (on ? "" : "text-white/55 hover:text-white")} style={on ? { color: p.colour } : undefined}>
                {p.name}
              </button>
            );
          })}
        </div>

        <div className="space-y-8 md:space-y-10">
          {GROUPS.map(group => (
            <div key={group.name}>
              <h3 className="mb-3 text-base text-white/60">{group.name}</h3>
              <ul className="flex flex-wrap gap-x-1 gap-y-1 -ml-3">
                {group.tools.map(([name, icon, brand = "#fff"]) => {
                  const Icon = icon as Glyph | undefined;
                  const on = lit(name);
                  return (
                    <li key={name}>
                      <button type="button" aria-pressed={name === tool} onClick={() => choose({ tool: name })}
                        className={"inline-flex items-center gap-2 min-h-11 rounded-full px-3 font-display font-bold tracking-tight text-lg md:text-2xl leading-none transition-[background-color,color,opacity] duration-500 " + (on ? "text-[#17171c]" : "text-white opacity-55 hover:opacity-100")}
                        style={{ backgroundColor: on ? project?.colour ?? usedIn[0]?.colour ?? "#fff" : "transparent" }}>
                        {Icon && <Icon className="text-[0.8em] shrink-0 transition-colors duration-500" style={{ color: on ? "#17171c" : brand }} />}
                        {name}
                      </button>
                    </li>
                  );
                })}
              </ul>
              {/* On phones the project names are out of sight by now, so the answer appears right here */}
              {usedIn.length > 0 && group.tools.some(([name]) => name === tool) && (
                <p role="status" className="lg:hidden mt-3 text-base text-white">{tool} is in {new Intl.ListFormat("en").format(usedIn.map(p => p.name))}.</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
