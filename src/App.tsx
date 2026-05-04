/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useLocation
} from "react-router-dom";
import { motion, AnimatePresence, useScroll, useSpring, useMotionValue, useTransform, useMotionTemplate } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  ArrowRight, 
  Volume2,
  VolumeX,
  Plus,
  ArrowUpRight,
  Menu,
  X,
  Play,
  Navigation
} from "lucide-react";
import {
  SiReact,
  SiTypescript,
  SiPython,
  SiNodedotjs,
  SiTailwindcss,
  SiNextdotjs,
  SiMysql,
  SiFlutter,
  SiPostgresql,
  SiDocker,
  SiFigma,
  SiGit
} from "react-icons/si";
import {
  FaYoutube,
  FaTiktok,
  FaInstagram,
  FaTwitter,
  FaSnapchatGhost,
  FaLinkedinIn,
  FaGithub,
  FaWhatsapp
} from "react-icons/fa";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

/** Utility for Tailwind class merging */
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- DATA ---
const DATA = {
  name: "Roseline Tsatsu",
  fullName: "Tsatsu Roseline Dzidzeme",
  tagline: "MIS Graduate · Builder · AI Researcher",
  location: "Accra, Ghana",
  summary: "Mastercard Foundation Scholar at Ashesi University, Ghana. Building AI systems, health technology, and ventures for the African market.",
  profileImage: "https://res.cloudinary.com/dimixdrfu/image/upload/v1777663654/Enya_Dzidzeme_904-1536_1-Retouched_d6s2xo.jpg",
  altImage: "https://res.cloudinary.com/dimixdrfu/image/upload/v1777663921/_6__1497_aegxhm.jpg",
  photo3: "https://res.cloudinary.com/dimixdrfu/image/upload/v1777663930/Professional_photo_wbytnz.jpg",
  contact: {
    email: "roselinetsatsu@gmail.com",
    github: "https://github.com/Rose-Alice18/",
    linkedin: "https://www.linkedin.com/in/roselinetsatsu"
  },
  experience: [
    {
      company: "Nokwary Technologies",
      role: "Software Engineer Intern",
      period: "May 2025 — Aug 2025",
      description: "Contributed to software development projects under the guidance of the engineering team. Gained hands-on experience applying technical knowledge to practical real-world problems.",
      skills: ["Python", "Software Development"]
    },
    {
      company: "Warren Library — Ashesi University",
      role: "Library Work Study",
      period: "Jan 2025 — Present",
      description: "Assisted students in navigating library resources and research materials. Helped maintain library operations, ensuring an efficient and conducive study environment.",
      skills: ["Information Management", "Operations"]
    },
    {
      company: "Twafoman Senior High Technical School",
      role: "Teaching Assistant (Volunteer)",
      period: "Sep 2024 — Present",
      description: "Assisted students in mastering English language concepts, comprehension, and essay writing. Organized review sessions and practice exams to prepare students for WASSCE.",
      skills: ["Communication", "Mentorship"]
    },
    {
      company: "Ashesi Student Council",
      role: "Academic Committee, Member",
      period: "Jan 2024 — Dec 2024",
      description: "Worked with administration to resolve academic challenges during the trimester transition. Provided strategic input for resolving scheduling conflicts, fostering student success.",
      skills: ["Strategic Planning", "Leadership"]
    },
    {
      company: "Ashesi Student Council",
      role: "Welfare Committee, Member",
      period: "Feb 2023 — Dec 2023",
      description: "Collaborated to implement welfare initiatives promoting student well-being and mental health. Organised events focused on mental health and inclusivity, fostering a more supportive campus environment.",
      skills: ["Event Planning", "Community Building"]
    },
    {
      company: "Ashesi Student Council",
      role: "Entrepreneurship Committee, Member",
      period: "Jan 2025 — Dec 2025",
      description: "Designed monitoring and reporting systems for student business loans. Built accountability mechanisms to track the progress and impact of student-led ventures on campus.",
      skills: ["Systems Design", "Entrepreneurship", "Accountability"]
    }
  ],
  education: [
    {
      institution: "Ashesi University",
      degree: "BSc. Management and Information Systems",
      year: "2022 — 2026",
      status: "MasterCard Foundation Scholar • Expected: 2026"
    },
    {
      institution: "St. Rose's Senior High School",
      degree: "General Science (WASSCE)",
      year: "2018 — 2021",
      note: "Best student in Creative Arts (2021)"
    }
  ],
  projects: [
    {
      id: "chatchain",
      title: "ChatChain AI",
      category: "LLM & Engineering",
      description: "A sophisticated AI communication platform built for seamless interaction and chain-of-thought processing.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200",
      link: "https://github.com/Rose-Alice18/ChatChain",
      year: "2024"
    },
    {
      id: "doc-ai",
      title: "Doctor AI",
      category: "HealthTech",
      description: "AI-powered chatbot with speech-to-text technology, enabling users with disabilities or low physical strength to access medical consultation through voice input.",
      image: "https://images.unsplash.com/photo-1531746790731-6c087fecd05a?auto=format&fit=crop&q=80&w=1200",
      link: "https://github.com/Rose-Alice18/",
      year: "2024"
    },
    {
      id: "laundry",
      title: "LaundroSphere",
      category: "Systems Design",
      description: "Digital laundry management system that improved operational efficiency and financial literacy — increasing user engagement with the solution by 10%.",
      image: "https://images.unsplash.com/photo-1545173153-5205932968ce?auto=format&fit=crop&q=80&w=1200",
      link: "https://github.com/Rose-Alice18/LaundroSphere",
      year: "2024"
    },
    {
      id: "design-system",
      title: "Bio Architecture",
      category: "Visual Design",
      description: "Exploring the intersection of identity and digital layout through experimental interface design.",
      image: "https://res.cloudinary.com/dimixdrfu/image/upload/v1777663495/32f0e4ab-3f0d-4c99-a92a-ebdd7a8e32f8.png",
      link: "https://github.com/Rose-Alice18/",
      year: "2023"
    },
    {
      id: "recipe",
      title: "Recipe Sharing Platform",
      category: "Frontend Development",
      description: "A full-featured recipe platform built with HTML and CSS — Login, Sign Up, landing page, and a recipe feed with search and grid layout. Focused on solid UI structure and semantic HTML fundamentals.",
      image: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&q=80&w=1200",
      link: "https://github.com/Rose-Alice18/",
      year: "2023"
    },
    {
      id: "pharmavault",
      title: "PharmaVault",
      category: "Systems Design · UML",
      description: "Mobile pharmacy app system design — UML Use Case Diagrams covering customer, pharmacist, and admin actors. Mapped authentication flows, shopping cart, and prescription management.",
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=1200",
      link: "https://github.com/Rose-Alice18/",
      year: "2024"
    },
    {
      id: "ghana-gov",
      title: "Ghana.GOV Platform",
      category: "IS Project Management",
      description: "Led project management for a government digital platform redesign — planning, structuring, and coordinating cross-functional workstreams as part of an IS Project Management course.",
      image: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?auto=format&fit=crop&q=80&w=1200",
      link: "https://github.com/Rose-Alice18/",
      year: "2024"
    }
  ],
  stack: [
    { name: "React", icon: SiReact },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "TypeScript", icon: SiTypescript },
    { name: "Python", icon: SiPython },
    { name: "Flutter", icon: SiFlutter },
    { name: "Node.js", icon: SiNodedotjs },
    { name: "PostgreSQL", icon: SiPostgresql },
    { name: "MySQL", icon: SiMysql },
    { name: "Tailwind", icon: SiTailwindcss },
    { name: "Figma", icon: SiFigma },
    { name: "Docker", icon: SiDocker },
    { name: "Git", icon: SiGit }
  ],
  research: {
    title: "Agent Mrika: A Multi-Agent System for Social Commerce Automation",
    conference: "National Conference on Undergraduate Research (NCUR) 2026",
    supervisor: "Dennis Owusu",
    institution: "Ashesi University — Management Information Systems",
    score: "89.63%",
    testCases: 51,
    metrics: [
      { name: "UIRA", value: 90 },
      { name: "RDA", value: 85 },
      { name: "TSR", value: 92 },
      { name: "Action Efficiency", value: 88 },
      { name: "Step Accuracy", value: 89 },
      { name: "E2E Task Success", value: 87 }
    ]
  }
};

// --- VENTURES ---
interface Venture {
  id: string; name: string; tagline: string; description: string;
  accent: string; badge: string; url: string; image: string; year: string;
}

const VENTURES: Venture[] = [
  {
    id: "mrika",
    name: "Mrika Studios",
    tagline: "AI Agents for Social Commerce",
    description: "Multi-agent WhatsApp automation system. Co-authored capstone thesis presented at NCUR 2026. 89.63% composite accuracy across 6 evaluation metrics.",
    accent: "#7B2FBE",
    badge: "NCUR 2026 · Featured Research",
    url: "https://mrika.vercel.app/",
    image: "/images/mrika.jpg",
    year: "2025"
  },
  {
    id: "fredoctor",
    name: "FrɛDoctor",
    tagline: "AI Health Triage for Ghana",
    description: "AI-powered health assistant and triage platform targeting Ghanaian users. Combines voice, multilingual support, and doctor consultation routing.",
    accent: "#0A6E4A",
    badge: "HealthTech · LyluHealth",
    url: "https://fredoctor.vercel.app/",
    image: "/images/fredoctor.jpg",
    year: "2024"
  },
  {
    id: "perpway",
    name: "PERPway",
    tagline: "Campus Logistics Platform",
    description: "USSD-based campus super-app for deliveries, errands, ride-sharing, and local vendors — built for Ghanaian university campuses.",
    accent: "#1D6AFF",
    badge: "Logistics · EdTech",
    url: "https://perpway.app/",
    image: "/images/perpway.jpg",
    year: "2024"
  },
  {
    id: "letteredpetals",
    name: "Lettered Petals",
    tagline: "Where Words Bloom",
    description: "A creative venture at the intersection of language, art, and identity. Handcrafted stationery and literary gifts.",
    accent: "#C2185B",
    badge: "Creative · Lifestyle",
    url: "#",
    image: "/images/letteredpetals.jpg",
    year: "2023"
  }
];

const VentureCard = ({ venture, mobile = false }: { venture: Venture; mobile?: boolean; key?: React.Key }) => {
  const [imgError, setImgError] = useState(false);
  return (
    <div
      className={cn(
        "relative rounded-[2rem] overflow-hidden group flex-shrink-0",
        mobile ? "w-full aspect-[4/5]" : "w-[480px] h-[85vh] max-h-[800px]"
      )}
      style={{ background: imgError ? `linear-gradient(135deg, ${venture.accent}33, ${venture.accent}0a)` : undefined }}
    >
      {/* Accent left border */}
      <div className="absolute left-0 top-8 bottom-8 w-[2px] z-20 rounded-full" style={{ background: venture.accent }} />

      {/* Image */}
      {!imgError && (
        <img
          src={venture.image}
          alt={venture.name}
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover scale-100 group-hover:scale-[1.06] transition-transform duration-700"
        />
      )}
      {imgError && (
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${venture.accent}22, ${venture.accent}08)` }} />
      )}

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10" />

      {/* Top-right link */}
      {venture.url !== "#" && (
        <a
          href={venture.url}
          target="_blank"
          rel="noreferrer"
          className="absolute top-8 right-8 z-30 w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
          style={{ background: venture.accent }}
        >
          <ArrowUpRight size={16} className="text-white" />
        </a>
      )}

      {/* Bottom text */}
      <div className="absolute bottom-0 left-0 right-0 z-20 p-8 md:p-10">
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest mb-5 border"
          style={{ borderColor: `${venture.accent}60`, color: venture.accent, background: `${venture.accent}18` }}
        >
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: venture.accent }} />
          {venture.badge}
        </div>
        <h3 className="text-[2.5rem] md:text-[3rem] font-display font-black tracking-tighter leading-none mb-2 text-white">{venture.name}</h3>
        <p className="text-sm text-white/60 font-medium mb-3">{venture.tagline}</p>
        <p className="text-xs text-white/40 leading-relaxed max-w-sm">{venture.description}</p>
        <div className="flex items-center justify-between mt-5 pt-5 border-t border-white/10">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30">{venture.year}</span>
          <div className="w-6 h-[1px]" style={{ background: venture.accent }} />
        </div>
      </div>
    </div>
  );
};

// --- SOCIALS ---
const SOCIALS = [
  { label: "YouTube",   url: "https://www.youtube.com/@roselinetsatsu5075",     icon: "youtube"   },
  { label: "TikTok",    url: "https://www.tiktok.com/@roselinetsatsu",          icon: "tiktok"    },
  { label: "Instagram", url: "https://www.instagram.com/roselinetsatsu",        icon: "instagram" },
  { label: "Twitter/X", url: "https://twitter.com/roselinetsatsu",              icon: "twitter"   },
  { label: "Snapchat",  url: "https://snapchat.com/add/roselinetsatsu",         icon: "snapchat"  },
  { label: "LinkedIn",  url: "https://linkedin.com/in/roselinetsatsu",          icon: "linkedin"  },
  { label: "GitHub",    url: "https://github.com/Rose-Alice18",                 icon: "github"    },
  { label: "WhatsApp",  url: "https://wa.me/233591765158",                      icon: "whatsapp"  },
];

const SOCIAL_ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  youtube:   FaYoutube,
  tiktok:    FaTiktok,
  instagram: FaInstagram,
  twitter:   FaTwitter,
  snapchat:  FaSnapchatGhost,
  linkedin:  FaLinkedinIn,
  github:    FaGithub,
  whatsapp:  FaWhatsapp,
};

// --- TIMELINE ---
const TIMELINE = [
  { year: "2018", title: "St. Rose's Senior High School", description: "Studied General Science. Awarded Best Student in Creative Arts (2021). Discovered the intersection of logic and creativity that would define everything after.", tag: "Education", side: "left" },
  { year: "2022", title: "Ashesi University — MIS", description: "Accepted as a Mastercard Foundation Scholar to study Management Information Systems. One of fewer than 100 scholars selected across Africa that cycle.", tag: "Scholarship", side: "right" },
  { year: "2023", title: "Welfare Committee, Ashesi Student Council", description: "Organized mental health and inclusivity events for the campus community. Learned that the best systems are built with people's wellbeing at the center.", tag: "Leadership", side: "left" },
  { year: "2023", title: "Lettered Petals", description: "Founded a creative venture merging words and aesthetics. Handcrafted stationery and literary gifts — where art meets entrepreneurship.", tag: "Founder", side: "right" },
  { year: "2024", title: "Academic Committee, Ashesi Student Council", description: "Helped resolve academic challenges during Ashesi's trimester transition. Bridged the gap between administration and student needs.", tag: "Leadership", side: "left" },
  { year: "2024", title: "LyluHealth · FrɛDoctor", description: "Founded an AI-powered health triage platform for Ghanaian users. Combines speech recognition, multilingual AI, and doctor routing — built for those the healthcare system often overlooks.", tag: "Founder · HealthTech", side: "right" },
  { year: "2024", title: "PERPway", description: "Built a USSD-based campus logistics super-app: deliveries, errands, ride-sharing, local vendors. Designed for students who can't always rely on internet connectivity.", tag: "Founder · Logistics", side: "left" },
  { year: "2025", title: "Software Engineer Intern — Nokwary Technologies", description: "Applied technical skills to real-world engineering problems. First professional software engineering role.", tag: "Experience", side: "right" },
  { year: "2025", title: "Entrepreneurship Committee, Ashesi Student Council", description: "Designed monitoring and reporting systems for student business loans. Built accountability mechanisms to track the impact of student ventures — where technology met leadership.", tag: "Leadership", side: "left" },
  { year: "2025", title: "Agent Mrika — Capstone Research", description: "Co-authored a multi-agent system for WhatsApp-based social commerce automation. Integrated a Computer-Use Agent and a Conversational Agent, achieving 89.63% composite score across 6 evaluation metrics.", tag: "Research", side: "right" },
  { year: "2026", title: "NCUR — National Conference on Undergraduate Research", description: "Agent Mrika selected for presentation at NCUR 2026 — one of the most competitive undergraduate research venues in North America.", tag: "Recognition", side: "right" },
  { year: "2026", title: "BSc. Management Information Systems", description: "Graduating from Ashesi University as a Mastercard Foundation Scholar. What started as a dream is becoming a launchpad.", tag: "Graduating", side: "left" },
];

// --- COMPONENTS ---

const CursorTrail = () => {
  const [points, setPoints] = useState<{ x: number; y: number; angle: number; id: number }[]>([]);
  const nextId = useRef(0);
  const lastPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - lastPos.current.x;
      const dy = e.clientY - lastPos.current.y;
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);
      
      const id = nextId.current++;
      setPoints((prev) => [...prev.slice(-15), { x: e.clientX, y: e.clientY, angle, id }]);
      lastPos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden hidden md:block">
      {points.map((point, i) => (
        <motion.div
          key={point.id}
          initial={{ opacity: 0.8, scale: 0.8 }}
          animate={{ opacity: 0, scale: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute"
          style={{ left: point.x, top: point.y }}
        >
          <div 
            className="relative -translate-x-1/2 -translate-y-1/2"
            style={{ transform: `rotate(${point.angle}deg)` }}
          >
             <Navigation 
              size={16} 
              className="text-white fill-white" 
              style={{ opacity: (i + 1) / points.length }}
            />
          </div>
        </motion.div>
      ))}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none">
        <motion.div
          animate={{ x: lastPos.current.x, y: lastPos.current.y }}
          transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
          className="absolute w-6 h-6 border border-white/50 rounded-full -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
        >
          <div className="w-1 h-1 bg-white rounded-full" />
        </motion.div>
      </div>
    </div>
  );
};

const MusicPlayer = () => {
  const [playing, setPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Using a more reliable direct MP3 link
    const audio = new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3");
    audio.loop = true;
    audio.volume = 0.2;
    audioRef.current = audio;

    const handleCanPlay = () => setIsReady(true);
    audio.addEventListener("canplaythrough", handleCanPlay);

    return () => {
      audio.removeEventListener("canplaythrough", handleCanPlay);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const toggle = () => {
    if (!audioRef.current || !isReady) return;

    if (playing) {
      audioRef.current.pause();
    } else {
      // Browsers allow playback after the first user interaction (this click)
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Silent catch for browser-specific policy blocks
          setPlaying(false);
        });
      }
    }
    setPlaying(!playing);
  };

  return (
    <button 
      onClick={toggle}
      disabled={!isReady}
      className={cn(
        "fixed bottom-8 left-8 z-50 p-4 rounded-full border transition-all duration-500 backdrop-blur-sm",
        !isReady && "opacity-0 scale-90",
        playing ? "bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.3)]" : "border-white/20 text-white/50 hover:border-white/50"
      )}
    >
      {playing ? (
        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
          <Volume2 size={20} />
        </motion.div>
      ) : (
        <VolumeX size={20} />
      )}
      <span className="sr-only">Toggle Atmosphere</span>
    </button>
  );
};

// Exact technique from reference zip — radial mask torch reveal
const DualHeroImage = ({
  back, front, alt, className = "",
}: {
  back: string; front: string; alt: string; className?: string;
}) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const mask = `radial-gradient(circle 180px at ${position.x}px ${position.y}px, black 30%, transparent 100%)`;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn("relative group", className)}
    >
      {/* Inner portrait container — matches zip exactly */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative aspect-[4/5] rounded-[3rem] md:rounded-[5rem] overflow-hidden shadow-2xl border border-white/5 cursor-none"
      >
        {/* Base — greyscale, matches zip brightness */}
        <img
          src={back}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 contrast-125"
        />

        {/* Torch reveal — full-colour image masked by radial gradient at cursor */}
        <motion.div
          className="absolute inset-0 pointer-events-none z-20"
          animate={{
            opacity: isHovered ? 1 : 0,
            WebkitMaskImage: `radial-gradient(circle 180px at ${position.x}px ${position.y}px, black 30%, transparent 100%)`,
          }}
          style={{
            maskImage: `radial-gradient(circle 180px at ${position.x}px ${position.y}px, black 30%, transparent 100%)`,
          }}
          transition={{ opacity: { duration: 0.3 } }}
        >
          <img
            src={front}
            alt={alt}
            className="w-full h-full object-cover brightness-110 contrast-110"
          />
        </motion.div>

        {/* Bottom gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-30" />

        {/* Bottom label */}
        <div className="absolute bottom-12 left-12 z-40">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40 mb-2">MIS · Ashesi University</p>
          <p className="text-xl font-display font-medium">Accra, Ghana 🇬🇭</p>
        </div>

        {/* Cursor ring — exact from zip: w-16, border-white/30, backdrop-blur, offset -30 */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1, x: position.x - 30, y: position.y - 30 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute w-16 h-16 border border-white/30 rounded-full z-50 pointer-events-none flex items-center justify-center backdrop-blur-[1px]"
            >
              <Plus size={16} className="text-white/50" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

// Story/About page image — zip uses simpler grayscale→colour reveal on hover
const StoryImage = ({ src, alt, className = "" }: { src: string; alt: string; className?: string }) => (
  <div className={cn("relative rounded-[4rem] overflow-hidden border border-white/5 group", className)}>
    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700 z-10" />
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover grayscale brightness-110 contrast-125 group-hover:grayscale-0 transition-all duration-[2s]"
    />
  </div>
);

const HeroImage = ({ src, alt, className = "" }: { src: string; alt: string; className?: string }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glowOpacity = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), { stiffness: 350, damping: 35 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), { stiffness: 350, damping: 35 });
  const glowXPct = useTransform(mouseX, [-0.5, 0.5], [15, 85]);
  const glowYPct = useTransform(mouseY, [-0.5, 0.5], [15, 85]);
  const glowBg = useMotionTemplate`radial-gradient(circle at ${glowXPct}% ${glowYPct}%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 40%, transparent 65%)`;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(wrapRef.current!.querySelector("img"), {
        yPercent: -12,
        ease: "none",
        scrollTrigger: { trigger: wrapRef.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <motion.div
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mouseX.set((e.clientX - r.left) / r.width - 0.5);
        mouseY.set((e.clientY - r.top) / r.height - 0.5);
        glowOpacity.set(1);
      }}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
        glowOpacity.set(0);
      }}
      className={cn("relative", className)}
    >
      <div ref={wrapRef} className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden w-full h-full group">
        <img src={src} alt={alt} className="w-full h-[120%] object-cover object-top absolute inset-0" style={{ willChange: "transform" }} />
        {/* dark overlay */}
        <div className="absolute inset-0 bg-black/35 group-hover:bg-black/5 transition-all duration-700 z-10" />
        {/* grain */}
        <div className="absolute inset-0 z-20 opacity-[0.18] mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`, backgroundSize: "128px 128px" }} />
        {/* specular light that follows mouse */}
        <motion.div
          style={{ background: glowBg, opacity: glowOpacity }}
          className="absolute inset-0 z-[25] pointer-events-none mix-blend-screen"
        />
        {/* edge vignette */}
        <div className="absolute inset-0 z-[26] pointer-events-none rounded-[2rem] md:rounded-[3rem]"
          style={{ boxShadow: "inset 0 0 60px rgba(0,0,0,0.5)" }} />
        <div className="absolute bottom-6 left-6 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-white/70">Accra, Ghana 🇬🇭</p>
        </div>
      </div>
    </motion.div>
  );
};

const SocialRail = () => (
  <div className="fixed left-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-center gap-5">
    <div className="w-[1px] h-14 bg-white/20" />
    {SOCIALS.map((s) => {
      const Icon = SOCIAL_ICONS[s.icon];
      return (
        <a key={s.label} href={s.url} target="_blank" rel="noreferrer" title={s.label}
          className="text-white opacity-30 hover:opacity-100 hover:scale-110 transition-all duration-300">
          <Icon size={15} />
        </a>
      );
    })}
    <div className="w-[1px] h-14 bg-white/20" />
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { label: "Index", path: "/" },
    { label: "Work", path: "/work" },
    { label: "Story", path: "/about" },
    { label: "Connect", path: "/contact" }
  ];

  return (
    <>
      <nav className="fixed top-0 w-full z-[100] px-6 py-8 md:px-12 flex justify-between items-center pointer-events-none">
        <Link to="/" className="pointer-events-auto font-display font-black text-2xl tracking-tighter mix-blend-difference">
          ROS<br /><span className="opacity-20">TSATSU</span>
        </Link>
        
        <div className="hidden md:flex gap-12 pointer-events-auto items-center">
          {navItems.map((item) => (
            <Link 
              key={item.path} 
              to={item.path}
              className={cn(
                "relative text-xs font-bold uppercase tracking-[0.2em] transition-opacity hover:opacity-100",
                location.pathname === item.path ? "opacity-100 text-white" : "opacity-30 text-white"
              )}
            >
              {item.label}
              {location.pathname === item.path && (
                <motion.div 
                  layoutId="nav-underline"
                  className="absolute -bottom-2 left-0 w-full h-[1px] bg-white"
                />
              )}
            </Link>
          ))}
        </div>

        <button 
          onClick={() => setIsOpen(true)}
          className="md:hidden pointer-events-auto p-2 text-white"
        >
          <Menu size={24} />
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 90% 10%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 90% 10%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 90% 10%)" }}
            transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-[110] bg-white text-black p-12 flex flex-col justify-center gap-8"
          >
            <button onClick={() => setIsOpen(false)} className="absolute top-8 right-6 p-2 text-black">
              <X size={32} />
            </button>
            {navItems.map((item, i) => (
              <motion.div key={item.path} initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 + 0.4 }}>
                <Link to={item.path} onClick={() => setIsOpen(false)} className="text-7xl font-display font-black tracking-tighter leading-none hover:italic transition-all">
                  {item.label}
                </Link>
              </motion.div>
            ))}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
              className="flex gap-6 mt-auto pt-10 border-t border-black/10">
              {SOCIALS.map((s) => {
                const Icon = SOCIAL_ICONS[s.icon];
                return (
                  <a key={s.label} href={s.url} target="_blank" rel="noreferrer" title={s.label}
                    className="text-black/40 hover:text-black transition-colors">
                    <Icon size={18} />
                  </a>
                );
              })}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const PageTransition = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen"
    >
      {children}
    </motion.div>
  );
};

// --- SOCIALS SECTION ---

const SOCIAL_CARDS = [
  {
    label: "YouTube",
    handle: "@roselinetsatsu",
    url: "https://www.youtube.com/@roselinetsatsu5075",
    icon: "youtube",
    gradient: "linear-gradient(160deg, #ff0000 0%, #8b0000 100%)",
    overlayOpacity: 1,
  },
  {
    label: "Instagram",
    handle: "@roselinetsatsu",
    url: "https://www.instagram.com/roselinetsatsu",
    icon: "instagram",
    gradient: "linear-gradient(160deg, #833ab4 0%, #fd1d1d 50%, #fcb045 100%)",
    overlayOpacity: 0.52,
    images: [
      "https://res.cloudinary.com/dimixdrfu/image/upload/v1777852821/WhatsApp_Image_2026-05-03_at_11.53.47_PM_pxzdhy.jpg",
      "https://res.cloudinary.com/dimixdrfu/image/upload/v1777852820/WhatsApp_Image_2026-05-03_at_11.51.28_PM_2_dp2djp.jpg",
    ],
  },
  {
    label: "TikTok",
    handle: "@roselinetsatsu",
    url: "https://www.tiktok.com/@roselinetsatsu",
    icon: "tiktok",
    gradient: "linear-gradient(160deg, #010101 0%, #69C9D0 50%, #EE1D52 100%)",
    overlayOpacity: 1,
  },
  {
    label: "LinkedIn",
    handle: "roselinetsatsu",
    url: "https://linkedin.com/in/roselinetsatsu",
    icon: "linkedin",
    gradient: "linear-gradient(160deg, #0077b5 0%, #00a0dc 100%)",
    overlayOpacity: 1,
  },
  {
    label: "GitHub",
    handle: "Rose-Alice18",
    url: "https://github.com/Rose-Alice18",
    icon: "github",
    gradient: "linear-gradient(160deg, #24292e 0%, #586069 100%)",
    overlayOpacity: 1,
  },
  {
    label: "Snapchat",
    handle: "@roselinetsatsu",
    url: "https://snapchat.com/add/roselinetsatsu",
    icon: "snapchat",
    gradient: "linear-gradient(160deg, #FFFC00 0%, #f5c300 100%)",
    overlayOpacity: 0.45,
    images: [
      "https://res.cloudinary.com/dimixdrfu/image/upload/v1777852820/WhatsApp_Image_2026-05-03_at_11.51.27_PM_e7cgzz.jpg",
      "https://res.cloudinary.com/dimixdrfu/image/upload/v1777852820/WhatsApp_Image_2026-05-03_at_11.51.27_PM_1_ffkmbi.jpg",
    ],
  },
  {
    label: "WhatsApp",
    handle: "+233 591 765 158",
    url: "https://wa.me/233591765158",
    icon: "whatsapp",
    gradient: "linear-gradient(160deg, #075E54 0%, #25D366 100%)",
    overlayOpacity: 0.55,
    images: [
      "https://res.cloudinary.com/dimixdrfu/image/upload/v1777852820/WhatsApp_Image_2026-05-03_at_11.51.28_PM_1_b6av1t.jpg",
      "https://res.cloudinary.com/dimixdrfu/image/upload/v1777852820/WhatsApp_Image_2026-05-03_at_11.53.47_PM_1_yrsjvx.jpg",
    ],
  },
];

const CARD_ROTATIONS = [-27, -18, -9, 0, 9, 18, 27];
const CARD_X_OFFSETS = [-270, -180, -90, 0, 90, 180, 270];
const CARD_Z = [1, 2, 3, 5, 3, 2, 1];

const SocialsSection = () => (
  <section className="py-20 md:py-32 overflow-hidden">
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12">

      {/* Heading */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-16 md:mb-24">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30 mb-3">Social · Follow Along</p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-black tracking-tighter leading-none">
            What's Up
            <br />
            <span className="text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.4)]">On Socials</span>
          </h2>
        </div>
        <p className="text-sm text-white/30 max-w-xs leading-relaxed">
          Building in public, sharing research, and living life across the internet.
        </p>
      </div>

      {/* Desktop fan */}
      <div className="hidden md:flex items-end justify-center" style={{ height: "500px", position: "relative" }}>
        {SOCIAL_CARDS.map((card, i) => {
          const Icon = SOCIAL_ICONS[card.icon];
          const hasPhoto = card.images && card.images.length > 0;
          return (
            <motion.a
              key={card.label}
              href={card.url}
              target="_blank"
              rel="noreferrer"
              initial={false}
              style={{
                position: "absolute",
                bottom: 0,
                left: "50%",
                background: hasPhoto ? "#0a0a0a" : card.gradient,
                x: CARD_X_OFFSETS[i] - 110,
                rotate: CARD_ROTATIONS[i],
                originX: "50%",
                originY: "100%",
                zIndex: CARD_Z[i],
              }}
              whileHover={{
                rotate: 0,
                y: -70,
                zIndex: 20,
                scale: 1.05,
                transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
              }}
              className="w-[220px] h-[360px] rounded-[1.75rem] overflow-hidden flex flex-col justify-between p-6 cursor-pointer select-none group"
            >
              {/* Photo layers (image cards only) */}
              {hasPhoto && (
                <>
                  <img
                    src={card.images![0]}
                    alt={card.label}
                    className="absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-700 group-hover:opacity-0"
                  />
                  {card.images![1] && (
                    <img
                      src={card.images![1]}
                      alt={card.label}
                      className="absolute inset-0 w-full h-full object-cover object-top opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                    />
                  )}
                  {/* Platform colour wash over the photo */}
                  <div
                    className="absolute inset-0"
                    style={{ background: card.gradient, opacity: card.overlayOpacity, mixBlendMode: "multiply" }}
                  />
                </>
              )}

              {/* Bottom readability gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              {/* Grain */}
              <div
                className="absolute inset-0 opacity-25 mix-blend-overlay pointer-events-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                  backgroundSize: "128px 128px",
                }}
              />

              {/* Icon — top */}
              <div className="relative z-10">
                <Icon size={26} className="text-white drop-shadow-md" />
              </div>

              {/* Text — bottom */}
              <div className="relative z-10">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/60 mb-1">{card.handle}</p>
                <p className="text-xl font-display font-black tracking-tight text-white">{card.label}</p>
              </div>
            </motion.a>
          );
        })}
      </div>

      {/* Mobile: horizontal scroll strip */}
      <div className="md:hidden flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none -mx-4 px-4">
        {SOCIAL_CARDS.map((card) => {
          const Icon = SOCIAL_ICONS[card.icon];
          const hasPhoto = card.images && card.images.length > 0;
          return (
            <a
              key={card.label}
              href={card.url}
              target="_blank"
              rel="noreferrer"
              className="flex-shrink-0 snap-center w-[160px] h-[240px] rounded-[1.5rem] overflow-hidden flex flex-col justify-between p-5 relative"
              style={{ background: hasPhoto ? "#0a0a0a" : card.gradient }}
            >
              {hasPhoto && (
                <>
                  <img
                    src={card.images![0]}
                    alt={card.label}
                    className="absolute inset-0 w-full h-full object-cover object-top"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: card.gradient, opacity: card.overlayOpacity, mixBlendMode: "multiply" }}
                  />
                </>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div
                className="absolute inset-0 opacity-25 mix-blend-overlay pointer-events-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                  backgroundSize: "128px 128px",
                }}
              />
              <div className="relative z-10"><Icon size={22} className="text-white drop-shadow-md" /></div>
              <div className="relative z-10">
                <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/60 mb-0.5">{card.handle}</p>
                <p className="text-lg font-display font-black text-white">{card.label}</p>
              </div>
            </a>
          );
        })}
      </div>

      {/* Follow pills */}
      <div className="flex flex-wrap justify-center gap-3 mt-12 md:mt-16">
        {SOCIALS.map((s) => {
          const Icon = SOCIAL_ICONS[s.icon];
          return (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 hover:border-white/40 hover:bg-white/5 transition-all duration-300 group"
            >
              <Icon size={13} className="text-white/40 group-hover:text-white transition-colors" />
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/40 group-hover:text-white transition-colors">{s.label}</span>
            </a>
          );
        })}
      </div>

    </div>
  </section>
);

// --- PAGES ---

const Home = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const rosRef = useRef<HTMLDivElement>(null);
  const tsatsuRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const venturesContainerRef = useRef<HTMLDivElement>(null);
  const venturesTrackRef = useRef<HTMLDivElement>(null);

  const [ventureCount, setVentureCount] = useState(0);
  const [projectCount, setProjectCount] = useState(0);
  const [councilCount, setCouncilCount] = useState(0);

  // Hero entrance — staggered words + rule + label
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        [rosRef.current, tsatsuRef.current],
        { y: 120, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.15 }
      )
        .fromTo(ruleRef.current, { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: 0.8, ease: "power2.inOut" }, "-=0.2")
        .fromTo(labelRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.2");
    }, heroRef);
    return () => ctx.revert();
  }, []);

  // Quote clip-path reveal
  useEffect(() => {
    if (!quoteRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        quoteRef.current,
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 1.5, ease: "power3.out", scrollTrigger: { trigger: quoteRef.current, start: "top 78%" } }
      );
    });
    return () => ctx.revert();
  }, []);

  // Stat counters on scroll into view
  useEffect(() => {
    if (!statsRef.current) return;
    const ctx = gsap.context(() => {
      const ventObj = { val: 0 };
      const projObj = { val: 0 };
      const councilObj = { val: 0 };
      ScrollTrigger.create({
        trigger: statsRef.current,
        start: "top 82%",
        once: true,
        onEnter: () => {
          gsap.to(ventObj, { val: 4, duration: 2, ease: "power2.out", onUpdate: () => setVentureCount(Math.round(ventObj.val)) });
          gsap.to(projObj, { val: 7, duration: 2.2, ease: "power2.out", onUpdate: () => setProjectCount(Math.round(projObj.val)) });
          gsap.to(councilObj, { val: 3, duration: 1.8, ease: "power2.out", onUpdate: () => setCouncilCount(Math.round(councilObj.val)) });
        },
      });
    });
    return () => ctx.revert();
  }, []);

  // Horizontal scroll pin for ventures (desktop only)
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const container = venturesContainerRef.current;
      const track = venturesTrackRef.current;
      if (!container || !track) return;
      gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: container,
          pin: true,
          scrub: 1,
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <PageTransition>

      {/* ── SECTION 1: HERO ── */}
      <div ref={heroRef} className="relative max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 pt-32 md:pt-48 lg:pt-56 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-24">

          {/* Text side */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="flex items-center gap-4 mb-6 opacity-40">
              <span className="w-8 md:w-12 h-[1px] bg-white" />
              <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.4em]">Available for Collaboration</span>
            </div>

            <div className="overflow-hidden mb-1">
              <div ref={rosRef} style={{ opacity: 0 }} className="text-[2.8rem] sm:text-6xl md:text-7xl lg:text-8xl xl:text-[8rem] font-display font-black tracking-tight leading-[0.85]">
                ROSELINE
              </div>
            </div>
            <div className="overflow-hidden mb-8 md:mb-10">
              <div ref={tsatsuRef} style={{ opacity: 0 }} className="text-[2.8rem] sm:text-6xl md:text-7xl lg:text-8xl xl:text-[8rem] font-display font-black tracking-tight leading-[0.85] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.2)]">
                TSATSU
              </div>
            </div>

            <div ref={ruleRef} className="w-full h-[1px] bg-white/20 mb-5 origin-left" />
            <div ref={labelRef} style={{ opacity: 0 }}>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">
                Mastercard Foundation Scholar · Ashesi University · 2026
              </span>
            </div>

            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-light text-white/50 max-w-2xl leading-tight text-balance mt-10 md:mt-14 mb-10 md:mb-14">
              Architecting the future of <span className="text-white italic">inclusive digital systems</span> and AI-powered accessibility solutions.
            </p>

            <div className="flex flex-wrap gap-8 md:gap-12 items-center">
              <Link to="/work" className="group flex items-center gap-4 md:gap-6">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                  <ArrowRight size={20} />
                </div>
                <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.3em]">Explore Works</span>
              </Link>
              <div className="flex gap-6 md:gap-8">
                <a href={DATA.contact.linkedin} target="_blank" rel="noreferrer" className="text-white/40 hover:text-white transition-colors"><Linkedin size={18} /></a>
                <a href={DATA.contact.github} target="_blank" rel="noreferrer" className="text-white/40 hover:text-white transition-colors"><Github size={18} /></a>
                <a href={`mailto:${DATA.contact.email}`} className="text-white/40 hover:text-white transition-colors"><Mail size={18} /></a>
              </div>
            </div>
          </div>

          {/* Photo side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            className="lg:col-span-5 order-1 lg:order-2 self-start pt-0 lg:pt-8"
          >
            <DualHeroImage
              back={DATA.profileImage}
              front={DATA.altImage}
              alt="Roseline Tsatsu"
              className="mx-auto max-w-sm lg:max-w-none"
            />
          </motion.div>

        </div>
      </div>

      {/* ── SECTION 2: IDENTITY STATEMENT ── */}
      <section className="py-24 md:py-40 border-t border-white/5">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start mb-20 md:mb-32">
            <div className="lg:col-span-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-30 mb-10">In my own words</p>
              <div
                ref={quoteRef}
                style={{ clipPath: "inset(0 100% 0 0)" }}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-black tracking-tight leading-[1.15] italic"
              >
                "I build systems that work for people — especially the ones the system forgot."
              </div>
            </div>
            <div className="lg:col-span-4 lg:pt-20">
              <p className="text-base md:text-lg text-white/50 leading-relaxed mb-6">
                Final-year MIS student at Ashesi University, Ghana. Building AI systems and ventures that serve the African market.
              </p>
              <div className="w-8 h-[1px] bg-white/20 mb-6" />
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30">Accra, Ghana · 2026</p>
            </div>
          </div>

          {/* Stat counters */}
          <div ref={statsRef} className="grid grid-cols-1 sm:grid-cols-3 gap-10 md:gap-16 pt-12 md:pt-16 border-t border-white/5">
            <div>
              <div className="text-6xl md:text-8xl font-display font-black tracking-tighter leading-none mb-3">{ventureCount}</div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">Ventures Founded</p>
            </div>
            <div>
              <div className="text-6xl md:text-8xl font-display font-black tracking-tighter leading-none mb-3">{projectCount}</div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">Projects Shipped</p>
            </div>
            <div>
              <div className="text-6xl md:text-8xl font-display font-black tracking-tighter leading-none mb-3">{councilCount}</div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">Student Council Roles</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: VENTURES SHOWCASE ── */}
      <section className="border-t border-white/5 pt-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 pb-8 flex items-end justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-30 mb-3">What I'm Building</p>
            <h2 className="text-4xl md:text-6xl font-display font-black tracking-tight">Ventures</h2>
          </div>
          <Link to="/work" className="group flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-2">
            <span className="text-xs font-bold uppercase tracking-[0.3em]">All Work</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Desktop: GSAP horizontal scroll pin */}
        <div ref={venturesContainerRef} className="hidden lg:block overflow-hidden">
          <div ref={venturesTrackRef} className="flex gap-6 px-12 pb-8" style={{ width: "max-content" }}>
            {VENTURES.map((v) => <VentureCard key={v.id} venture={v} />)}
            {/* CTA card */}
            <div className="flex-shrink-0 w-[320px] h-[85vh] max-h-[800px] rounded-[2rem] border border-white/5 flex flex-col items-center justify-center gap-8 bg-white/[0.02]">
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30 text-center px-8">More in the pipeline</p>
              <Link to="/work" className="group w-16 h-16 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <ArrowRight size={22} />
              </Link>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/30">View All Work</p>
            </div>
          </div>
        </div>

        {/* Mobile: vertical stack */}
        <div className="lg:hidden flex flex-col gap-6 px-4 sm:px-6 pb-16">
          {VENTURES.map((v) => <VentureCard key={v.id} venture={v} mobile />)}
          <Link to="/work" className="group flex items-center justify-center gap-4 py-8 border border-white/10 rounded-[2rem] hover:border-white/30 transition-colors">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/50 group-hover:text-white transition-colors">View All Work</span>
            <ArrowRight size={16} className="text-white/50 group-hover:text-white transition-colors" />
          </Link>
        </div>
      </section>

      {/* ── CTA: SEE ALL WORK ── */}
      <div className="border-t border-white/5 py-14 md:py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12">
          <Link to="/work" className="group flex items-center justify-between gap-6">
            <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-[9rem] font-display font-black tracking-tighter leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.25)] group-hover:[-webkit-text-stroke:1px_rgba(255,255,255,0.9)] transition-all duration-500">
              SEE ALL WORK
            </h2>
            <div className="w-14 h-14 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500 flex-shrink-0">
              <ArrowRight size={24} />
            </div>
          </Link>
        </div>
      </div>

      {/* ── SOCIALS SECTION ── */}
      <SocialsSection />

      {/* ── SECTION 5: TECH STACK TICKER ── */}
      <section className="overflow-hidden py-12 md:py-20 border-y border-white/5">
        <p className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-20 text-center mb-10 md:mb-14">Core Stack · {DATA.stack.length} Technologies</p>
        <div className="flex gap-12 md:gap-24 items-center">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex gap-12 md:gap-24 whitespace-nowrap"
          >
            {[...DATA.stack, ...DATA.stack].map((item, i) => (
              <div key={i} className="flex items-center gap-3 md:gap-6 group">
                <div className="text-white/20 group-hover:text-white group-hover:scale-110 transition-all duration-500">
                  <item.icon size={26} />
                </div>
                <span className="text-base md:text-xl font-display font-black tracking-tighter opacity-10 group-hover:opacity-100 transition-opacity uppercase">{item.name}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 6: CONTACT TEASER ── */}
      <section className="py-24 md:py-40 border-b border-white/5">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-[11vw] sm:text-[9vw] md:text-[7rem] lg:text-[9rem] font-display font-black tracking-tighter leading-none mb-6 md:mb-10 text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.25)]"
          >
            LET'S BUILD<br />SOMETHING
          </motion.h2>
          <p className="text-base md:text-xl text-white/40 max-w-xl mx-auto mb-10 md:mb-14 leading-relaxed">
            Open to collaborations, research partnerships, and conversations about Africa's digital future.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-4 px-8 md:px-12 py-4 md:py-5 border border-white/25 rounded-full text-[11px] md:text-xs font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-black hover:border-white transition-all duration-500"
          >
            Get In Touch
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>

    </PageTransition>
  );
};

const Work = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % DATA.projects.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <PageTransition>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 min-h-screen flex flex-col justify-center py-28 md:py-0 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center">
          <div className="lg:col-span-7 aspect-[4/3] sm:aspect-[16/10] rounded-[2rem] md:rounded-[3rem] overflow-hidden relative shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.img 
                key={activeIndex}
                src={DATA.projects[activeIndex].image}
                initial={{ opacity: 0, scale: 1.2 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="w-full h-full object-cover brightness-50"
              />
            </AnimatePresence>
            <div className="absolute inset-0 p-12 md:p-20 flex flex-col justify-end bg-gradient-to-t from-black via-transparent to-transparent">
               <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-6"
               >
                 <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-md">
                    <Play size={24} className="text-white ml-1 fill-white" />
                 </div>
                 <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-40 mb-2">Selected Work</p>
                    <p className="text-sm font-bold uppercase tracking-widest">{DATA.projects[activeIndex].year} • {DATA.projects[activeIndex].category}</p>
                 </div>
               </motion.div>
            </div>
            {/* Progress Bars */}
            <div className="absolute top-12 left-12 right-12 flex gap-4">
              {DATA.projects.map((_, i) => (
                <div key={i} className="h-[2px] flex-1 bg-white/10 rounded-full overflow-hidden">
                   {activeIndex === i && (
                     <motion.div 
                      key={activeIndex}
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 5, ease: "linear" }}
                      className="h-full bg-white"
                    />
                   )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 pl-0 lg:pl-16 space-y-6 md:space-y-12 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
                <h3
                  className="font-display font-black tracking-tighter leading-[1.1] italic"
                  style={{ fontSize: "clamp(1.75rem, 2.6vw, 3rem)", overflowWrap: "break-word", wordBreak: "break-word" }}
                >
                  {DATA.projects[activeIndex].title}
                </h3>
                <p className="text-lg md:text-xl text-white/40 leading-relaxed font-light font-display">
                  {DATA.projects[activeIndex].description}
                </p>
                <a 
                  href={DATA.projects[activeIndex].link}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-6 pt-12"
                >
                  <span className="text-xs font-bold uppercase tracking-[0.3em] group-hover:tracking-[0.5em] transition-all">View Process</span>
                  <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                    <ArrowUpRight size={24} />
                  </div>
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Ventures grid */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 py-20 md:py-32 border-t border-white/5">
        <p className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-30 mb-4">Ventures</p>
        <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight mb-12 md:mb-16">What I'm Building</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {VENTURES.map((v, i) => {
            const [err, setErr] = useState(false);
            return (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative rounded-[2rem] overflow-hidden group aspect-[4/3]"
                style={{ background: err ? `linear-gradient(135deg, ${v.accent}33, ${v.accent}0a)` : undefined }}
              >
                <div className="absolute left-0 top-6 bottom-6 w-[2px] z-20 rounded-full" style={{ background: v.accent }} />
                {!err && (
                  <img src={v.image} alt={v.name} onError={() => setErr(true)}
                    className="absolute inset-0 w-full h-full object-cover scale-100 group-hover:scale-[1.06] transition-transform duration-700"
                  />
                )}
                {err && <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${v.accent}22, ${v.accent}08)` }} />}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
                {v.url !== "#" && (
                  <a href={v.url} target="_blank" rel="noreferrer"
                    className="absolute top-6 right-6 z-30 w-9 h-9 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                    style={{ background: v.accent }}
                  >
                    <ArrowUpRight size={14} className="text-white" />
                  </a>
                )}
                <div className="absolute bottom-0 left-0 right-0 z-20 p-6 md:p-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest mb-4 border"
                    style={{ borderColor: `${v.accent}60`, color: v.accent, background: `${v.accent}18` }}>
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: v.accent }} />
                    {v.badge}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-display font-black tracking-tight leading-none mb-1 text-white">{v.name}</h3>
                  <p className="text-sm text-white/50">{v.tagline}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </PageTransition>
  );
};

const TimelinePage = () => (
  <PageTransition>
    <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-12 pt-36 md:pt-48 pb-32">

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} className="mb-20 md:mb-28">
        <p className="text-[10px] font-bold uppercase tracking-[0.5em] opacity-30 mb-4">The Story</p>
        <h1 className="text-6xl sm:text-8xl md:text-9xl font-display font-black tracking-tighter leading-[0.85]">
          Four years.<br /><span className="opacity-10">A lifetime.</span>
        </h1>
      </motion.div>

      {/* Intro */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-24 md:mb-36 items-center">
        {/* Two staggered images — zip "Visions in Frame" pattern */}
        <div className="grid grid-cols-2 gap-4 items-start">
          <DualHeroImage
            back={DATA.altImage}
            front={DATA.photo3}
            alt="Roseline Dzidzeme"
            className=""
          />
          <StoryImage
            src={DATA.profileImage}
            alt="Roseline Tsatsu"
            className="aspect-[4/5] mt-16 md:mt-24"
          />
        </div>
        <div>
          <p className="text-xl md:text-2xl font-light leading-relaxed text-white/60 italic mb-8">
            "From science student in Akosombo to AI researcher and founder —
            <span className="text-white not-italic font-medium"> here's how it happened.</span>"
          </p>
          <div className="space-y-2 text-sm text-white/30 font-mono">
            <p>Accra, Ghana 🇬🇭</p>
            <p>Ashesi University · Class of 2026</p>
            <p>Mastercard Foundation Scholar</p>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative">
        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/8 hidden md:block" />
        <div className="space-y-14 md:space-y-20">
          {TIMELINE.map((entry, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: 0.05 }}
              className={cn("relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16", entry.side === "right" && "md:[&>*:first-child]:order-2")}
            >
              <div className={cn(entry.side === "right" && "md:text-right")}>
                <div className={cn("flex items-center gap-3 mb-3", entry.side === "right" && "md:justify-end")}>
                  <span className="text-[9px] font-bold uppercase tracking-[0.5em] opacity-40 font-mono">{entry.year}</span>
                  <span className="px-3 py-1 rounded-full border border-white/10 text-[9px] font-bold uppercase tracking-widest opacity-50">{entry.tag}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-display font-bold tracking-tight mb-2 leading-tight">{entry.title}</h3>
                <p className="text-sm md:text-base text-white/40 leading-relaxed font-light">{entry.description}</p>
              </div>
              <div className="hidden md:block" />
              <div className="absolute left-1/2 top-3 -translate-x-1/2 w-2 h-2 rounded-full bg-white/25 hidden md:block" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Skills grid */}
      <div className="mt-32 md:mt-48 pt-16 border-t border-white/5">
        <p className="text-[10px] font-bold uppercase tracking-[0.5em] opacity-20 mb-14">What I Work With</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { category: "Languages",  items: ["Python", "TypeScript", "JavaScript", "SQL", "Dart"] },
            { category: "Frameworks", items: ["React", "Next.js", "Flutter", "Node.js", "FastAPI"] },
            { category: "Data & AI",  items: ["PostgreSQL", "MySQL", "RAG", "LLM APIs", "Alembic"] },
            { category: "Tools",      items: ["Docker", "Figma", "Git", "Vite", "Tailwind CSS"] },
          ].map((cat) => (
            <div key={cat.category}>
              <p className="text-[9px] font-bold uppercase tracking-[0.4em] opacity-30 mb-4">{cat.category}</p>
              <ul className="space-y-2">
                {cat.items.map((item) => <li key={item} className="text-sm text-white/55 font-light">{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Mystique panel */}
      <motion.div
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="mt-24 md:mt-32 p-8 md:p-12 rounded-[2rem] border border-white/5 bg-white/[0.02] backdrop-blur-sm"
      >
        <p className="text-[9px] font-bold uppercase tracking-[0.5em] opacity-20 mb-6">Also Known As</p>
        <h3 className="text-4xl md:text-6xl font-display font-black tracking-tighter mb-6">Mystique.</h3>
        <p className="text-lg text-white/40 leading-relaxed max-w-2xl font-light">
          The name Mystique carries the creative, entrepreneurial, and experimental side — the one that designs ventures, experiments with AI, and finds the unexpected paths. Roseline Tsatsu is the scholar and engineer. Mystique is what she builds.
        </p>
        <div className="flex flex-wrap gap-3 mt-8">
          {["Audiobooks 🎧", "Piano 🎹", "Entrepreneurship for Africa 🌍", "AI for Good 🤖", "Ashesi Community 🎓"].map((tag) => (
            <span key={tag} className="px-4 py-2 rounded-full border border-white/10 text-xs text-white/40">{tag}</span>
          ))}
        </div>
      </motion.div>

    </div>
  </PageTransition>
);

const Connect = () => {
  const [copied, setCopied] = useState(false);
  const copyEmail = () => {
    navigator.clipboard.writeText(DATA.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col px-4 sm:px-6 md:px-12 pt-36 md:pt-44 pb-20 max-w-6xl mx-auto">

        {/* Headline */}
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} className="mb-20 md:mb-24">
          <p className="text-[10px] font-bold uppercase tracking-[0.5em] opacity-20 mb-6">Get In Touch</p>
          <h1 className="text-[14vw] sm:text-[10vw] md:text-[8rem] font-display font-black tracking-tighter leading-[0.85] mb-6">
            Let's<br /><span className="text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.15)]">Build.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/40 font-light max-w-xl leading-relaxed">
            Open to collaborations, research partnerships, speaking invitations, and conversations about Africa's digital future.
          </p>
        </motion.div>

        {/* Email copy block */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-16 md:mb-20">
          <p className="text-[9px] font-bold uppercase tracking-[0.5em] opacity-20 mb-4">Email</p>
          <button onClick={copyEmail}
            className="group flex items-center gap-6 text-xl sm:text-2xl md:text-4xl font-light border-b border-white/10 pb-4 w-full text-left hover:border-white/30 transition-colors">
            <span className="group-hover:italic transition-all break-all">{DATA.contact.email}</span>
            <span className="text-xs font-bold uppercase tracking-widest opacity-30 group-hover:opacity-100 transition-opacity ml-auto whitespace-nowrap">
              {copied ? "Copied ✓" : "Copy"}
            </span>
          </button>
        </motion.div>

        {/* Social grid */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mb-16 md:mb-20">
          <p className="text-[9px] font-bold uppercase tracking-[0.5em] opacity-20 mb-8">Find Me On</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4">
            {SOCIALS.map((s) => {
              const Icon = SOCIAL_ICONS[s.icon];
              return (
                <a key={s.label} href={s.url} target="_blank" rel="noreferrer"
                  className="group flex items-center gap-3 md:gap-4 p-4 md:p-5 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/20 transition-all duration-500">
                  <span className="text-white/30 group-hover:text-white transition-colors flex-shrink-0"><Icon size={18} /></span>
                  <p className="text-xs font-bold uppercase tracking-widest text-white/50 group-hover:text-white transition-colors">{s.label}</p>
                  <ArrowUpRight size={12} className="ml-auto opacity-0 group-hover:opacity-40 transition-opacity flex-shrink-0" />
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* Availability */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="mt-auto pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-white/40">Available for opportunities · Based in Accra, Ghana 🇬🇭</span>
          </div>
          <p className="text-[9px] font-bold uppercase tracking-[0.4em] opacity-20">
            Graduating June 2026 · Open to full-time roles
          </p>
        </motion.div>

      </div>
    </PageTransition>
  );
};

export default function App() {
  return (
    <Router>
      <div className="relative overflow-hidden selection:bg-white selection:text-black min-h-screen bg-[#080808] text-white">
        <CursorTrail />
        <MusicPlayer />
        <SocialRail />
        <Navbar />

        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/about" element={<TimelinePage />} />
            <Route path="/contact" element={<Connect />} />
          </Routes>
        </AnimatePresence>

        <footer className="w-full px-4 sm:px-6 py-12 md:py-20 mt-20 md:mt-40 border-t border-white/5 opacity-20 hover:opacity-100 transition-opacity">
           <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6 md:gap-12 text-center md:text-left">
              <div className="flex flex-col gap-2">
                 <p className="text-[10px] font-bold uppercase tracking-[0.4em]">Roseline Tsatsu Dzidzeme</p>
                 <p className="text-[9px] font-bold uppercase tracking-[0.4em] opacity-40">Software Engineer • Accra</p>
              </div>
              <div className="flex gap-12">
                 <a href={DATA.contact.github} className="text-[9px] font-bold uppercase tracking-[0.4em] hover:text-white transition-colors">GitHub</a>
                 <a href={DATA.contact.linkedin} className="text-[9px] font-bold uppercase tracking-[0.4em] hover:text-white transition-colors">LinkedIn</a>
                 <a href={`mailto:${DATA.contact.email}`} className="text-[9px] font-bold uppercase tracking-[0.4em] hover:text-white transition-colors">Connect</a>
              </div>
           </div>
        </footer>
      </div>
    </Router>
  );
}
