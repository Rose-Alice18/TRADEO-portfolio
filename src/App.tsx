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
import { motion, AnimatePresence, MotionConfig, useReducedMotion, useScroll, useSpring, useMotionValue, useTransform, useMotionTemplate } from "motion/react";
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
  Navigation,
  Film,
  BookOpen,
  Music,
  Globe,
  Gamepad2,
  HeartHandshake,
  Star,
  Pause,
  RotateCcw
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
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { HeroReveal } from "./HeroReveal";
import { StoryFilm } from "./StoryFilm";
import { StoryTimeline } from "./StoryTimeline";
import { StoryEnding } from "./StoryEnding";
import { VenturesRail } from "./VenturesRail";
import { resetScroll, setScrollLocked, useSmoothScroll } from "./smoothScroll";
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

/** Utility for Tailwind class merging */
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- DATA ---
const DATA = {
  name: "Roseline Tsatsu",
  fullName: "Roseline Dzidzeme Tsatsu",
  tagline: "MIS Graduate · Builder · AI Researcher",
  location: "Accra, Ghana",
  summary: "Mastercard Foundation Scholar at Ashesi University, Ghana. Building AI systems, health technology, and ventures for the African market.",
  profileImage: "/images/portrait.webp",
  altImage: "https://res.cloudinary.com/dimixdrfu/image/upload/v1777663921/_6__1497_aegxhm.jpg",
  photo3: "https://res.cloudinary.com/dimixdrfu/image/upload/v1777663930/Professional_photo_wbytnz.jpg",
  photo4: "https://res.cloudinary.com/dimixdrfu/image/upload/v1777663495/32f0e4ab-3f0d-4c99-a92a-ebdd7a8e32f8.png",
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
      id: "laundry",
      title: "LaundroSphere",
      category: "Systems Design · Web App",
      description: "Full-stack laundry management and booking platform connecting customers with service providers. Seamless bookings, secure payments, and a transparent feedback mechanism — increased user engagement by 10%.",
      image: "https://images.unsplash.com/photo-1567113463300-102a7eb3cb26?auto=format&fit=crop&q=80&w=1200",
      link: "https://github.com/Rose-Alice18/LaundroSphere",
      year: "2024",
      tech: ["React", "Node.js", "PostgreSQL"]
    },
    {
      id: "chatchain",
      title: "ChatChain AI",
      category: "Blockchain · Web3",
      description: "Decentralised chat application built on the Internet Computer (ICP) using Motoko canisters. Real-time messaging, Internet Identity authentication, and fully on-chain persistent storage — a truly serverless messaging platform.",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=1200",
      link: "https://github.com/Rose-Alice18/ChatChain",
      year: "2024",
      tech: ["Motoko", "ICP", "Blockchain"]
    },
    {
      id: "scrib",
      title: "Scrib",
      category: "EdTech · Mobile AI",
      description: "AI study tool that turns lecture audio into full study packages automatically. Record or upload audio — the app transcribes it and generates structured notes, summaries, and flashcards. Attach whiteboard photos and get push notifications when your notes are ready.",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1200",
      link: "https://github.com/Rose-Alice18/",
      year: "2025",
      tech: ["Flutter", "AI", "Speech-to-Text"]
    },
    {
      id: "doc-ai",
      title: "Doctor AI",
      category: "HealthTech · AI",
      description: "AI-powered medical consultation assistant using speech-to-text for patients with disabilities or limited physical strength — voice-driven access to medical guidance, removing the barrier of typing for vulnerable users.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200",
      link: "https://github.com/Rose-Alice18/",
      year: "2024",
      tech: ["Python", "Speech-to-Text", "AI"]
    },
    {
      id: "fit-inspire",
      title: "Fit Inspire",
      category: "Mobile · HealthTech",
      description: "Gym management and motivation app for admins, members, and trainers. Book trainers, log workouts, track progress, and stay consistent with personalised fitness goals — built to support healthier lifestyles through accountability.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200",
      link: "https://github.com/Rose-Alice18/",
      year: "2024",
      tech: ["Flutter", "Firebase"]
    },
    {
      id: "pharmavault",
      title: "PharmaVault",
      category: "Systems Design · UML",
      description: "Mobile pharmacy e-commerce system covering customer, pharmacist, and admin actors. Supply chain management, prescription handling, and customer medication management — fully documented with UML use case and flow diagrams.",
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=1200",
      link: "https://github.com/Rose-Alice18/",
      year: "2024",
      tech: ["System Design", "UML"]
    },
    {
      id: "josephine",
      title: "Josephine Hutte MS",
      category: "AI · Dashboard",
      description: "AI-powered automatic management dashboard for hospitality operations — streamlining bookings, staff coordination, and real-time operational analytics in a single intelligent interface.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200",
      link: "https://github.com/Rose-Alice18/",
      year: "2025",
      tech: ["AI", "Python", "Dashboard"]
    },
    {
      id: "ghana-gov",
      title: "Ghana.GOV",
      category: "IS Project Management",
      description: "Led end-to-end project management for a government digital platform redesign — structured workstreams, coordinated cross-functional teams, and delivered comprehensive project documentation as a capstone IS Project Management case.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200",
      link: "https://github.com/Rose-Alice18/",
      year: "2024",
      tech: ["Project Management", "System Design"]
    },
    {
      id: "breathtrack",
      title: "BreathTrack AI",
      category: "HealthTech · AI",
      description: "AI-powered respiratory health monitoring application — tracks breathing patterns and provides real-time insights to support respiratory wellness and early detection of irregularities.",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=1200",
      link: "https://github.com/Rose-Alice18/",
      year: "2024",
      tech: ["Python", "AI", "Health"]
    },
    {
      id: "recipe",
      title: "Recipe Sharing",
      category: "Frontend Development",
      description: "Full-featured recipe platform — Login, Sign Up, landing page, and a recipe feed with search and grid layout. Focused on solid semantic HTML structure and responsive CSS fundamentals.",
      image: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&q=80&w=1200",
      link: "https://github.com/Rose-Alice18/",
      year: "2023",
      tech: ["HTML", "CSS", "JavaScript"]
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
    id: "veelake",
    name: "Veelake",
    tagline: "AI Innovation Rooted in Africa",
    description: "An AI company building executive assistants for teams, and WhatsApp tools that turn PDFs into audio you can listen to.",
    accent: "#7B2FBE",
    badge: "Chief Business Officer",
    url: "https://veelake.ai/",
    image: "/images/veelake.jpg",
    year: "2026"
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
    url: "https://perpway.vercel.app/",
    image: "/images/perpway.jpg",
    year: "2025"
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
    year: "2024"
  }
];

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

// --- COMPONENTS ---

const CursorTrail = () => {
  const [points, setPoints] = useState<{ x: number; y: number; angle: number; id: number }[]>([]);
  const nextId = useRef(0);
  const lastPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - lastPos.current.x;
      const dy = e.clientY - lastPos.current.y;
      // Skip sub-10px movements — avoids re-rendering the trail on every pixel
      if (Math.hypot(dx, dy) < 10) return;
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);

      const id = nextId.current++;
      setPoints((prev) => [...prev.slice(-15), { x: e.clientX, y: e.clientY, angle, id }]);
      lastPos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="site-chrome fixed inset-0 pointer-events-none z-[9999] overflow-hidden hidden md:block">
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
      setPlaying(false);
    } else {
      // Browsers allow playback after the first user interaction (this click)
      audioRef.current.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false)); // browser policy blocked it — stay muted
    }
  };

  return (
    <button 
      onClick={toggle}
      disabled={!isReady}
      className={cn(
        "site-chrome fixed bottom-8 left-8 z-50 p-4 rounded-full border transition-all duration-500 backdrop-blur-sm",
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

// Torch reveal portrait — spring-glided mask (Norris-style). The reveal circle
// lags smoothly behind the cursor, and on load it auto-sweeps across the
// portrait once so visitors discover the effect without hovering.
const DualHeroImage = ({
  back, front, alt, className = "",
}: {
  back: string; front: string; alt: string; className?: string;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [hintActive, setHintActive] = useState(false);
  const hintDone = useRef(false);
  const timeouts = useRef<any[]>([]);

  // Raw target position → springs glide the torch toward it
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);
  const sx = useSpring(mx, { stiffness: 110, damping: 18, mass: 0.5 });
  const sy = useSpring(my, { stiffness: 110, damping: 18, mass: 0.5 });
  const radius = useMotionValue(0);
  const sr = useSpring(radius, { stiffness: 140, damping: 24 });

  // Feathered-edge mask driven directly by motion values — no re-renders
  const maskImage = useMotionTemplate`radial-gradient(circle ${sr}px at ${sx}px ${sy}px, black 25%, transparent 80%)`;
  const ringX = useTransform(sx, v => v - 32);
  const ringY = useTransform(sy, v => v - 32);

  const stopHint = () => {
    hintDone.current = true;
    timeouts.current.forEach(clearTimeout);
    timeouts.current = [];
    setHintActive(false);
  };

  // One-time auto sweep: enter low, glide up across the face, drift out.
  // If the intro reveal is still playing this session, wait for its curtain.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hintDelay = sessionStorage.getItem("ros-intro-seen") ? 1300 : 4400;
    const start = setTimeout(() => {
      const el = containerRef.current;
      if (!el || hintDone.current) return;
      const r = el.getBoundingClientRect();
      setHintActive(true);
      mx.set(r.width * 0.18); my.set(r.height * 0.72);
      radius.set(150);
      const path: [number, number][] = [
        [r.width * 0.38, r.height * 0.40],
        [r.width * 0.58, r.height * 0.26],
        [r.width * 0.74, r.height * 0.48],
      ];
      path.forEach(([x, y], i) => {
        timeouts.current.push(setTimeout(() => { mx.set(x); my.set(y); }, 650 * (i + 1)));
      });
      timeouts.current.push(setTimeout(() => radius.set(0), 650 * 4));
      timeouts.current.push(setTimeout(stopHint, 650 * 4 + 500));
    }, hintDelay);
    timeouts.current.push(start);
    return () => { timeouts.current.forEach(clearTimeout); timeouts.current = []; };
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const r = containerRef.current.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={(e) => { stopHint(); setIsHovered(true); handleMouseMove(e); radius.set(175); }}
      onMouseLeave={() => { setIsHovered(false); radius.set(0); }}
      className={cn("relative group", className)}
    >
      <div className="relative aspect-[4/5] rounded-[3rem] md:rounded-[5rem] overflow-hidden shadow-2xl border border-white/5 cursor-none">
        {/* Base — greyscale */}
        <img
          src={back}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover grayscale brightness-95 contrast-110"
          style={{ objectPosition: "50% 2%", transform: "scale(1.22)", transformOrigin: "top center" }}
        />

        {/* Torch reveal — colour image behind the gliding feathered mask.
            The spring radius handles show/hide: it grows open and shrinks closed. */}
        <motion.div
          className="absolute inset-0 pointer-events-none z-20"
          style={{ WebkitMaskImage: maskImage, maskImage }}
        >
          <img
            src={front}
            alt=""
            aria-hidden
            className="w-full h-full object-cover brightness-110 contrast-110"
            style={{ objectPosition: "50% 2%", transform: "scale(1.22)", transformOrigin: "top center" }}
          />
        </motion.div>

        {/* Bottom gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-30" />

        {/* Bottom label */}
        <div className="absolute bottom-12 left-12 z-40">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40 mb-2">MIS · Ashesi University</p>
          <p className="text-xl font-display font-medium">Accra, Ghana 🇬🇭</p>
        </div>

        {/* Torch ring — rides the same springs as the mask */}
        <motion.div
          animate={{
            opacity: isHovered || hintActive ? 1 : 0,
            scale: isHovered || hintActive ? 1 : 0.6,
          }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{ x: ringX, y: ringY }}
          className="absolute top-0 left-0 w-16 h-16 border border-white/30 rounded-full z-50 pointer-events-none flex items-center justify-center backdrop-blur-[1px]"
        >
          <Plus size={16} className="text-white/50" />
        </motion.div>
      </div>
    </div>
  );
};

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
  <div className="site-chrome fixed left-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-center gap-5">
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
    { label: "Know Me", path: "/" },
    { label: "Work", path: "/work" },
    { label: "Story", path: "/about" },
    { label: "Beyond", path: "/beyond" },
    { label: "Connect", path: "/contact" }
  ];

  return (
    <>
      <nav className="site-chrome fixed top-0 w-full z-[100] px-6 py-8 md:px-12 flex justify-between items-center pointer-events-none">
        <Link to="/" className="pointer-events-auto font-display font-black text-2xl tracking-tighter mix-blend-difference">
          ROSE<br /><span className="opacity-20">TSATSU</span>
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

// ── INTRO — name reveal, once per session ──
// Letters rise out of a mask, a light beam sweeps across the name,
// then the curtain wipes upward into the site.
const IntroReveal = ({ onDone }: { onDone: () => void }) => {
  useEffect(() => {
    setScrollLocked(true);
    const t = setTimeout(onDone, 2950);
    return () => { setScrollLocked(false); clearTimeout(t); };
  }, [onDone]);

  const letter = {
    hidden: { y: "118%" },
    show: (i: number) => ({
      y: 0,
      transition: { delay: 0.45 + i * 0.055, duration: 0.8, ease: [0.22, 1, 0.36, 1] as any },
    }),
  };

  return (
    <motion.div
      key="intro"
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[9000] flex flex-col items-center justify-center select-none"
      style={{ background: "#050505", clipPath: "inset(0 0 0 0)" }}
    >
      {/* Kicker — letter-spacing breathes open */}
      <motion.p
        initial={{ opacity: 0, letterSpacing: "0.2em" }}
        animate={{ opacity: 0.35, letterSpacing: "0.6em" }}
        transition={{ delay: 0.2, duration: 1.1, ease: "easeOut" }}
        className="text-[9px] md:text-[10px] font-bold uppercase text-white mb-8 md:mb-10">
        Portfolio · Accra · 2026
      </motion.p>

      {/* The name */}
      <div className="relative">
        {/* ROSELINE — solid, letters rise from the mask */}
        <div className="overflow-hidden">
          <div className="flex justify-center">
            {"ROSELINE".split("").map((ch, i) => (
              <motion.span key={i} custom={i} variants={letter} initial="hidden" animate="show"
                className="font-display font-black tracking-tight leading-[0.95] text-white inline-block"
                style={{ fontSize: "clamp(3rem, 11vw, 8.5rem)" }}>
                {ch}
              </motion.span>
            ))}
          </div>
        </div>

        {/* TSATSU — outline, follows a beat behind */}
        <div className="overflow-hidden -mt-1 md:-mt-3">
          <div className="flex justify-center">
            {"TSATSU".split("").map((ch, i) => (
              <motion.span key={i} custom={i + 4} variants={letter} initial="hidden" animate="show"
                className="font-display font-black tracking-tight leading-[0.95] text-transparent inline-block"
                style={{ fontSize: "clamp(3rem, 11vw, 8.5rem)", WebkitTextStroke: "1px rgba(255,255,255,0.35)" }}>
                {ch}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Light beam sweeps across the name */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            initial={{ x: "-160%" }}
            animate={{ x: "520%" }}
            transition={{ delay: 1.55, duration: 1.05, ease: [0.65, 0, 0.35, 1] }}
            className="absolute top-0 bottom-0 w-[26%]"
            style={{
              background: "linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.16) 45%, rgba(255,255,255,0.16) 55%, transparent 100%)",
              transform: "skewX(-18deg)",
            }} />
        </div>
      </div>

      {/* Rule draws itself */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 md:mt-10 h-[1px] w-[34vmin] origin-center"
        style={{ background: "rgba(255,255,255,0.25)" }} />

      {/* Progress line */}
      <div className="absolute bottom-10 md:bottom-14 left-1/2 -translate-x-1/2 w-44 h-[2px] rounded-full overflow-hidden"
        style={{ background: "rgba(255,255,255,0.07)" }}>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 2.7, ease: "easeInOut" }}
          className="h-full w-full origin-left rounded-full"
          style={{ background: "rgba(255,255,255,0.5)" }} />
      </div>
    </motion.div>
  );
};

// ── PAGE TRANSITION — curtain wipe ──
// Leaving: a curtain rises over the page. Arriving: it carries on up and away.
// Only opacity may be animated on the page wrapper itself: a transform or filter
// there would break the position:fixed pinning used by the GSAP scroll scenes.
let hasNavigated = false; // the first page loads without a curtain

const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const reduceMotion = useReducedMotion();
  const [arrivedByLink] = useState(() => hasNavigated);

  if (reduceMotion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="min-h-screen"
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen">
      {children}
      <motion.div
        aria-hidden
        initial={{ y: arrivedByLink ? "0%" : "-101%" }}
        animate={{ y: "-101%", transition: { duration: 0.8, delay: 0.05, ease: [0.76, 0, 0.24, 1] } }}
        exit={{ y: ["101%", "0%"], transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
        className="fixed inset-0 z-[105] pointer-events-none bg-[#050505] border-y border-white/15"
      />
    </div>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();
  const firstPath = useRef(location.pathname);
  useEffect(() => {
    if (location.pathname !== firstPath.current) hasNavigated = true;
  }, [location.pathname]);

  return (
    // Scroll resets once the old page is covered, so it never visibly jumps
    <AnimatePresence mode="wait" onExitComplete={resetScroll}>
      <React.Fragment key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/about" element={<TimelinePage />} />
          <Route path="/beyond" element={<BeyondTheCode />} />
          <Route path="/contact" element={<Connect />} />
        </Routes>
      </React.Fragment>
    </AnimatePresence>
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

// The previous home hero, kept so it can be restored: use <ClassicHero /> in Home
const ClassicHero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const rosRef = useRef<HTMLDivElement>(null);
  const tsatsuRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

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

  return (
      <div ref={heroRef} className="relative max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 pt-32 md:pt-48 lg:pt-56 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-24">

          {/* Text side */}
          <div className="lg:col-span-6 order-2 lg:order-1">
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
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            className="lg:col-span-6 order-1 lg:order-2 self-start pt-0"
          >
            <DualHeroImage
              back={DATA.profileImage}
              front={DATA.altImage}
              alt="Roseline Tsatsu"
              className="w-full"
            />
          </motion.div>

        </div>
      </div>
  );
};

const Home = () => {
  const quoteRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const [ventureCount, setVentureCount] = useState(VENTURES.length);
  const [projectCount, setProjectCount] = useState(DATA.projects.length);
  const [councilCount, setCouncilCount] = useState(3);
  const [researchCount, setResearchCount] = useState(1);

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

  // Stat counters: the real values are the resting state, so they can never be
  // stuck at 0; counting up is only played over them as they come into view.
  useEffect(() => {
    const el = statsRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const show = (t: number) => {
      setVentureCount(Math.round(VENTURES.length * t));
      setProjectCount(Math.round(DATA.projects.length * t));
      setCouncilCount(Math.round(3 * t));
      setResearchCount(Math.round(t));
    };
    let tween: gsap.core.Tween | undefined;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      const count = { t: 0 };
      tween = gsap.to(count, { t: 1, duration: 1.2, ease: "power2.out", onUpdate: () => show(count.t) });
    });
    seen.observe(el);
    return () => { seen.disconnect(); tween?.kill(); show(1); };
  }, []);

  return (
    <PageTransition>

      {/* ── SECTION 1: HERO ── */}
      <HeroReveal />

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

          {/* Stat counters — divided columns */}
          <div ref={statsRef} className="pt-12 md:pt-16 border-t border-white/5">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {[
                { val: ventureCount,  label: "Ventures Founded",  dot: "#10b981", plus: true },
                { val: projectCount,  label: "Projects Shipped",  dot: "#38bdf8", plus: true },
                { val: councilCount,  label: "Council Roles",     dot: "#f59e0b", plus: true },
                { val: researchCount, label: "Paper · NCUR 2026", dot: "#a855f7", plus: false },
              ].map((s, i) => (
                <div key={s.label}
                  className={cn(
                    "py-5 lg:py-2 px-4 flex flex-col items-center justify-between text-center",
                    i % 2 === 1 && "border-l border-white/[0.07]",
                    i >= 2 && "border-t border-white/[0.07] lg:border-t-0",
                    i > 0 && "lg:border-l lg:border-white/[0.07]",
                  )}>
                  <div className="flex items-start justify-center text-6xl md:text-8xl font-display font-black tracking-tighter leading-none mb-4">
                    {s.val}
                    {s.plus && <span className="text-3xl md:text-5xl leading-none mt-1 md:mt-2 opacity-50">+</span>}
                  </div>
                  <div className="flex items-center justify-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: s.dot }} />
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 whitespace-nowrap">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── SECTION 3: VENTURES SHOWCASE ── */}
      <VenturesRail ventures={VENTURES} />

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

      {/* ── VISIONS IN FRAME ── */}
      <section className="mb-24 md:mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            whileHover={{ scale: 0.98 }}
            className="relative aspect-square rounded-[4rem] overflow-hidden group cursor-none"
          >
            <img
              src={DATA.profileImage}
              alt="Portrait 1"
              className="w-full h-full object-cover object-top transition-transform duration-[3s] group-hover:scale-125 grayscale group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <p className="text-white font-display font-black text-5xl tracking-tighter">CREATIVE</p>
            </div>
          </motion.div>
          <motion.div
            whileHover={{ scale: 0.98 }}
            className="relative aspect-square rounded-[4rem] overflow-hidden group cursor-none mt-24 md:mt-48"
          >
            <img
              src={DATA.altImage}
              alt="Portrait 2"
              className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-125 grayscale group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <p className="text-white font-display font-black text-5xl tracking-tighter">DEVELOPER</p>
            </div>
          </motion.div>
        </div>
      </section>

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

// Ventures as expanding accordion panels — hover a strip and it blooms open
// while the others compress. A pattern used nowhere else on the site.
const VenturesAccordion = () => {
  const [active, setActive] = useState(0);
  const [vErr, setVErr] = useState<Record<string, boolean>>({});

  return (
    <>
      {/* Desktop: horizontal expanding panels */}
      <div className="hidden md:flex gap-3 h-[360px]">
        {VENTURES.map((v, i) => {
          const open = active === i;
          const hasImg = !vErr[v.id];
          return (
            <motion.div
              key={v.id}
              onMouseEnter={() => setActive(i)}
              animate={{ flexGrow: open ? 3 : 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-[1.75rem] cursor-pointer basis-0 min-w-[76px]"
              style={{
                border: `1px solid ${open ? v.accent + "55" : "rgba(255,255,255,0.07)"}`,
                background: `linear-gradient(180deg, ${v.accent}1f 0%, #08080a 70%)`,
              }}>
              {/* Venture image (graceful fallback to gradient) */}
              {hasImg && (
                <img src={v.image} alt="" aria-hidden
                  onError={() => setVErr(p => ({ ...p, [v.id]: true }))}
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
                  style={{ opacity: open ? 0.45 : 0.15 }} />
              )}
              {/* Accent glow */}
              <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full blur-[70px] pointer-events-none transition-opacity duration-700"
                style={{ background: v.accent, opacity: open ? 0.22 : 0.07 }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              {/* Index */}
              <p className="absolute top-6 left-6 z-10 font-mono text-[10px] font-bold tracking-[0.3em] transition-colors duration-500"
                style={{ color: open ? v.accent : "rgba(255,255,255,0.3)" }}>
                {String(i + 1).padStart(2, "0")}
              </p>

              {/* Collapsed — vertical name */}
              <AnimatePresence>
                {!open && (
                  <motion.div key="closed"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
                    className="absolute inset-0 flex items-center justify-center">
                    <p className="font-display font-black text-xl tracking-tight whitespace-nowrap text-white/50"
                      style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
                      {v.name}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Open — full details */}
              <AnimatePresence>
                {open && (
                  <motion.div key="open"
                    initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-x-0 bottom-0 p-6 z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full font-bold uppercase mb-3 border w-max"
                      style={{ fontSize: "8px", letterSpacing: "0.15em", borderColor: v.accent + "55", color: v.accent, background: "rgba(0,0,0,0.4)" }}>
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: v.accent }} />{v.badge}
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-display font-black tracking-tight leading-none text-white mb-1.5">{v.name}</h3>
                    <p className="text-sm text-white/50 mb-2">{v.tagline}</p>
                    <p className="text-xs text-white/35 leading-relaxed max-w-md mb-4 line-clamp-2">{v.description}</p>
                    <div className="flex items-center justify-between pt-3 border-t border-white/10">
                      <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-white/30">{v.year}</span>
                      {v.url !== "#" && (
                        <a href={v.url} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}
                          className="w-9 h-9 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                          style={{ background: v.accent }}>
                          <ArrowUpRight size={14} className="text-white" />
                        </a>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Mobile: vertical accordion */}
      <div className="md:hidden space-y-3">
        {VENTURES.map((v, i) => {
          const open = active === i;
          return (
            <motion.div key={v.id} layout transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setActive(i)}
              className="relative overflow-hidden rounded-[1.5rem] border cursor-pointer"
              style={{
                borderColor: open ? v.accent + "50" : "rgba(255,255,255,0.08)",
                background: `linear-gradient(180deg, ${v.accent}16, #08080a 75%)`,
              }}>
              <div className="flex items-center justify-between p-5">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono text-[9px] font-bold shrink-0" style={{ color: v.accent }}>{String(i + 1).padStart(2, "0")}</span>
                  <p className="font-display font-black text-lg text-white truncate">{v.name}</p>
                </div>
                <motion.div animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.35 }}>
                  <Plus size={16} style={{ color: open ? v.accent : "rgba(255,255,255,0.35)" }} />
                </motion.div>
              </div>
              <AnimatePresence>
                {open && (
                  <motion.div key="m-open"
                    initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden">
                    <div className="px-5 pb-5">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full font-bold uppercase mb-3 border w-max"
                        style={{ fontSize: "8px", letterSpacing: "0.15em", borderColor: v.accent + "55", color: v.accent, background: v.accent + "14" }}>
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: v.accent }} />{v.badge}
                      </div>
                      <p className="text-sm text-white/55 mb-2">{v.tagline}</p>
                      <p className="text-xs text-white/35 leading-relaxed mb-4">{v.description}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-white/10">
                        <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-white/30">{v.year}</span>
                        {v.url !== "#" && (
                          <a href={v.url} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}
                            className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em]"
                            style={{ color: v.accent }}>
                            Visit <ArrowUpRight size={12} />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </>
  );
};

const REEL_PROJECTS = DATA.projects.slice(0, 8);

const Work = () => {
  const reelRef = useRef<HTMLElement>(null);
  const [filterCat, setFilterCat] = useState('All');
  const categories = ['All', 'AI', 'HealthTech', 'Mobile', 'Systems Design', 'Blockchain', 'Frontend'];

  useEffect(() => {
    if (!reelRef.current) return;
    const n = REEL_PROJECTS.length;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.reel-card');

      // ── Camera fly-through (charlesleclerc.com style) ──
      // Each card lives at depth z = index, offset laterally to alternating
      // sides. A virtual camera dollies forward with scroll. Perspective
      // projection: scale = FOCAL / (FOCAL + dz), and the lateral offset is
      // projected by the same factor — so as a card approaches it grows AND
      // slides out toward its own side, staying sharp and opaque, until it
      // exits past the screen edge. Exactly the CL16 chapter transition.
      const FOCAL = 0.85;                       // lower = more aggressive zoom
      const vw = window.innerWidth;
      const LANE = vw * 0.17;                   // dominant card centre offset from middle
      const MAX_SCALE = 9;

      let lastIdx = -1;

      const render = (p: number) => {
        cards.forEach((card, i) => {
          const dz = i - p;                     // depth relative to camera
          const side = i % 2 === 0 ? -1 : 1;    // alternate: left, right, left…

          // Perspective projection — one formula for approach AND exit.
          // dz > 0: far away (small, near centre). dz = 0: dominant, at its
          // lane. dz < 0: passing the camera — grows huge and the projected
          // lateral offset carries it off its own side of the screen.
          const proj = FOCAL / Math.max(0.09, FOCAL + dz);
          const scale = Math.min(MAX_SCALE, proj);
          const x = side * LANE * scale;
          const y = 26 * (dz > 0 ? Math.min(dz, 1.6) : 0); // previews sit slightly low

          // Opacity: previews ease in from the distance; the outgoing card
          // stays FULLY opaque while it flies past, only vanishing once it's
          // essentially off-screen (like the reference — no blur, no early fade).
          let opacity: number;
          if (dz >= 0) {
            opacity = Math.max(0, 1 - dz * 0.32);
          } else {
            const t = Math.min(1, -dz / 0.8);
            opacity = t < 0.62 ? 1 : Math.max(0, 1 - (t - 0.62) / 0.3);
          }

          gsap.set(card, {
            xPercent: -50, yPercent: -50,
            x, y, scale, opacity,
            zIndex: Math.round(200 - dz * 10),
            visibility: opacity <= 0.015 ? 'hidden' : 'visible',
            transformOrigin: 'center center',
            force3D: true,
          });
        });

        // Chapter labels — animate on change only
        const idx = Math.min(n - 1, Math.max(0, Math.round(p)));
        if (idx !== lastIdx) {
          lastIdx = idx;
          const proj = REEL_PROJECTS[idx];
          const lb = reelRef.current?.querySelector('[data-reel-label]') as HTMLElement | null;
          const sb = reelRef.current?.querySelector('[data-reel-sub]') as HTMLElement | null;
          const nm = reelRef.current?.querySelector('[data-reel-num]') as HTMLElement | null;
          if (lb) {
            lb.textContent = proj.title;
            gsap.fromTo(lb, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
          }
          if (sb) {
            sb.textContent = proj.category;
            gsap.fromTo(sb, { opacity: 0 }, { opacity: 1, duration: 0.45, overwrite: 'auto' });
          }
          if (nm) nm.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
        }

        // Progress line
        const bar = reelRef.current?.querySelector('[data-reel-progress]') as HTMLElement | null;
        if (bar) gsap.set(bar, { scaleX: n > 1 ? p / (n - 1) : 1 });
      };

      render(0);

      // Snap by distance from the card we last rested on, not by GSAP's
      // last-moment direction, which Lenis's soft landing makes unreliable.
      // Under NUDGE of a card settles back; beyond it carries on that way.
      const NUDGE = 0.15;
      let restingCard = 0;
      const snapToCard = (progress: number) => {
        const p = progress * (n - 1);
        const moved = p - restingCard;
        let target = restingCard;
        if (Math.abs(moved) >= NUDGE) {
          target = moved > 0 ? Math.ceil(p - NUDGE) : Math.floor(p + NUDGE);
          target = Math.min(n - 1, Math.max(0, target));
        }
        // GSAP may ask, then abandon the snap: only record a card once we're on it
        if (Math.abs(p - target) < 0.01) restingCard = target;
        return target / (n - 1);
      };

      const st = ScrollTrigger.create({
        trigger: reelRef.current,
        pin: true,
        anticipatePin: 1,
        start: 'top top',
        end: '+=' + Math.round(window.innerHeight * (n - 1) * 1.1),
        scrub: 1.2,
        snap: {
          snapTo: snapToCard,
          inertia: false,
          onComplete: self => { restingCard = Math.round(self.progress * (n - 1)); },
          duration: { min: 0.3, max: 0.8 },
          ease: 'power2.inOut',
          delay: 0.08,
        },
        onUpdate: self => render(self.progress * (n - 1)),
        onLeave: () => { restingCard = n - 1; },
        onLeaveBack: () => { restingCard = 0; },
      });

      // ── Auto-tour ──
      // Demonstrate the fly-through on arrival; ANY user input (wheel, touch,
      // key, click) instantly hands control back. scrollTo's autoKill also
      // aborts the tween the moment the user scrolls on their own.
      const badge = reelRef.current?.querySelector('[data-reel-autoplay]') as HTMLElement | null;
      let tour: gsap.core.Tween | null = null;
      let tourDone = false;

      const endTour = () => {
        tourDone = true;
        if (tour) { tour.kill(); tour = null; }
        if (badge) gsap.to(badge, { opacity: 0, y: 8, duration: 0.4, overwrite: 'auto' });
        window.removeEventListener('wheel', endTour);
        window.removeEventListener('touchstart', endTour);
        window.removeEventListener('pointerdown', endTour);
        window.removeEventListener('keydown', endTour);
      };

      const startTimer = setTimeout(() => {
        if (tourDone || window.scrollY > 60) return;   // user already exploring — don't hijack
        if (badge) gsap.fromTo(badge, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5 });
        tour = gsap.to(window, {
          scrollTo: { y: st.end, autoKill: true },
          duration: (n - 1) * 3,
          ease: 'power1.inOut',
          delay: 0.6,
          onComplete: endTour,
          onInterrupt: endTour,
        });
      }, 1500);

      window.addEventListener('wheel', endTour, { passive: true });
      window.addEventListener('touchstart', endTour, { passive: true });
      window.addEventListener('pointerdown', endTour);
      window.addEventListener('keydown', endTour);

      return () => { clearTimeout(startTimer); endTour(); };
    }, reelRef);

    return () => ctx.revert();
  }, []);

  const filtered = filterCat === 'All'
    ? DATA.projects
    : DATA.projects.filter(p => p.category.toLowerCase().includes(filterCat.toLowerCase()));

  return (
    <PageTransition>

      {/* ── CINEMATIC SCROLL REEL ── */}
      <section ref={reelRef} className="relative w-full h-screen overflow-hidden"
        style={{ background: '#05040f' }}>

        {/* Very subtle tech texture */}
        <img
          src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1920"
          alt="" aria-hidden
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
          style={{ opacity: 0.06, filter: 'saturate(0.1) blur(3px)' }}
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(165deg,#05040f 0%,#090620 55%,#05040f 100%)' }} />

        {/* Subtle centre glow */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 50% 40% at 50% 55%, rgba(50,35,130,0.08), transparent 65%)' }} />

        {/* Speed lines — thick brushstroke style like CL16 */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          {[
            [9,  160, 410, 2.5, 0.040],
            [15, 20,  280, 1.5, 0.025],
            [20, 800, 1100, 3,  0.032],
            [24, 300, 580, 2,   0.022],
            [31, 60,  360, 4,   0.035],
            [37, 700, 980, 2,   0.024],
            [42, 180, 520, 1.5, 0.020],
            [47, 900, 1200, 3,  0.030],
            [53, 100, 400, 2,   0.026],
            [58, 600, 920, 4,   0.038],
            [63, 250, 580, 2,   0.022],
            [68, 800, 1100, 1.5, 0.019],
            [73, 40,  340, 3,   0.028],
            [78, 500, 820, 2,   0.021],
            [83, 150, 450, 1.5, 0.017],
            [88, 700, 1050, 2.5, 0.024],
            [93, 300, 620, 1.5, 0.016],
          ].map(([yPct, x1Pct, x2Pct, strokeW, op], i) => (
            <line key={i}
              x1={x1Pct + '%'} y1={yPct + '%'}
              x2={x2Pct + '%'} y2={yPct + '%'}
              stroke="white" strokeWidth={strokeW} opacity={op}
              strokeLinecap="round"
            />
          ))}
        </svg>

        {/* Top vignette */}
        <div className="absolute inset-x-0 top-0 h-44 pointer-events-none z-20"
          style={{ background: 'linear-gradient(to bottom,#05040f 0%,rgba(5,4,15,0.4) 70%,transparent 100%)' }} />
        {/* Bottom vignette */}
        <div className="absolute inset-x-0 bottom-0 h-52 pointer-events-none z-20"
          style={{ background: 'linear-gradient(to top,#05040f 0%,rgba(5,4,15,0.5) 65%,transparent 100%)' }} />

        {/* Ghost "Work." top-left — very faint */}
        <div className="absolute top-24 left-10 md:left-14 z-10 pointer-events-none select-none">
          <h1 className="font-display font-black leading-none"
            style={{ fontSize: 'clamp(3rem,6.5vw,5.5rem)', color: 'rgba(255,255,255,0.03)', letterSpacing: '-0.04em' }}>
            Work.
          </h1>
        </div>

        {/* Chapter counter — top right, very faint */}
        <div className="absolute top-8 right-10 md:right-14 z-30 pointer-events-none select-none">
          <p data-reel-num className="font-mono font-bold tabular-nums"
            style={{ fontSize: 'clamp(1.2rem,1.8vw,1.8rem)', color: 'rgba(255,255,255,0.04)', letterSpacing: '0.08em' }}>
            01&nbsp;/&nbsp;{String(REEL_PROJECTS.length).padStart(2, '0')}
          </p>
        </div>

        {/* ── PROJECT CARDS ──
             All anchored at CSS left:50% top:50%.
             GSAP x/y/scale separates them: LEFT dominant vs RIGHT dominant, alternating. */}
        <div className="absolute inset-0 z-10">
          {REEL_PROJECTS.map((proj, i) => (
            <div
              key={proj.id}
              id={'rc-' + i}
              className="reel-card absolute"
              style={{ left: '50%', top: '50%', willChange: 'transform, opacity, filter' }}
            >
              {/* Card — portrait, large */}
              <div
                className="relative overflow-hidden"
                style={{
                  width: 'clamp(300px, 27vw, 440px)',
                  height: 'clamp(400px, 36vw, 580px)',
                  borderRadius: '12px',
                  boxShadow: '0 30px 90px rgba(0,0,0,0.95), 0 0 0 1px rgba(255,255,255,0.07)',
                }}
              >
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover"
                  style={{ filter: 'brightness(0.6) saturate(0.8)' }}
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0" style={{
                  background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.05) 50%, transparent 100%)'
                }} />
                {/* Card text */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p style={{
                    fontFamily: 'monospace', fontSize: '7px',
                    textTransform: 'uppercase', letterSpacing: '0.15em',
                    color: 'rgba(255,255,255,0.28)', marginBottom: '5px'
                  }}>{proj.year}</p>
                  <p className="font-display font-black text-white leading-tight"
                    style={{ fontSize: 'clamp(0.85rem,1.1vw,1.05rem)' }}>
                    {proj.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Auto-play badge — visible only while the tour runs */}
        <div data-reel-autoplay
          className="absolute top-24 left-1/2 -translate-x-1/2 z-30 pointer-events-none flex items-center gap-2.5 px-4 py-2 rounded-full"
          style={{ opacity: 0, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)' }}>
          <span className="relative flex w-1.5 h-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60" style={{ background: '#fff' }} />
            <span className="relative inline-flex rounded-full w-1.5 h-1.5" style={{ background: '#fff' }} />
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/50">Auto-playing · scroll to take control</span>
        </div>

        {/* Chapter progress line */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 pointer-events-none w-44 h-[2px] rounded-full overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.07)' }}>
          <div data-reel-progress className="h-full w-full rounded-full origin-left"
            style={{ background: 'rgba(255,255,255,0.45)', transform: 'scaleX(0)' }} />
        </div>

        {/* Bottom label — title + category */}
        <div className="absolute bottom-12 left-0 right-0 flex flex-col items-center z-30 pointer-events-none select-none">
          <p data-reel-sub style={{
            fontFamily: 'monospace', fontSize: '8px',
            textTransform: 'uppercase', letterSpacing: '0.6em',
            color: 'rgba(255,255,255,0.18)', marginBottom: '7px'
          }}>
            {REEL_PROJECTS[0].category}
          </p>
          <p data-reel-label className="font-display font-black tracking-tight"
            style={{ fontSize: 'clamp(1.4rem,2.6vw,2.4rem)', color: 'rgba(255,255,255,0.6)' }}>
            {REEL_PROJECTS[0].title}
          </p>
        </div>

        {/* Scroll cue — right edge */}
        <div className="absolute right-8 md:right-12 top-1/2 -translate-y-1/2 z-30 pointer-events-none flex flex-col items-center gap-3">
          <div className="h-10 w-px" style={{ background: 'rgba(255,255,255,0.07)' }} />
          <p style={{
            fontFamily: 'monospace', fontSize: '6.5px',
            textTransform: 'uppercase', letterSpacing: '0.5em',
            color: 'rgba(255,255,255,0.1)',
            transform: 'rotate(90deg)', transformOrigin: 'center',
            marginTop: '28px', whiteSpace: 'nowrap',
          }}>scroll</p>
        </div>
      </section>

      {/* ── ALL PROJECTS GRID ── */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 py-20 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div>
            <p style={{ fontFamily:'monospace', fontSize:'8px', textTransform:'uppercase', letterSpacing:'0.55em', color:'rgba(255,255,255,0.25)', marginBottom:'12px' }}>
              All Projects
            </p>
            <h2 className="text-4xl md:text-6xl font-display font-black tracking-tighter">
              {DATA.projects.length} Works
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button key={cat} onClick={() => setFilterCat(cat)}
                className="px-4 py-2 rounded-full border text-[10px] font-bold uppercase tracking-widest transition-all duration-300"
                style={{
                  background: filterCat === cat ? '#fff' : 'transparent',
                  borderColor: filterCat === cat ? '#fff' : 'rgba(255,255,255,0.1)',
                  color: filterCat === cat ? '#000' : 'rgba(255,255,255,0.38)',
                }}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={filterCat}
            initial={{ opacity:0, y:14 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }} transition={{ duration:0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((proj, i) => (
              <motion.a key={proj.id} href={proj.link} target="_blank" rel="noreferrer"
                initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }} transition={{ duration:0.5, delay:i*0.05 }}
                whileHover={{ y:-6 }}
                className="group rounded-[1.5rem] overflow-hidden border border-white/[0.06] hover:border-white/20 transition-colors duration-500 block"
                style={{ background:'rgba(255,255,255,0.02)' }}>

                {/* Image — bright, with floating chips */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={proj.image} alt={proj.title}
                    className="w-full h-full object-cover brightness-[0.85] group-hover:brightness-100 group-hover:scale-[1.05] transition-all duration-700" />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0c0c0e] to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-[0.2em] text-white/75"
                    style={{ background:'rgba(0,0,0,0.55)', backdropFilter:'blur(6px)', border:'1px solid rgba(255,255,255,0.12)' }}>
                    {proj.category}
                  </span>
                  <span className="absolute top-4 right-4 px-2.5 py-1 rounded-md font-mono text-[9px] tabular-nums text-white/60"
                    style={{ background:'rgba(0,0,0,0.5)', backdropFilter:'blur(6px)' }}>
                    {proj.year}
                  </span>
                </div>

                {/* Body — text on solid ground */}
                <div className="p-6">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <h3 className="text-xl font-display font-black tracking-tight">{proj.title}</h3>
                    <ArrowUpRight size={15}
                      className="shrink-0 text-white/25 transition-all duration-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="text-xs leading-relaxed font-light line-clamp-2 mb-5" style={{ color:'rgba(255,255,255,0.4)' }}>
                    {proj.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.05]">
                    {((proj as any).tech as string[] | undefined)?.slice(0, 3).map((t: string) => (
                      <span key={t} className="px-2.5 py-1 rounded-full border border-white/[0.08] font-mono text-[8px] uppercase tracking-[0.12em] text-white/35">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── VENTURES ── */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 pt-16 md:pt-20 pb-6 md:pb-8 border-t border-white/[0.05]">
        <p style={{ fontFamily:'monospace', fontSize:'8px', textTransform:'uppercase', letterSpacing:'0.55em', color:'rgba(255,255,255,0.25)', marginBottom:'12px' }}>
          Ventures
        </p>
        <h2 className="text-4xl md:text-6xl font-display font-black tracking-tight mb-14">What I'm Building</h2>
        <VenturesAccordion />
      </div>

      {/* ── SKILLS ── */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 pt-16 md:pt-20 pb-24 md:pb-28 border-t border-white/[0.05]">
        <h2 className="text-4xl md:text-6xl font-display font-black tracking-tight mb-12">What I Work With</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { category: "Languages",  items: ["Python", "TypeScript", "JavaScript", "SQL", "Dart"] },
            { category: "Frameworks", items: ["React", "Next.js", "Flutter", "Node.js", "FastAPI"] },
            { category: "Data & AI",  items: ["PostgreSQL", "MySQL", "RAG", "LLM APIs", "Alembic"] },
            { category: "Tools",      items: ["Docker", "Figma", "Git", "Vite", "Tailwind CSS"] },
          ].map((cat) => (
            <div key={cat.category}>
              <h3 className="font-semibold mb-3">{cat.category}</h3>
              <ul className="space-y-2">
                {cat.items.map((item) => <li key={item} className="text-white/70">{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
};

// ── BEYOND THE CODE: WEB AUDIO ENGINE ──
let _audioCtx: AudioContext | null = null;
function getAudioCtx(): AudioContext {
  if (!_audioCtx) _audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  if (_audioCtx.state === "suspended") _audioCtx.resume();
  return _audioCtx;
}
function playSynthTone(freq: number, type: OscillatorType = "sine", duration = 0.4, vol = 0.15) {
  try {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + duration);
  } catch (e) {}
}
function playKick() {
  try {
    const ctx = getAudioCtx(); const osc = ctx.createOscillator(); const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.frequency.setValueAtTime(120, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
    gain.gain.setValueAtTime(0.4, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.start(); osc.stop(ctx.currentTime + 0.25);
  } catch (e) {}
}
function playSnare() {
  try {
    const ctx = getAudioCtx(); const osc = ctx.createOscillator(); const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = "triangle";
    osc.frequency.setValueAtTime(180, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.25, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    osc.start(); osc.stop(ctx.currentTime + 0.15);
  } catch (e) {}
}
function playHiHat() {
  try {
    const ctx = getAudioCtx(); const osc = ctx.createOscillator(); const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = "sawtooth"; osc.frequency.setValueAtTime(9000, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
    osc.start(); osc.stop(ctx.currentTime + 0.08);
  } catch (e) {}
}
function playClap() {
  try {
    const ctx = getAudioCtx(); const osc = ctx.createOscillator(); const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = "triangle"; osc.frequency.setValueAtTime(1200, ctx.currentTime);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
    osc.start(); osc.stop(ctx.currentTime + 0.18);
  } catch (e) {}
}

// ── BEYOND THE CODE DATA ──
const CINEMA_DATA = [
  { id:"titanic", title:"Titanic", type:"Movie", year:"1997", rating:10, director:"James Cameron", emoji:"🚢",
    synopsis:"An epic romance set against the ill-fated maiden voyage of the RMS Titanic. Two souls from opposite worlds find each other and forge a love that the ocean cannot extinguish.",
    vibe:"A sweeping, weeping ocean ballad. Highlights my deep love for poetic romance and emotional peaks.",
    glowColor:"#38bdf8", chordNotes:[523.25,587.33,659.25,783.99,880], soundName:"My Heart Will Go On · 8D", image:"",
    tracks:[{ name:"My Heart Will Go On · 8D", url:"https://res.cloudinary.com/dimixdrfu/video/upload/v1780698970/8D_SOUNDS_Titanic_Theme_Song_My_Heart_Will_Go_On_Celine_Dion_8D.m4a_zybx9v.mp4" }] },
  { id:"got", title:"Game of Thrones", type:"TV Show", year:"2011–2019", rating:9.5, director:"George R.R. Martin", emoji:"🐉",
    synopsis:"Nine noble families fight for control of Westeros in a massive tapestry of statecraft, dynastic loyalty, and dragons. The show that redefined what television could be.",
    vibe:"A dense, medieval minor-key power struggle to fuel epic storytelling adrenaline.",
    glowColor:"#ef4444", chordNotes:[110,164.81,196,220,261.63], soundName:"Main Title · Opening Credits",
    image:"https://res.cloudinary.com/dimixdrfu/image/upload/v1780698959/GOT_oiugjq.jpg",
    tracks:[{ name:"Main Title · Opening Credits", url:"https://res.cloudinary.com/dimixdrfu/video/upload/v1783910896/GameofThrones_-_Opening_Credits.mp3_ly2f8n.mp4" }] },
  { id:"bridgerton", title:"Bridgerton", type:"TV Show", year:"2020–", rating:9.2, director:"Shonda Rhimes", emoji:"💌",
    synopsis:"Witty Regency-era romance, visual splendor, and contemporary pop hits reimagined as beautiful classical string quartets. Romantic suspense at its absolute peak.",
    vibe:"Florid chamber music paired with heart-racing romantic balls and stolen glances.",
    glowColor:"#f472b6", chordNotes:[349.23,440,523.25,698.46,783.99], soundName:"Regency String Quartet",
    image:"https://res.cloudinary.com/dimixdrfu/image/upload/v1780698958/Bridgerton_cexpd1.jpg", tracks:[] as {name:string;url:string}[] },
  { id:"lucifer", title:"Lucifer", type:"TV Show", year:"2016–2021", rating:9.4, director:"Tom Kapinos", emoji:"😈",
    synopsis:"Bored as the Lord of Hell, Lucifer Morningstar abandons his throne for Los Angeles — and ends up solving crimes with a detective while questioning his own soul.",
    vibe:"Jazzy, witty dark redemption comedy with piano solos and devilishly charming drama.",
    glowColor:"#a855f7", chordNotes:[130.81,155.56,196,233.08,293.66], soundName:"Morningstar Piano Jazz", image:"", tracks:[] as {name:string;url:string}[] },
  { id:"atla", title:"Avatar: The Last Airbender", type:"Nickelodeon Classic", year:"2005–2008", rating:10, director:"DiMartino & Konietzko", emoji:"🌊",
    synopsis:"Young Aang, the last Airbender, must master all four elements to restore balance to a war-torn world. The absolute masterpiece of animated storytelling.",
    vibe:"Rich cultural philosophy, flawless character arcs, and deep elemental bending aesthetics.",
    glowColor:"#22d3ee", chordNotes:[293.66,349.23,392,440,523.25,587.33], soundName:"The Avatar's Theme · OST",
    image:"https://res.cloudinary.com/dimixdrfu/image/upload/v1780698960/ATLA_2_ynb15x.jpg",
    tracks:[
      { name:"The Avatar's Theme · OST", url:"https://res.cloudinary.com/dimixdrfu/video/upload/v1780698972/Avatar_Theme_Song_OST_Avatar_The_Last_Airbender_The_Tra_1.mp3_is7aaw.mp3" },
      { name:"The Avatar's Love", url:"https://res.cloudinary.com/dimixdrfu/video/upload/v1783911366/The_Last_Airbender_The_Avatar_s_Love.mp3_gwr4oh.mp3" },
    ] },
];

// Ambient particles per title — each screening gets its own weather
const CINEMA_PARTICLES: Record<string, string[]> = {
  titanic:    ["🌊", "❄️", "💙", "✨", "🌊", "❄️"],
  got:        ["🔥", "❄️", "⚔️", "🐉", "✨", "🔥"],
  bridgerton: ["🌸", "💌", "🎻", "🌷", "✨", "🩰"],
  lucifer:    ["🎹", "🌙", "😈", "🍷", "✨", "🎷"],
  atla:       ["🌊", "🔥", "🌪️", "🪨", "✨", "🍃"],
};

const BOOK_DATA = [
  { title:"Pride and Prejudice", author:"Jane Austen", genre:"Romance", quote:"You must allow me to tell you how ardently I admire and love you.", vibe:"Regency ballrooms, witty romantic tension, and long letters detailing emotional truth.", color:"#f9a8d4" },
  { title:"Jane Eyre", author:"Charlotte Brontë", genre:"Romance", quote:"I am no bird; and no net ensnares me; I am a free human being with an independent will.", vibe:"Dark Gothic moors, soul-level loyalty, and beautiful romantic agency.", color:"#fca5a5" },
  { title:"Wuthering Heights", author:"Emily Brontë", genre:"Romance", quote:"Whatever our souls are made of, his and mine are the same.", vibe:"Haunting storm-swept wilderness, raw unfiltered passion, and eternal poetic devotion.", color:"#c4b5fd" },
  { title:"Sense and Sensibility", author:"Jane Austen", genre:"Romance", quote:"To wish was to hope, and to hope was to expect.", vibe:"Quiet sisterhood, secret longings, and finding the perfect balance of logic and heart.", color:"#fdba74" },
  { title:"Ways of Seeing", author:"John Berger", genre:"Art Philosophy", quote:"The relation between what we see and what we know is never settled.", vibe:"Deconstructing visual culture, how the gaze translates power, and the soul of an image.", color:"#fde68a" },
  { title:"Point and Line to Plane", author:"Wassily Kandinsky", genre:"Art Philosophy", quote:"The geometric line is an invisible thing. It is the track made by the moving point.", vibe:"Synesthetic synthesis where abstract elements match musical strings and geometry becomes art.", color:"#bbf7d0" },
  { title:"Aesthetic Concepts", author:"Frank Sibley", genre:"Art Philosophy", quote:"Aesthetic properties cannot be described by mechanical rules — they must be felt.", vibe:"Philosophical definitions of elegance, grace, and harmony beyond code logic.", color:"#ddd6fe" },
  { title:"The Invisible Dragon", author:"Dave Hickey", genre:"Art Philosophy", quote:"Beauty is the agency of our desire — the absolute visual rhetoric that moves us.", vibe:"Reimagining raw elegance and why beautiful design is a moral good for humans.", color:"#bfdbfe" },
];

const TRAVEL_DATA = [
  { id:"accra", title:"Accra", country:"Ghana", emoji:"🌆", status:"visited" as const, tagline:"Vibrant Core & Digital Base", vibe:"Accelerated sprints, shoreline breezes, spicy kelewele chats, and endless coffee.", post:"My essential playing field. Building software systems and learning to thrive in Ghana's relentless, beautiful capital." },
  { id:"ashesi", title:"Ashesi / Berekuso", country:"Ghana", emoji:"🌿", status:"visited" as const, tagline:"The Hillside Lab", vibe:"Intellectual ambition, green valleys, deep collaboration, absolute integrity.", post:"Academic home and intelligence greenhouse. Surrounded by lush mist valleys and brilliant peers — where my architectures are conceived." },
  { id:"st_roses", title:"Akwatia (St. Rose's)", country:"Ghana", emoji:"🎨", status:"visited" as const, tagline:"Creative Roots", vibe:"Quiet art rooms, scent of paper and pigments, soft afternoon rain.", post:"Where my foundations were formed. Best Student in Creative Arts (2021). Sketching charcoal and painting canvas before it mutated into web layouts." },
  { id:"japan", title:"Kyoto & Tokyo", country:"Japan", emoji:"⛩️", status:"dreaming" as const, tagline:"East Asian Sanctuary", vibe:"Cherry blossom petals, cyber-mono train sounds, ancient tea philosophy, futuristic arcades.", post:"Witness the ultimate contrast — serene ancient Shinto shrines and bamboo forests alongside the high-voltage neon arcades of Tokyo." },
  { id:"ho", title:"Ho, Volta Region", country:"Ghana", emoji:"⛰️", status:"dreaming" as const, tagline:"Lush Highlands & Cascades", vibe:"Volcanic clay warmth, cool mist cascades, birds singing in high canopies.", post:"Trek along Mount Afadjato, feel the cascading spray of green waterfalls, and breathe the high-altitude forest air." },
  { id:"kumasi", title:"Kumasi", country:"Ghana", emoji:"🏛️", status:"dreaming" as const, tagline:"Garden Imperial Kingdom", vibe:"Imperial trumpet fanfares, gold ornaments, complex kente geometric algorithms.", post:"Absorb the deep royal heritage of the Ashanti Empire. Watch kente weavers manually set gold and sapphire loops on historic looms." },
  { id:"tamale", title:"Tamale", country:"Ghana", emoji:"🌅", status:"dreaming" as const, tagline:"Northern Red Earth", vibe:"Warm dry winds, deep calabash drums, earthy terracotta hues, majestic baobab shelters.", post:"Wander clay savannah architectures, leathercraft guilds, and shea butter workshops at sunset." },
];

const TRAVEL_COORDS: Record<string, string> = {
  accra:    "5.6037° N · 0.1870° W",
  ashesi:   "5.7597° N · 0.2210° W",
  st_roses: "6.2333° N · 0.8000° W",
  japan:    "35.011° N · 135.768° E",
  ho:       "6.6110° N · 0.4710° E",
  kumasi:   "6.6885° N · 1.6244° W",
  tamale:   "9.4008° N · 0.8393° W",
};

const LANG_DATA = [
  { lang:"Japanese", flag:"🇯🇵", color:"#ef4444", accent:"ja-JP", phrases:[
    { phrase:"夢は毎晩コードになる。", roman:"Yume wa maiban kōdo ni naru", meaning:"My dreams become code every night." },
    { phrase:"忘れられた人のために作る。", roman:"Wasurerareta hito no tame ni tsukuru", meaning:"I build for the people the system forgot." },
    { phrase:"美は機能の魂です。", roman:"Bi wa kinō no tamashii desu", meaning:"Beauty is the soul of function — how I design everything." },
    { phrase:"アクラから世界へ。", roman:"Akura kara sekai e", meaning:"From Accra to the world." },
  ]},
  { lang:"Spanish", flag:"🇪🇸", color:"#f97316", accent:"es-ES", phrases:[
    { phrase:"Construyo sueños en código.", roman:"Kon-strú-yo swé-nyos en kó-di-go", meaning:"I build dreams into code." },
    { phrase:"Creo para los que el sistema olvidó.", roman:"Kré-o pa-ra los ke el sis-té-ma ol-vi-dó", meaning:"I create for those the system forgot." },
    { phrase:"La belleza es mi manera de pensar.", roman:"La be-yé-sa es mi ma-né-ra de pen-sár", meaning:"Beauty is my way of thinking." },
    { phrase:"De Accra para el mundo.", roman:"De Á-kra pa-ra el mún-do", meaning:"From Accra, for the world." },
  ]},
  { lang:"French", flag:"🇫🇷", color:"#3b82f6", accent:"fr-FR", phrases:[
    { phrase:"Je transforme mes rêves en code.", roman:"Zhuh trans-fórm may rev on kod", meaning:"I turn my dreams into code." },
    { phrase:"Je crée pour ceux que le système a oubliés.", roman:"Zhuh kray poor suh kuh luh sis-tém ah oo-blee-yay", meaning:"I create for those the system forgot." },
    { phrase:"La beauté est ma langue maternelle.", roman:"La bo-tay eh ma long ma-ter-nél", meaning:"Beauty is my mother tongue." },
    { phrase:"D'Accra au monde entier.", roman:"Da-krá o mond on-tyáy", meaning:"From Accra to the whole world." },
  ]},
];

const PIANO_KEY_DATA = [
  { label:"C4",  note:"C",  freq:261.63, isBlack:false },
  { label:"C#4", note:"C#", freq:277.18, isBlack:true  },
  { label:"D4",  note:"D",  freq:293.66, isBlack:false },
  { label:"D#4", note:"D#", freq:311.13, isBlack:true  },
  { label:"E4",  note:"E",  freq:329.63, isBlack:false },
  { label:"F4",  note:"F",  freq:349.23, isBlack:false },
  { label:"F#4", note:"F#", freq:369.99, isBlack:true  },
  { label:"G4",  note:"G",  freq:392.00, isBlack:false },
  { label:"G#4", note:"G#", freq:415.30, isBlack:true  },
  { label:"A4",  note:"A",  freq:440.00, isBlack:false },
  { label:"A#4", note:"A#", freq:466.16, isBlack:true  },
  { label:"B4",  note:"B",  freq:493.88, isBlack:false },
  { label:"C5",  note:"C+", freq:523.25, isBlack:false },
];

const DRUM_PAD_DATA = [
  { id:"KICK",   label:"KICK",   emoji:"💥", color:"#ef4444", fn: playKick },
  { id:"SNARE",  label:"SNARE",  emoji:"🥁", color:"#f97316", fn: playSnare },
  { id:"HI-HAT", label:"HI-HAT", emoji:"⚡", color:"#eab308", fn: playHiHat },
  { id:"CLAP",   label:"CLAP",   emoji:"👏", color:"#22c55e", fn: playClap },
  { id:"TOM",    label:"TOM",    emoji:"🎵", color:"#3b82f6", fn: () => playSynthTone(180,"triangle",0.2,0.15) },
  { id:"CRASH",  label:"CRASH",  emoji:"✨", color:"#a855f7", fn: () => playSynthTone(5000,"sawtooth",0.1,0.05) },
];

const BEYOND_WORDS = [
  { label: "movie marathoner", color: "#f43f5e" },
  { label: "bookworm",         color: "#f59e0b" },
  { label: "pianist",          color: "#818cf8" },
  { label: "drummer",          color: "#f97316" },
  { label: "artist",           color: "#f472b6" },
  { label: "wanderer",         color: "#10b981" },
  { label: "gamer",            color: "#22d3ee" },
  { label: "dreamer",          color: "#a855f7" },
];

const BEYOND_TICKER = [
  { emoji: "🎬", label: "Cinema",       color: "#f43f5e" },
  { emoji: "📚", label: "Classic Lit",  color: "#f59e0b" },
  { emoji: "🎹", label: "Piano",        color: "#818cf8" },
  { emoji: "🥁", label: "Highlife",     color: "#f97316" },
  { emoji: "✏️", label: "Charcoal Art", color: "#f472b6" },
  { emoji: "🌍", label: "Wanderlust",   color: "#10b981" },
  { emoji: "🗣️", label: "3 Languages",  color: "#34d399" },
  { emoji: "🎮", label: "Arcade",       color: "#22d3ee" },
  { emoji: "😴", label: "Deep Sleep",   color: "#a855f7" },
  { emoji: "💚", label: "Service",      color: "#22c55e" },
  { emoji: "🌊", label: "ATLA",         color: "#38bdf8" },
  { emoji: "🎌", label: "Japan Dream",  color: "#ef4444" },
];

const BEYOND_TABS = [
  { id:"cinema",       label:"Cinema & ATLA",        desc:"Titanic · GoT · Bridgerton",   icon: Film          },
  { id:"shelf",        label:"Reading Shelf",         desc:"Romance & Art Philosophy",     icon: BookOpen      },
  { id:"synesthesia",  label:"Synesthesia Deck",      desc:"Piano · Drums · Sound",        icon: Music         },
  { id:"adventures",   label:"Wanderlust & Languages",desc:"Travel · Japanese · Spanish",  icon: Globe         },
  { id:"arcade",       label:"Arcade & Sleep",        desc:"Game · Frequencies",           icon: Gamepad2      },
  { id:"volunteering", label:"Heart of Service",      desc:"Hiech · Wellness Wednesday",   icon: HeartHandshake},
] as const;
type BeyondTab = typeof BEYOND_TABS[number]["id"];

const BeyondTheCode = () => {
  const [activeTab, setActiveTab] = useState<BeyondTab>("cinema");
  const [activeCinema, setActiveCinema] = useState("titanic");
  const [selectedBook, setSelectedBook] = useState<number | null>(null);
  const [activeLang, setActiveLang] = useState(0);
  const [activePhraseIdx, setActivePhraseIdx] = useState(0);
  const [activePianoKey, setActivePianoKey] = useState<string | null>(null);
  const [activePianoLoop, setActivePianoLoop] = useState<string | null>(null);
  const [activeDrumPad, setActiveDrumPad] = useState<string | null>(null);
  const [activeDrumLoop, setActiveDrumLoop] = useState<string | null>(null);
  const [drumRipples, setDrumRipples] = useState<{id:number;pad:string}[]>([]);
  const [selectedPin, setSelectedPin] = useState(TRAVEL_DATA[0]);
  const [arcadeMode, setArcadeMode] = useState<"game"|"sleep">("game");
  const [wordIdx, setWordIdx] = useState(0);
  const [themePlaying, setThemePlaying] = useState(false);
  const [trackIdx, setTrackIdx] = useState(0);
  const themeTimer = useRef<any>(null);
  const cinemaAudioRef = useRef<HTMLAudioElement | null>(null);
  const [cinemaImgErr, setCinemaImgErr] = useState<Record<string, boolean>>({});
  const [gameStarted, setGameStarted] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [playerPos, setPlayerPos] = useState(50);
  const [fallingItems, setFallingItems] = useState<{id:number;x:number;y:number;type:string}[]>([]);
  const [activeSleepFreq, setActiveSleepFreq] = useState<number|null>(null);

  const pianoRefs = useRef<any[]>([]);
  const drumIntervalRef = useRef<any>(null);
  const rippleIdRef = useRef(0);
  const gameAreaRef = useRef<HTMLDivElement>(null);
  const sleepOscRef = useRef<OscillatorNode|null>(null);
  const sleepGainRef = useRef<GainNode|null>(null);

  const clearSequences = () => {
    pianoRefs.current.forEach(clearTimeout);
    pianoRefs.current = [];
    if (drumIntervalRef.current) { clearInterval(drumIntervalRef.current); drumIntervalRef.current = null; }
    setActivePianoLoop(null); setActiveDrumLoop(null);
    setActivePianoKey(null); setActiveDrumPad(null);
  };

  useEffect(() => { clearSequences(); stopSleepFreq(); setGameStarted(false); }, [activeTab]);

  // Cycle the identity word in the header
  useEffect(() => {
    const h = setInterval(() => setWordIdx(w => (w + 1) % BEYOND_WORDS.length), 2200);
    return () => clearInterval(h);
  }, []);

  // Piano keyboard shortcuts
  useEffect(() => {
    const MAP: Record<string,number> = { a:261.63,w:277.18,s:293.66,e:311.13,d:329.63,f:349.23,t:369.99,g:392,y:415.3,h:440,u:466.16,j:493.88,k:523.25 };
    const LMAP: Record<string,string> = { a:"C4",w:"C#4",s:"D4",e:"D#4",d:"E4",f:"F4",t:"F#4",g:"G4",y:"G#4",h:"A4",u:"A#4",j:"B4",k:"C5" };
    const down = (e: KeyboardEvent) => {
      if (activeTab !== "synesthesia" || e.repeat) return;
      const freq = MAP[e.key]; if (!freq) return;
      setActivePianoKey(LMAP[e.key]);
      playSynthTone(freq, "sine", 0.5, 0.18);
    };
    const up = (e: KeyboardEvent) => {
      if (activeTab !== "synesthesia") return;
      if (MAP[e.key]) setActivePianoKey(null);
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, [activeTab]);

  const triggerPianoSequence = (type: "titanic"|"got") => {
    clearSequences();
    if (activePianoLoop === type) return;
    setActivePianoLoop(type);
    const notes = type === "titanic"
      ? [{l:"C4",f:261.63,d:0},{l:"D4",f:293.66,d:250},{l:"E4",f:329.63,d:500},{l:"G4",f:392,d:750},{l:"E4",f:329.63,d:1000},{l:"D4",f:293.66,d:1250},{l:"C4",f:261.63,d:1500},{l:"E4",f:329.63,d:1750}]
      : [{l:"C4",f:261.63,d:0},{l:"F4",f:349.23,d:300},{l:"G#4",f:415.3,d:450},{l:"A4",f:440,d:600},{l:"G4",f:392,d:900},{l:"F4",f:349.23,d:1200},{l:"E4",f:329.63,d:1500}];
    notes.forEach(n => {
      const h = setTimeout(() => { setActivePianoKey(n.l); playSynthTone(n.f,"sine",0.55,0.16); setTimeout(() => setActivePianoKey(p => p===n.l?null:p), 200); }, n.d);
      pianoRefs.current.push(h);
    });
    const end = setTimeout(() => setActivePianoLoop(null), notes[notes.length-1].d + 400);
    pianoRefs.current.push(end);
  };

  const triggerDrumSequence = (type: "highlife"|"afrobeats") => {
    clearSequences();
    if (activeDrumLoop === type) return;
    setActiveDrumLoop(type);
    let step = 0;
    const interval = type === "highlife" ? 250 : 200;
    const tick = () => {
      if (type === "highlife") {
        if (step%4===0||step%4===3) { setActiveDrumPad("KICK"); playKick(); }
        else if (step%2===1) { setActiveDrumPad("HI-HAT"); playHiHat(); }
        if (step%4===2) { setActiveDrumPad("SNARE"); playSnare(); }
      } else {
        if (step%8===0||step%8===5) { setActiveDrumPad("KICK"); playKick(); }
        else if (step%8===2||step%8===6) { setActiveDrumPad("CLAP"); playClap(); }
        else { setActiveDrumPad("HI-HAT"); playHiHat(); }
      }
      const r = setTimeout(() => setActiveDrumPad(null), 90);
      pianoRefs.current.push(r);
      step = (step+1)%16;
    };
    tick(); drumIntervalRef.current = setInterval(tick, interval);
  };

  const hitDrum = (pad: typeof DRUM_PAD_DATA[number]) => {
    pad.fn();
    setActiveDrumPad(pad.id);
    const id = rippleIdRef.current++;
    setDrumRipples(p => [...p, {id, pad:pad.id}]);
    setTimeout(() => setActiveDrumPad(null), 150);
    setTimeout(() => setDrumRipples(p => p.filter(r => r.id !== id)), 500);
  };

  const playCinemaTheme = (chords: number[], type: OscillatorType = "sine") => {
    chords.forEach((f,i) => setTimeout(() => playSynthTone(f, type, 0.7, 0.12), i*250));
  };

  const speakPhrase = (phrase: string, accent: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(phrase);
      u.lang = accent; u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }
  };

  const stopSleepFreq = () => {
    if (sleepOscRef.current) { try { sleepOscRef.current.stop(); sleepOscRef.current.disconnect(); } catch(e){} sleepOscRef.current = null; }
    setActiveSleepFreq(null);
  };

  const toggleSleepFreq = (freq: number, type: OscillatorType) => {
    if (activeSleepFreq === freq) { stopSleepFreq(); return; }
    stopSleepFreq();
    try {
      const ctx = getAudioCtx();
      const osc = ctx.createOscillator(); const gain = ctx.createGain();
      osc.type = type; osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 1.2);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start();
      sleepOscRef.current = osc; sleepGainRef.current = gain;
      setActiveSleepFreq(freq);
    } catch(e) {}
  };

  // Game loop
  useEffect(() => {
    let raf: number; let spawnTimer: number;
    const tick = () => {
      setFallingItems(prev => {
        let missed = false;
        const next = prev.map(it => ({...it, y: it.y+2.5})).filter(it => {
          if (it.y >= 88) {
            if (Math.abs(it.x - playerPos) < 12) {
              setScore(s => { const n = s+10; setHighScore(h => Math.max(h,n)); return n; });
              setStreak(s => s+1);
              playSynthTone([261.63,329.63,392,523.25,659.25][Math.floor(Math.random()*5)],"sine",0.2,0.08);
              return false;
            }
          }
          if (it.y > 102) { missed = true; return false; }
          return true;
        });
        if (missed) { setStreak(0); playSynthTone(110,"triangle",0.15,0.1); }
        return next;
      });
      raf = requestAnimationFrame(tick);
    };
    if (gameStarted) {
      raf = requestAnimationFrame(tick);
      spawnTimer = window.setInterval(() => {
        setFallingItems(p => [...p, {id: Date.now()+Math.random(), x: Math.random()*80+10, y:0, type:["🎨","🎹","🥁","📚","🌍","🎮","✏️","🎬"][Math.floor(Math.random()*8)]}]);
      }, 1200);
    }
    return () => { cancelAnimationFrame(raf); clearInterval(spawnTimer); };
  }, [gameStarted, playerPos]);

  const cinema = CINEMA_DATA.find(c => c.id === activeCinema) || CINEMA_DATA[0];
  const cinemaHasImg = !!cinema.image && !cinemaImgErr[cinema.id];
  const lang = LANG_DATA[activeLang];

  const stopCinemaAudio = () => {
    if (cinemaAudioRef.current) {
      cinemaAudioRef.current.pause();
      cinemaAudioRef.current = null;
    }
    if (themeTimer.current) clearTimeout(themeTimer.current);
    setThemePlaying(false);
  };

  const playTrack = (i: number) => {
    const t = cinema.tracks?.[i];
    if (!t) return;
    // Clicking the already-playing track pauses it
    if (themePlaying && i === trackIdx) { stopCinemaAudio(); return; }
    stopCinemaAudio();
    setTrackIdx(i);
    const a = new Audio(t.url);
    a.volume = 0.55;
    a.onended = () => setThemePlaying(false);
    a.play().then(() => setThemePlaying(true)).catch(() => setThemePlaying(false));
    cinemaAudioRef.current = a;
  };

  const playTheme = () => {
    // Real soundtrack(s) available → play the selected track
    if (cinema.tracks && cinema.tracks.length) { playTrack(trackIdx); return; }
    // Fallback — synth chord signature
    playCinemaTheme(cinema.chordNotes, cinema.id === "got" ? "triangle" : cinema.id === "lucifer" ? "sawtooth" : "sine");
    setThemePlaying(true);
    if (themeTimer.current) clearTimeout(themeTimer.current);
    themeTimer.current = setTimeout(() => setThemePlaying(false), cinema.chordNotes.length * 250 + 700);
  };

  // Stop any playing theme when switching titles or tabs, and on unmount
  useEffect(() => { stopCinemaAudio(); setTrackIdx(0); }, [activeCinema, activeTab]);
  useEffect(() => () => stopCinemaAudio(), []);

  return (
    <PageTransition>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 pt-36 md:pt-44 pb-16 md:pb-24 relative">

        {/* Ambient floating orbs behind header */}
        <div className="absolute top-0 left-0 right-0 h-[560px] pointer-events-none overflow-hidden">
          <motion.div
            animate={{ y: [0, -34, 0], x: [0, 26, 0] }}
            transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-24 right-[8%] w-80 h-80 rounded-full blur-[110px]"
            style={{ background: "rgba(244,63,94,0.10)" }} />
          <motion.div
            animate={{ y: [0, 28, 0], x: [0, -30, 0] }}
            transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-48 left-[28%] w-96 h-96 rounded-full blur-[120px]"
            style={{ background: "rgba(129,140,248,0.10)" }} />
          <motion.div
            animate={{ y: [0, -22, 0], x: [0, 18, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 left-[2%] w-72 h-72 rounded-full blur-[100px]"
            style={{ background: "rgba(168,85,247,0.09)" }} />
        </div>

        {/* Header */}
        <motion.section initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.8}} className="mb-14 space-y-6 relative">
          <div className="flex items-center gap-4 opacity-40">
            <span className="w-12 h-[1px] bg-white" />
            <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Extracurricular Playgrounds</span>
          </div>
          <h1 className="text-6xl md:text-9xl font-display font-black tracking-tight leading-none">
            Beyond <br />
            <span className="text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.22)]">The Code.</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/50 font-light max-w-3xl leading-relaxed">
            Developer by day.{" "}
            <span className="inline-flex overflow-hidden align-bottom">
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIdx}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="italic font-display font-bold whitespace-nowrap"
                  style={{ color: BEYOND_WORDS[wordIdx].color }}>
                  {BEYOND_WORDS[wordIdx].label}
                </motion.span>
              </AnimatePresence>
            </span>{" "}
            — <span className="text-white italic">always.</span>
          </p>
        </motion.section>

        {/* Interests ticker */}
        <div className="overflow-hidden py-5 border-y border-white/5 mb-16 relative">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
            className="flex gap-12 whitespace-nowrap w-max">
            {[...BEYOND_TICKER, ...BEYOND_TICKER].map((it, i) => (
              <span key={i} className="flex items-center gap-3 text-sm font-display font-bold uppercase tracking-[0.2em]">
                <span className="text-lg">{it.emoji}</span>
                <span style={{ color: it.color + "88" }}>{it.label}</span>
                <span className="text-white/10 ml-6">·</span>
              </span>
            ))}
          </motion.div>
        </div>

        {/* Tab Layout */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Nav */}
          <div className="lg:col-span-3 lg:sticky lg:top-36 space-y-1 z-40 p-2">
            <p className="text-[9px] font-bold uppercase tracking-[0.3em] opacity-30 px-3 mb-4">Interactive Hubs</p>
            {BEYOND_TABS.map((tab, ti) => {
              const active = activeTab === tab.id;
              const TAB_COLORS = ["#f43f5e","#f59e0b","#818cf8","#10b981","#22d3ee","#a855f7"];
              const tc = TAB_COLORS[ti];
              return (
                <motion.button key={tab.id} onClick={() => { setActiveTab(tab.id); playSynthTone(220,"sine",0.12,0.04); }}
                  whileHover={{ x: 6 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="w-full text-left p-4 rounded-2xl flex items-center gap-3 relative overflow-hidden"
                  style={{
                    background: active ? tc+"18" : "transparent",
                    borderLeft: active ? `3px solid ${tc}` : "3px solid transparent",
                  }}>
                  {active && <motion.div layoutId="tab-bg-glow" className="absolute inset-0 rounded-2xl pointer-events-none" style={{background:`radial-gradient(ellipse at 0% 50%, ${tc}22, transparent 70%)`}} />}
                  <div className="p-2 rounded-xl shrink-0 relative z-10"
                    style={{background: active ? tc+"25" : "rgba(255,255,255,0.04)", color: active ? tc : "rgba(255,255,255,0.25)"}}>
                    <tab.icon size={14} />
                  </div>
                  <div className="relative z-10">
                    <p className="text-[11px] uppercase tracking-wider font-black leading-none" style={{color: active ? tc : "rgba(255,255,255,0.45)"}}>{tab.label}</p>
                    <p className="text-[9px] mt-1 opacity-35 font-mono">{tab.desc}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right Panel */}
          <div className="lg:col-span-9 min-h-[640px] border border-white/[0.05] rounded-[3rem] relative overflow-hidden" style={{background:"rgba(6,6,10,0.6)"}}>

            {/* Dynamic ambient glow per tab */}
            <AnimatePresence>
              {activeTab==="cinema"       && <motion.div key="bg-c" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.6}} className="absolute inset-0 pointer-events-none" style={{background:`radial-gradient(ellipse at 70% 30%, ${cinema.glowColor}20, transparent 60%)`}} />}
              {activeTab==="shelf"        && <motion.div key="bg-s" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.6}} className="absolute inset-0 pointer-events-none" style={{background:"radial-gradient(ellipse at 30% 70%, #f59e0b18, transparent 60%)"}} />}
              {activeTab==="synesthesia"  && <motion.div key="bg-sy" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.6}} className="absolute inset-0 pointer-events-none" style={{background:"radial-gradient(ellipse at 50% 40%, #818cf822, transparent 60%)"}} />}
              {activeTab==="adventures"   && <motion.div key="bg-a" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.6}} className="absolute inset-0 pointer-events-none" style={{background:"radial-gradient(ellipse at 30% 30%, #10b98118, transparent 60%)"}} />}
              {activeTab==="arcade"       && <motion.div key="bg-ar" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.6}} className="absolute inset-0 pointer-events-none" style={{background:"radial-gradient(ellipse at 50% 80%, #22d3ee15, transparent 60%)"}} />}
              {activeTab==="volunteering" && <motion.div key="bg-v" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.6}} className="absolute inset-0 pointer-events-none" style={{background:"radial-gradient(ellipse at 70% 50%, #a855f715, transparent 60%)"}} />}
            </AnimatePresence>

            <div className="relative z-10 p-6 md:p-9">
            <AnimatePresence mode="wait">

              {/* ── CINEMA ── */}
              {activeTab === "cinema" && (
                <motion.div key="cinema" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-16}} transition={{duration:0.4}} className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5" style={{color:"#f43f5e"}}><Film size={12}/><span className="text-[9px] font-black uppercase tracking-[0.4em]">Cinematic Tapestries</span></div>
                      <h3 className="text-3xl md:text-4xl font-display font-black tracking-tight">Stories That Echo</h3>
                    </div>
                  </div>

                  {/* ── The screening room ── */}
                  <div className="relative rounded-[1.5rem] overflow-hidden" style={{background:"#030307", border:"1px solid rgba(255,255,255,0.06)"}}>

                    {/* Letterbox — top bar */}
                    <div className="relative z-30 flex items-center justify-between px-5 py-2.5 border-b border-white/[0.04]" style={{background:"#000"}}>
                      <div className="flex items-center gap-2.5">
                        <motion.div animate={{opacity:[1,0.15,1]}} transition={{duration:1.6,repeat:Infinity}}
                          className="w-2 h-2 rounded-full" style={{background:"#ef4444"}} />
                        <span className="font-mono text-[8px] uppercase tracking-[0.45em] text-white/30">Now Screening</span>
                      </div>
                      <span className="font-mono text-[8px] uppercase tracking-[0.45em] text-white/20">ROS CINÉMA</span>
                    </div>

                    <div className="relative grid grid-cols-1 lg:grid-cols-12">

                      {/* The Ledger — numbered tracklist */}
                      <div className="lg:col-span-4 relative z-20 p-4 border-b lg:border-b-0 lg:border-r border-white/[0.05]">
                        <p className="font-mono text-[8px] uppercase tracking-[0.45em] text-white/20 px-3 pt-2 pb-4">The Ledger · 05 Titles</p>
                        <div className="space-y-1">
                          {CINEMA_DATA.map((item, ci) => {
                            const sel = activeCinema === item.id;
                            return (
                              <button key={item.id} onClick={() => { setActiveCinema(item.id); playSynthTone(180+item.rating*30,"sine",0.25,0.07); }}
                                className="w-full text-left px-3 py-3 rounded-xl transition-all duration-300 flex items-center gap-3 relative overflow-hidden group/led"
                                style={{
                                  background: sel ? item.glowColor+"12" : "transparent",
                                  border: `1px solid ${sel ? item.glowColor+"35" : "transparent"}`,
                                }}>
                                {sel && <motion.div layoutId="cinema-active-bar" className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full" style={{background:item.glowColor, boxShadow:`0 0 12px ${item.glowColor}`}} />}
                                <span className="font-mono text-[9px] font-bold tabular-nums shrink-0 w-5"
                                  style={{color: sel ? item.glowColor : "rgba(255,255,255,0.18)"}}>{String(ci+1).padStart(2,"0")}</span>
                                {item.image && !cinemaImgErr[item.id] ? (
                                  <img src={item.image} alt=""
                                    onError={() => setCinemaImgErr(p => ({ ...p, [item.id]: true }))}
                                    className="w-10 h-10 rounded-lg object-cover shrink-0 transition-all duration-300 group-hover/led:scale-110"
                                    style={{opacity: sel ? 1 : 0.55, border:`1px solid ${sel ? item.glowColor+"60" : "rgba(255,255,255,0.1)"}`}} />
                                ) : (
                                  <span className="text-xl shrink-0 transition-transform duration-300 group-hover/led:scale-125">{item.emoji}</span>
                                )}
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs font-black tracking-tight truncate" style={{color: sel ? "#fff" : "rgba(255,255,255,0.45)"}}>{item.title}</p>
                                  <p className="text-[8px] font-mono mt-0.5" style={{color: sel ? item.glowColor : "rgba(255,255,255,0.2)"}}>{item.year} · {item.type}</p>
                                </div>
                                <div className="shrink-0 flex items-center gap-1">
                                  <Star size={9} fill="currentColor" style={{color: sel ? "#fbbf24" : "rgba(255,255,255,0.15)"}}/>
                                  <span className="text-[9px] font-mono font-bold" style={{color: sel?"#fbbf24":"rgba(255,255,255,0.25)"}}>{item.rating}</span>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* The Screen */}
                      <div className="lg:col-span-8 relative overflow-hidden min-h-[540px]">

                        {/* Atmosphere — artwork backdrop (Ken Burns) or colour wash */}
                        <AnimatePresence mode="wait">
                          <motion.div key={cinema.id+"-bg"} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.9}}
                            className="absolute inset-0 pointer-events-none overflow-hidden">
                            {cinemaHasImg && (
                              <>
                                <motion.img
                                  src={cinema.image} alt="" aria-hidden
                                  onError={() => setCinemaImgErr(p => ({ ...p, [cinema.id]: true }))}
                                  animate={{ scale: [1, 1.09] }}
                                  transition={{ duration: 24, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
                                  className="absolute inset-0 w-full h-full object-cover"
                                  style={{ opacity: 0.55 }} />
                                {/* Scrims — keep the text readable over the art */}
                                <div className="absolute inset-0" style={{background:"linear-gradient(to right, rgba(3,3,7,0.93) 0%, rgba(3,3,7,0.6) 45%, rgba(3,3,7,0.25) 100%)"}} />
                                <div className="absolute inset-0" style={{background:"linear-gradient(to top, rgba(3,3,7,0.95) 0%, rgba(3,3,7,0.3) 40%, transparent 65%)"}} />
                              </>
                            )}
                            <div className="absolute inset-0" style={{background:`radial-gradient(ellipse 75% 60% at 70% 25%, ${cinema.glowColor}${cinemaHasImg ? "14" : "26"}, transparent 65%)`}} />
                            <div className="absolute inset-0" style={{background:`radial-gradient(ellipse 55% 45% at 20% 85%, ${cinema.glowColor}${cinemaHasImg ? "0a" : "14"}, transparent 60%)`}} />
                          </motion.div>
                        </AnimatePresence>

                        {/* Weather — floating particles unique to the title */}
                        <div key={cinema.id+"-particles"} className="absolute inset-0 pointer-events-none overflow-hidden">
                          {(CINEMA_PARTICLES[cinema.id] || []).map((pt, i) => (
                            <motion.span key={cinema.id+i}
                              initial={{ y: 60, opacity: 0 }}
                              animate={{ y: -560, opacity: [0, 0.5, 0.35, 0], rotate: i % 2 === 0 ? 24 : -24 }}
                              transition={{ duration: 8 + i * 1.4, repeat: Infinity, delay: i * 1.15, ease: "linear" }}
                              className="absolute bottom-0 select-none"
                              style={{ left: `${7 + i * 15}%`, fontSize: `${15 + (i % 3) * 7}px`, filter: "saturate(0.9)" }}>
                              {pt}
                            </motion.span>
                          ))}
                        </div>

                        {/* Film grain + vignette */}
                        <div className="absolute inset-0 opacity-[0.16] mix-blend-overlay pointer-events-none"
                          style={{backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundSize:"128px 128px"}} />
                        <div className="absolute inset-0 pointer-events-none" style={{boxShadow:"inset 0 0 90px rgba(0,0,0,0.75)"}} />

                        {/* Feature content */}
                        <AnimatePresence mode="wait">
                          <motion.div key={cinema.id} initial={{opacity:0, y:14}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-10}} transition={{duration:0.45}}
                            className="relative z-10 p-7 md:p-10 flex flex-col justify-between min-h-[540px]">
                            <div className="space-y-5">

                              {/* Poster (when artwork exists) or emoji with pulsing aura */}
                              {cinemaHasImg ? (
                                <motion.div
                                  initial={{opacity:0, y:16, rotate:-4}} animate={{opacity:1, y:0, rotate:-2}}
                                  transition={{type:"spring", stiffness:180, damping:18}}
                                  whileHover={{rotate:0, scale:1.04}}
                                  className="relative w-36 md:w-44 aspect-[4/5] rounded-xl overflow-hidden inline-block"
                                  style={{
                                    boxShadow:`0 22px 48px rgba(0,0,0,0.65), 0 0 32px ${cinema.glowColor}35`,
                                    border:`1px solid ${cinema.glowColor}45`,
                                  }}>
                                  <img src={cinema.image} alt={cinema.title}
                                    onError={() => setCinemaImgErr(p => ({ ...p, [cinema.id]: true }))}
                                    className="w-full h-full object-cover" />
                                  <div className="absolute inset-0 pointer-events-none" style={{boxShadow:"inset 0 0 34px rgba(0,0,0,0.55)"}} />
                                  <span className="absolute bottom-2 right-2.5 text-xl"
                                    style={{filter:`drop-shadow(0 0 8px ${cinema.glowColor})`}}>{cinema.emoji}</span>
                                </motion.div>
                              ) : (
                                <div className="relative inline-block">
                                  <motion.span initial={{scale:0.4,opacity:0}} animate={{scale:1,opacity:1}} transition={{type:"spring",stiffness:200,damping:14}}
                                    className="text-7xl md:text-8xl block relative z-10"
                                    style={{filter:`drop-shadow(0 0 24px ${cinema.glowColor}70)`}}>{cinema.emoji}</motion.span>
                                  {[0,1].map(i => (
                                    <motion.div key={i}
                                      animate={{scale:[1,1.9], opacity:[0.35,0]}}
                                      transition={{duration:2.6, repeat:Infinity, delay:i*1.3, ease:"easeOut"}}
                                      className="absolute inset-0 rounded-full pointer-events-none"
                                      style={{border:`1px solid ${cinema.glowColor}60`}} />
                                  ))}
                                </div>
                              )}

                              {/* Title + meta chips */}
                              <div>
                                <h2 className="text-3xl md:text-[2.75rem] font-display font-black tracking-tight leading-[1.05] mb-3">{cinema.title}</h2>
                                <div className="flex flex-wrap items-center gap-2">
                                  {[cinema.year, cinema.type, `dir. ${cinema.director}`].map(chip => (
                                    <span key={chip} className="px-3 py-1 rounded-full font-mono text-[8px] uppercase tracking-[0.2em]"
                                      style={{background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.08)", color:"rgba(255,255,255,0.45)"}}>
                                      {chip}
                                    </span>
                                  ))}
                                  <span className="px-3 py-1 rounded-full font-mono text-[8px] uppercase tracking-[0.2em] flex items-center gap-1.5"
                                    style={{background:cinema.glowColor+"14", border:`1px solid ${cinema.glowColor}40`, color:cinema.glowColor}}>
                                    <Star size={8} fill="currentColor" /> {cinema.rating} / 10
                                  </span>
                                </div>
                              </div>

                              <p className="text-sm leading-relaxed font-light max-w-xl" style={{color:"rgba(255,255,255,0.55)"}}>{cinema.synopsis}</p>

                              {/* Why it moves me — glass card */}
                              <div className="rounded-2xl p-5 border backdrop-blur-sm max-w-xl"
                                style={{background:cinema.glowColor+"0c", borderColor:cinema.glowColor+"28"}}>
                                <p className="text-[8px] font-mono uppercase tracking-[0.3em] mb-2" style={{color:cinema.glowColor}}>Why it moves me</p>
                                <p className="text-sm italic leading-relaxed" style={{color:"rgba(255,255,255,0.5)"}}>"{cinema.vibe}"</p>
                              </div>
                            </div>

                            {/* Sound bar — signature + EQ + play */}
                            <div className="mt-7 pt-5 border-t border-white/[0.06] flex items-center justify-between gap-4">
                              <div className="min-w-0">
                                <p className="text-[8px] font-mono uppercase tracking-[0.3em] opacity-25">Acoustic Signature</p>
                                <p className="text-xs font-bold mt-1 truncate" style={{color:cinema.glowColor}}>
                                  {cinema.tracks?.[trackIdx]?.name || cinema.soundName}
                                </p>
                                {cinema.tracks && cinema.tracks.length > 1 && (
                                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                                    {cinema.tracks.map((t, i) => (
                                      <button key={t.name} onClick={() => playTrack(i)}
                                        className="px-2.5 py-1 rounded-full text-[7.5px] font-bold uppercase tracking-[0.15em] border transition-all duration-300"
                                        style={{
                                          borderColor: i === trackIdx ? cinema.glowColor : "rgba(255,255,255,0.12)",
                                          color: i === trackIdx ? cinema.glowColor : "rgba(255,255,255,0.35)",
                                          background: i === trackIdx ? cinema.glowColor + "14" : "transparent",
                                        }}>
                                        {themePlaying && i === trackIdx ? "❚❚ " : "▶ "}{t.name.split("·")[0].trim()}
                                      </button>
                                    ))}
                                  </div>
                                )}
                              </div>
                              <div className="flex items-center gap-4 shrink-0">
                                {/* Equalizer — dances while the theme plays */}
                                <div className="flex items-end gap-[3px] h-7">
                                  {[0,1,2,3,4,5,6].map(i => (
                                    <motion.div key={i}
                                      animate={themePlaying
                                        ? { height: ["22%","95%","40%","78%","28%"] }
                                        : { height: "16%" }}
                                      transition={themePlaying
                                        ? { duration: 0.85, repeat: Infinity, delay: i * 0.11, ease: "easeInOut" }
                                        : { duration: 0.4 }}
                                      className="w-[3px] rounded-full"
                                      style={{background:cinema.glowColor, opacity: themePlaying ? 0.9 : 0.3}} />
                                  ))}
                                </div>
                                {/* Play — glowing projector button */}
                                <motion.button onClick={playTheme}
                                  whileHover={{scale:1.08}} whileTap={{scale:0.94}}
                                  className="relative w-14 h-14 rounded-full flex items-center justify-center shrink-0"
                                  style={{background:cinema.glowColor, color:"#000", boxShadow:`0 0 28px ${cinema.glowColor}55`}}>
                                  {themePlaying && (
                                    <motion.div animate={{scale:[1,1.55], opacity:[0.5,0]}} transition={{duration:1.2,repeat:Infinity,ease:"easeOut"}}
                                      className="absolute inset-0 rounded-full" style={{border:`2px solid ${cinema.glowColor}`}} />
                                  )}
                                  {themePlaying && cinema.tracks?.length
                                    ? <Pause size={18} fill="currentColor" />
                                    : <Play size={18} fill="currentColor" className="translate-x-[1px]" />}
                                </motion.button>
                              </div>
                            </div>
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Letterbox — bottom bar */}
                    <div className="relative z-30 flex items-center justify-between px-5 py-2.5 border-t border-white/[0.04]" style={{background:"#000"}}>
                      <span className="font-mono text-[8px] uppercase tracking-[0.45em] text-white/20">select · hear · feel</span>
                      <span className="font-mono text-[8px] tracking-[0.35em] text-white/30 tabular-nums">
                        {String(CINEMA_DATA.findIndex(c => c.id === cinema.id) + 1).padStart(2,"0")} / {String(CINEMA_DATA.length).padStart(2,"0")}
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* BOOKSHELF */}
              {activeTab === "shelf" && (
                <motion.div key="shelf" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-16}} transition={{duration:0.4}} className="space-y-8">
                  <div>
                    <div className="flex items-center gap-2 mb-2 text-amber-400"><BookOpen size={12}/><span className="text-[9px] font-black uppercase tracking-[0.4em]">Literary Worlds</span></div>
                    <h3 className="text-3xl md:text-4xl font-display font-black tracking-tight">The Reading Shelf</h3>
                    <p className="text-sm mt-2 font-light" style={{color:"rgba(255,255,255,0.4)"}}>Pull a spine from the shelf — the book opens right beside it.</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

                    {/* ── The shelves ── */}
                    <div className="lg:col-span-5 space-y-12">
                      {(["Romance","Art Philosophy"] as const).map(genre => {
                        const gcol = genre === "Romance" ? "#f9a8d4" : "#fde68a";
                        return (
                          <div key={genre}>
                            <div className="flex items-center gap-3 mb-5">
                              <div className="w-2 h-2 rounded-full shrink-0" style={{background:gcol}} />
                              <p className="text-[9px] font-black uppercase tracking-[0.5em] shrink-0" style={{color:gcol}}>
                                {genre === "Romance" ? "Romance — The Classics" : "Visual Art Philosophy"}
                              </p>
                              <div className="h-[1px] flex-1" style={{background:gcol+"1f"}} />
                            </div>

                            {/* Books standing on the shelf */}
                            <div className="flex gap-[7px] items-end px-3">
                              {BOOK_DATA.filter(b => b.genre===genre).map((b, gi) => {
                                const idx = BOOK_DATA.indexOf(b);
                                const open = selectedBook === idx;
                                const h = 148 + (gi % 3) * 15;
                                return (
                                  <motion.button key={b.title}
                                    onClick={() => { setSelectedBook(open ? null : idx); playSynthTone(open ? 300 : 392, "sine", 0.2, 0.05); }}
                                    whileHover={{ y: -10 }}
                                    animate={{ y: open ? -18 : 0, rotate: open ? -4 : 0 }}
                                    transition={{ type: "spring", stiffness: 320, damping: 21 }}
                                    className="relative shrink-0 cursor-pointer rounded-t-[4px] rounded-b-[2px]"
                                    style={{
                                      width: 46, height: h,
                                      background: `linear-gradient(to right, ${b.color}38 0%, ${b.color}14 20%, ${b.color}2e 55%, ${b.color}0e 100%)`,
                                      border: `1px solid ${open ? b.color+"90" : b.color+"30"}`,
                                      boxShadow: open
                                        ? `0 20px 36px rgba(0,0,0,0.55), 0 0 24px ${b.color}30`
                                        : "0 8px 18px rgba(0,0,0,0.45)",
                                    }}>
                                    {/* Spine ridges */}
                                    <div className="absolute left-1.5 right-1.5 top-2.5 h-[2px] rounded-full" style={{background:b.color+"58"}} />
                                    <div className="absolute left-1.5 right-1.5 top-[18px] h-[1px] rounded-full" style={{background:b.color+"30"}} />
                                    <div className="absolute left-1.5 right-1.5 bottom-5 h-[1px] rounded-full" style={{background:b.color+"30"}} />
                                    {/* Vertical title */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                      <p style={{color:b.color, fontSize:"8px", fontWeight:900, letterSpacing:"0.05em",
                                        writingMode:"vertical-rl", textOrientation:"mixed", transform:"rotate(180deg)",
                                        maxHeight:"72%", overflow:"hidden", whiteSpace:"nowrap"}}>
                                        {b.title}
                                      </p>
                                    </div>
                                    <p className="absolute bottom-1.5 left-0 right-0 text-center font-mono"
                                      style={{color:b.color+"70", fontSize:"5.5px"}}>{b.author.split(" ").pop()}</p>
                                  </motion.button>
                                );
                              })}
                            </div>

                            {/* Wooden shelf board */}
                            <div className="h-[7px] rounded-[2px]"
                              style={{background:"linear-gradient(to bottom, #40301d, #221709)", boxShadow:"0 8px 16px rgba(0,0,0,0.6)"}} />
                          </div>
                        );
                      })}
                    </div>

                    {/* ── The open book ── */}
                    <div className="lg:col-span-7" style={{perspective:"2000px"}}>
                      <AnimatePresence mode="wait">
                        {selectedBook === null ? (
                          /* Closed book resting — waiting to be picked */
                          <motion.div key="closed"
                            initial={{opacity:0, y:16}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-10}} transition={{duration:0.35}}
                            className="flex flex-col items-center justify-center h-[480px] md:h-[540px] rounded-[2rem] border border-dashed border-white/10">
                            <motion.div
                              animate={{ y: [0, -9, 0], rotate: [0, 1.2, 0] }}
                              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                              className="relative w-36 h-52 mb-8 rounded-r-[10px] rounded-l-[3px]"
                              style={{
                                background: "linear-gradient(135deg, #2e2418, #1c1510)",
                                border: "1px solid rgba(253,230,138,0.25)",
                                boxShadow: "0 24px 48px rgba(0,0,0,0.6), inset 4px 0 8px rgba(0,0,0,0.5)",
                              }}>
                              {/* Cover embossing */}
                              <div className="absolute inset-3 rounded-r-[7px] rounded-l-[2px] border border-amber-200/15 flex flex-col items-center justify-center gap-3">
                                <span className="text-2xl">📖</span>
                                <p className="font-display font-bold text-[10px] uppercase tracking-[0.3em] text-amber-100/40 text-center px-2">Roseline's Library</p>
                              </div>
                              {/* Page edges */}
                              <div className="absolute top-[3px] bottom-[3px] -right-[5px] w-[5px] rounded-r"
                                style={{background:"repeating-linear-gradient(to bottom, #e8dcc0 0 2px, #c9bb98 2px 3px)"}} />
                            </motion.div>
                            <p className="text-sm text-white/35 font-light">Pull a book from the shelf</p>
                            <p className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/20 mt-2">its pages open right here</p>
                          </motion.div>
                        ) : (
                          /* Open book — two cream pages, cover flips open */
                          <motion.div key={selectedBook}
                            initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.25}}
                            className="relative">
                            {(() => {
                              const b = BOOK_DATA[selectedBook];
                              return (
                                <div className="relative grid grid-cols-2 h-[480px] md:h-[540px]" style={{transformStyle:"preserve-3d"}}>

                                  {/* LEFT page — flips open from the spine */}
                                  <motion.div
                                    initial={{ rotateY: -150 }}
                                    animate={{ rotateY: 0 }}
                                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
                                    className="relative rounded-l-[12px] p-6 md:p-9 flex flex-col justify-between overflow-hidden"
                                    style={{
                                      transformOrigin: "right center",
                                      backfaceVisibility: "hidden",
                                      background: "linear-gradient(to left, #e6d9bc, #f6eeda 55%, #eee3c8)",
                                      boxShadow: "inset -16px 0 26px rgba(120,90,40,0.16)",
                                    }}>
                                    <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.55, duration:0.4}}>
                                      <div className="flex items-center gap-2 mb-8">
                                        <div className="w-2.5 h-2.5 rounded-full" style={{background:b.color, boxShadow:`0 0 8px ${b.color}`}} />
                                        <p className="text-[9px] font-black uppercase tracking-[0.35em]" style={{color:"#8a7550"}}>{b.genre}</p>
                                      </div>
                                      <h4 className="font-display font-black text-2xl md:text-[2rem] leading-[1.1] tracking-tight mb-3" style={{color:"#2a241c"}}>
                                        {b.title}
                                      </h4>
                                      <p className="text-sm italic" style={{color:"#6b5d47"}}>by {b.author}</p>
                                      <div className="flex items-center gap-3 mt-8">
                                        <div className="h-[1px] flex-1" style={{background:"#c9b992"}} />
                                        <span style={{color:"#a08b60", fontSize:"14px"}}>❦</span>
                                        <div className="h-[1px] flex-1" style={{background:"#c9b992"}} />
                                      </div>
                                    </motion.div>
                                    <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.7, duration:0.4}}
                                      className="flex items-end justify-between">
                                      <p className="text-[8px] font-mono uppercase tracking-[0.3em]" style={{color:"#a08b60"}}>Roseline's Shelf</p>
                                      <p className="text-[9px] font-mono tabular-nums" style={{color:"#a08b60"}}>01</p>
                                    </motion.div>
                                  </motion.div>

                                  {/* RIGHT page — the quote */}
                                  <div className="relative rounded-r-[12px] p-6 md:p-9 flex flex-col justify-between overflow-hidden"
                                    style={{
                                      background: "linear-gradient(to right, #e6d9bc, #f6eeda 55%, #f0e6cd)",
                                      boxShadow: "inset 16px 0 26px rgba(120,90,40,0.16)",
                                    }}>
                                    <motion.div initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{delay:0.75, duration:0.45}}>
                                      <span className="block font-display font-black leading-none mb-2 select-none"
                                        style={{color:b.color, fontSize:"3.2rem", textShadow:"0 1px 0 rgba(0,0,0,0.1)"}}>“</span>
                                      <blockquote className="font-display font-bold text-lg md:text-xl leading-snug tracking-tight" style={{color:"#2a241c"}}>
                                        {b.quote}
                                      </blockquote>
                                    </motion.div>
                                    <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.95, duration:0.45}}>
                                      <div className="pt-5 mt-5" style={{borderTop:"1px solid #d5c7a1"}}>
                                        <p className="text-[8px] font-black uppercase tracking-[0.35em] mb-2" style={{color:"#8a7550"}}>Why it stays with me</p>
                                        <p className="text-xs md:text-sm italic leading-relaxed" style={{color:"#5d5138"}}>{b.vibe}</p>
                                      </div>
                                      <div className="flex items-end justify-between mt-6">
                                        <p className="text-[9px] font-mono tabular-nums" style={{color:"#a08b60"}}>02</p>
                                        <p className="text-[8px] font-mono uppercase tracking-[0.3em]" style={{color:"#a08b60"}}>{b.author.split(" ").pop()}</p>
                                      </div>
                                    </motion.div>
                                  </div>

                                  {/* Centre spine shadow */}
                                  <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-10 pointer-events-none z-10"
                                    style={{background:"linear-gradient(to right, transparent, rgba(90,65,25,0.3), transparent)"}} />

                                  {/* Stacked page edges — right side */}
                                  <div className="absolute top-[4px] bottom-[4px] -right-[6px] w-[6px] rounded-r"
                                    style={{background:"repeating-linear-gradient(to bottom, #efe6d0 0 2px, #d5c7a4 2px 3px)"}} />
                                  {/* Stacked page edges — bottom */}
                                  <div className="absolute left-[4px] right-[4px] -bottom-[6px] h-[6px] rounded-b"
                                    style={{background:"repeating-linear-gradient(to right, #e8dcc0 0 3px, #cbbd98 3px 4px)"}} />

                                  {/* Close — tuck the book away */}
                                  <button onClick={() => setSelectedBook(null)}
                                    className="absolute -top-3 -right-3 z-20 w-9 h-9 rounded-full flex items-center justify-center text-sm transition-colors"
                                    style={{background:"#16110c", border:"1px solid rgba(255,255,255,0.15)", color:"rgba(255,255,255,0.5)"}}>
                                    ✕
                                  </button>
                                </div>
                              );
                            })()}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                  </div>
                </motion.div>
              )}

              {/* SYNESTHESIA */}
              {activeTab === "synesthesia" && (
                <motion.div key="synesthesia" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-16}} transition={{duration:0.4}} className="space-y-8">
                  <div>
                    <div className="flex items-center gap-2 mb-2 text-indigo-400"><Music size={12}/><span className="text-[9px] font-black uppercase tracking-[0.4em]">Sound Lab</span></div>
                    <h3 className="text-3xl md:text-4xl font-display font-black tracking-tight">The Synthesizer Deck</h3>
                    <p className="text-sm mt-2 font-light" style={{color:"rgba(255,255,255,0.4)"}}>
                      Keys <span className="font-mono px-1.5 py-0.5 rounded text-white text-[10px]" style={{background:"rgba(255,255,255,0.1)"}}>A–K</span> + <span className="font-mono px-1.5 py-0.5 rounded text-white text-[10px]" style={{background:"rgba(255,255,255,0.1)"}}>W E T Y U</span> for sharps. Click or use presets.
                    </p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                      <p className="text-[10px] font-black uppercase tracking-widest" style={{color:"#818cf8"}}>Ivory Keys</p>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[8px] font-mono uppercase" style={{color:"rgba(255,255,255,0.2)"}}>Presets:</span>
                        {(["titanic","got"] as const).map(type => (
                          <button key={type} onClick={() => triggerPianoSequence(type)}
                            className="text-[8.5px] font-bold px-3 py-1.5 rounded-full border transition-all duration-300"
                            style={{background:activePianoLoop===type?"#818cf8":"transparent",borderColor:activePianoLoop===type?"#818cf8":"rgba(255,255,255,0.1)",color:activePianoLoop===type?"#000":"rgba(255,255,255,0.5)"}}>
                            {type==="titanic"?"🚢 Rose's Theme":"⚔️ Thrones Melody"}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-end gap-[2px] h-7 overflow-hidden rounded-lg px-1" style={{background:"rgba(129,140,248,0.05)"}}>
                      {Array.from({length:36}).map((_,i) => (
                        <motion.div key={i} className="flex-1 rounded-t-full min-w-0"
                          animate={{height: activePianoKey ? `${25+Math.abs(Math.sin(i*0.5))*55+Math.random()*20}%` : "8%", opacity: activePianoKey ? 0.7+i%3*0.1 : 0.12}}
                          transition={{duration:0.08,delay:i*0.008}}
                          style={{background: activePianoKey ? "linear-gradient(to top,#818cf8,#c4b5fd)" : "rgba(255,255,255,0.15)"}} />
                      ))}
                    </div>
                    <div className="relative flex justify-start items-stretch h-64 rounded-3xl p-4 overflow-x-auto select-none border border-white/[0.05]"
                      style={{background:"#060610",boxShadow:activePianoKey?"0 0 60px rgba(129,140,248,0.12)":"none",transition:"box-shadow 0.3s"}}>
                      {PIANO_KEY_DATA.map(pk => {
                        if (pk.isBlack) return null;
                        const pressed = activePianoKey === pk.label;
                        const nextBlack = PIANO_KEY_DATA.find(k => k.isBlack && k.label.startsWith(pk.note+"#"));
                        const bPressed = nextBlack ? activePianoKey === nextBlack.label : false;
                        const keyColors = ["#f472b6","#818cf8","#34d399","#a78bfa","#fb923c","#e879f9","#4ade80","#60a5fa"];
                        const kc = keyColors[PIANO_KEY_DATA.filter(k=>!k.isBlack).indexOf(pk)%8];
                        return (
                          <div key={pk.label} className="relative flex-1 min-w-[44px] md:min-w-[52px] mx-[1.5px]">
                            <motion.button
                              animate={{y:pressed?5:0,boxShadow:pressed?`0 0 28px ${kc}88`:"0 6px 14px rgba(0,0,0,0.5)"}}
                              transition={{duration:0.06}}
                              onMouseDown={() => { setActivePianoKey(pk.label); playSynthTone(pk.freq,"sine",0.55,0.18); }}
                              onMouseUp={() => setActivePianoKey(null)} onMouseLeave={() => setActivePianoKey(null)}
                              className="w-full h-full rounded-b-2xl flex flex-col justify-end pb-3"
                              style={{background:pressed?`linear-gradient(to bottom,${kc}cc,${kc})`:"linear-gradient(to bottom,#e8e4de,#f5f2ee)"}}>
                              <span className="text-[8px] font-bold font-mono text-center" style={{color:pressed?"#000":"rgba(0,0,0,0.22)"}}>{pk.note}</span>
                            </motion.button>
                            {nextBlack && (
                              <motion.button
                                animate={{y:bPressed?4:0,boxShadow:bPressed?"0 0 20px #a855f788":"none"}}
                                transition={{duration:0.06}}
                                onMouseDown={e => { e.stopPropagation(); setActivePianoKey(nextBlack.label); playSynthTone(nextBlack.freq,"sine",0.55,0.18); }}
                                onMouseUp={e => { e.stopPropagation(); setActivePianoKey(null); }}
                                onMouseLeave={() => setActivePianoKey(null)}
                                className="absolute top-0 right-0 w-7 h-40 rounded-b-xl z-20 border-x border-b border-black/70"
                                style={{transform:"translate(50%,0)",background:bPressed?"#a855f7":"#0d0d14"}} />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <div className="space-y-4 pt-6 border-t border-white/[0.05]">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                      <p className="text-[10px] font-black uppercase tracking-widest" style={{color:"#f97316"}}>Drum Jam Station</p>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[8px] font-mono uppercase" style={{color:"rgba(255,255,255,0.2)"}}>Rhythm Loops:</span>
                        {(["highlife","afrobeats"] as const).map(type => (
                          <button key={type} onClick={() => triggerDrumSequence(type)}
                            className="text-[8.5px] font-bold px-3 py-1.5 rounded-full border transition-all duration-300"
                            style={{background:activeDrumLoop===type?"#f97316":"transparent",borderColor:activeDrumLoop===type?"#f97316":"rgba(255,255,255,0.1)",color:activeDrumLoop===type?"#000":"rgba(255,255,255,0.5)"}}>
                            {type==="highlife"?"🥁 Highlife":"🎶 Afrobeats"}
                          </button>
                        ))}
                        {activeDrumLoop && <button onClick={clearSequences} className="px-3 py-1.5 rounded-full border border-white/10" style={{color:"rgba(255,255,255,0.35)"}}><Pause size={9}/></button>}
                      </div>
                    </div>
                    <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                      {DRUM_PAD_DATA.map(pad => (
                        <div key={pad.id} className="relative">
                          <motion.button
                            animate={{scale:activeDrumPad===pad.id?0.86:1}}
                            transition={{duration:0.06}}
                            onClick={() => hitDrum(pad)}
                            className="w-full aspect-square rounded-full flex flex-col items-center justify-center gap-1.5 cursor-pointer select-none"
                            style={{
                              background:activeDrumPad===pad.id?`radial-gradient(circle at 40% 35%,${pad.color}88,${pad.color}44)`:`radial-gradient(circle at 40% 35%,${pad.color}18,${pad.color}06)`,
                              boxShadow:activeDrumPad===pad.id?`0 0 40px ${pad.color}66,0 0 80px ${pad.color}22,inset 0 1px 0 ${pad.color}44`:"0 4px 20px rgba(0,0,0,0.4)",
                              border:`1.5px solid ${activeDrumPad===pad.id?pad.color+"80":pad.color+"20"}`,
                              transition:"all 0.07s"
                            }}>
                            <span className="text-2xl leading-none">{pad.emoji}</span>
                            <span className="text-[7px] font-black uppercase tracking-widest" style={{color:activeDrumPad===pad.id?pad.color:"rgba(255,255,255,0.25)"}}>{pad.label}</span>
                          </motion.button>
                          <AnimatePresence>
                            {drumRipples.filter(r=>r.pad===pad.id).map(r => (
                              <motion.div key={r.id} initial={{scale:0.9,opacity:0.8}} animate={{scale:2.5,opacity:0}} exit={{opacity:0}} transition={{duration:0.55}}
                                className="absolute inset-0 rounded-full pointer-events-none" style={{border:`2px solid ${pad.color}`}} />
                            ))}
                          </AnimatePresence>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ADVENTURES */}
              {activeTab === "adventures" && (
                <motion.div key="adventures" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-16}} transition={{duration:0.4}} className="space-y-8">
                  <div>
                    <div className="flex items-center gap-2 mb-2 text-emerald-400"><Globe size={12}/><span className="text-[9px] font-black uppercase tracking-[0.4em]">Wanderlust & Lingua</span></div>
                    <h3 className="text-3xl md:text-4xl font-display font-black tracking-tight">Adventures & Languages</h3>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* ── The Itinerary — dotted route line ── */}
                    <div className="lg:col-span-5">
                      <p className="text-[8px] font-mono uppercase tracking-[0.45em] opacity-20 mb-5">The Itinerary</p>
                      <div className="relative">
                        {/* Route line connecting the stops */}
                        <div className="absolute left-[21px] top-5 bottom-5 border-l-2 border-dashed pointer-events-none"
                          style={{borderColor:"rgba(255,255,255,0.1)"}} />
                        <div className="space-y-1.5">
                          {TRAVEL_DATA.map(pin => {
                            const sel = selectedPin.id === pin.id;
                            const visited = pin.status === "visited";
                            const col = visited ? "#10b981" : "#f59e0b";
                            return (
                              <button key={pin.id}
                                onClick={() => { setSelectedPin(pin); playSynthTone(visited ? 392 : 330, "sine", 0.15, 0.04); }}
                                className="w-full text-left flex items-center gap-4 p-2 rounded-2xl transition-all duration-300 relative group/pin"
                                style={{background: sel ? col+"0d" : "transparent"}}>
                                {/* Stop node on the route */}
                                <div className="relative z-10 w-[42px] h-[42px] rounded-full flex items-center justify-center text-lg shrink-0 transition-transform duration-300 group-hover/pin:scale-110"
                                  style={{
                                    background:"#080b0a",
                                    border:`2px ${visited ? "solid" : "dashed"} ${sel ? col : col+"40"}`,
                                    boxShadow: sel ? `0 0 18px ${col}45` : "none",
                                  }}>
                                  {pin.emoji}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-black truncate" style={{color: sel ? "#fff" : "rgba(255,255,255,0.45)"}}>{pin.title}</p>
                                  <p className="text-[8px] font-mono uppercase tracking-[0.2em] mt-0.5" style={{color: sel ? col : "rgba(255,255,255,0.22)"}}>{pin.country}</p>
                                </div>
                                <span className="text-[8px] font-black px-2.5 py-1 rounded-full shrink-0"
                                  style={{background:col+"12", color: visited ? "#34d399" : "#fbbf24", border:`1px ${visited ? "solid" : "dashed"} ${col}35`}}>
                                  {visited ? "✓ Been" : "✦ Dream"}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* ── The Postcard ── */}
                    <div className="lg:col-span-7">
                      <AnimatePresence mode="wait">
                        <motion.div key={selectedPin.id}
                          initial={{opacity:0, y:28, rotate:3.5}}
                          animate={{opacity:1, y:0, rotate:-1.2}}
                          exit={{opacity:0, y:-16, rotate:-4}}
                          transition={{duration:0.5, ease:[0.22,1,0.36,1]}}
                          className="relative rounded-[14px] overflow-hidden"
                          style={{
                            background:"linear-gradient(145deg, #f1e9d4, #faf4e4 55%, #ede4ca)",
                            boxShadow:"0 30px 60px rgba(0,0,0,0.55)",
                          }}>
                          {(() => {
                            const visited = selectedPin.status === "visited";
                            const col = visited ? "#0e9f6e" : "#d97706";
                            return (
                              <>
                                {/* Airmail stripes — top & bottom */}
                                <div className="h-[8px]" style={{background:"repeating-linear-gradient(-45deg, #c0504d 0 16px, #f5efe0 16px 30px, #33549c 30px 46px, #f5efe0 46px 60px)"}} />

                                <div className="p-7 md:p-9">
                                  {/* Header — POST CARD + postmark + stamp */}
                                  <div className="flex items-start justify-between gap-4 mb-7">
                                    <div className="pt-1">
                                      <p className="font-display font-black uppercase tracking-[0.45em] text-base" style={{color:"#2a241c"}}>Post Card</p>
                                      <p className="font-mono text-[8px] uppercase tracking-[0.3em] mt-1.5" style={{color:"#a08b60"}}>Par Avion · Air Mail ✈</p>
                                    </div>
                                    <div className="flex items-start gap-4 shrink-0">
                                      {/* Postmark */}
                                      <div className="w-[68px] h-[68px] rounded-full flex items-center justify-center -rotate-12 mt-1"
                                        style={{border:`2px ${visited ? "solid" : "dashed"} ${col}70`}}>
                                        <p className="font-mono text-[6.5px] font-bold uppercase tracking-[0.12em] text-center leading-[1.6]" style={{color:col}}>
                                          {visited ? "stamped" : "someday"}<br/>ROS·MAIL<br/>{visited ? "✓ 20XX" : "✦ soon"}
                                        </p>
                                      </div>
                                      {/* Postage stamp */}
                                      <div className="w-[58px] h-[72px] p-[5px] rotate-2"
                                        style={{background:"#fdfaf2", border:"2px dashed #c3b28a", boxShadow:"0 3px 10px rgba(0,0,0,0.18)"}}>
                                        <div className="w-full h-full flex flex-col items-center justify-center gap-1"
                                          style={{background:`linear-gradient(160deg, ${col}2e, ${col}0e)`}}>
                                          <span className="text-2xl leading-none">{selectedPin.emoji}</span>
                                          <p className="font-mono text-[5.5px] font-bold uppercase tracking-wide" style={{color:"#6b5d47"}}>{selectedPin.country}</p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Destination */}
                                  <div className="mb-5">
                                    <p className="text-[8px] font-black uppercase tracking-[0.35em] mb-1.5" style={{color:col}}>
                                      {visited ? "✓ Been here" : "✦ On the dream list"}
                                    </p>
                                    <h4 className="text-3xl md:text-4xl font-display font-black tracking-tight" style={{color:"#2a241c"}}>{selectedPin.title}</h4>
                                    <p className="text-sm italic mt-1" style={{color:"#8a7550"}}>{selectedPin.tagline}</p>
                                  </div>

                                  {/* The message — handwritten home */}
                                  <p className="text-[15px] italic leading-relaxed mb-5 max-w-xl" style={{color:"#4a4030"}}>
                                    {selectedPin.post}
                                  </p>

                                  {/* Margin note — the vibe */}
                                  <div className="rounded-lg p-4 mb-6" style={{border:"1.5px dashed #c9b992", background:"rgba(201,185,146,0.08)"}}>
                                    <p className="text-[7.5px] font-black uppercase tracking-[0.3em] mb-1.5" style={{color:"#a08b60"}}>Scribbled in the margin — the vibe</p>
                                    <p className="text-xs italic leading-relaxed" style={{color:"#6b5d47"}}>{selectedPin.vibe}</p>
                                  </div>

                                  {/* Footer — signature + coordinates */}
                                  <div className="flex items-end justify-between gap-4 pt-4" style={{borderTop:"1px solid #d9cba4"}}>
                                    <p className="text-sm italic" style={{color:"#6b5d47"}}>— From Roseline, with wanderlust ✈️</p>
                                    <p className="font-mono text-[8px] tabular-nums shrink-0" style={{color:"#a08b60"}}>{TRAVEL_COORDS[selectedPin.id]}</p>
                                  </div>
                                </div>

                                <div className="h-[8px]" style={{background:"repeating-linear-gradient(-45deg, #c0504d 0 16px, #f5efe0 16px 30px, #33549c 30px 46px, #f5efe0 46px 60px)"}} />
                              </>
                            );
                          })()}
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                  <div className="pt-6 border-t border-white/[0.04] space-y-5">
                    <p className="text-[9px] font-black uppercase tracking-[0.4em] opacity-25">Languages I'm Learning</p>
                    <div className="flex flex-wrap gap-2">
                      {LANG_DATA.map((l,i) => (
                        <button key={l.lang} onClick={() => { setActiveLang(i); setActivePhraseIdx(0); }}
                          className="px-4 py-2.5 rounded-full border font-black text-[10px] uppercase tracking-widest transition-all duration-300"
                          style={{borderColor:activeLang===i?l.color:"rgba(255,255,255,0.1)",background:activeLang===i?l.color+"1e":"transparent",color:activeLang===i?l.color:"rgba(255,255,255,0.35)"}}>
                          {l.flag} {l.lang}
                        </button>
                      ))}
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.div key={activeLang} initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:0.3}}
                        className="rounded-[2rem] p-7 border relative overflow-hidden"
                        style={{background:lang.color+"0c",borderColor:lang.color+"30"}}>
                        <div className="absolute right-3 -top-3 text-[8rem] font-black opacity-[0.04] pointer-events-none select-none leading-none" style={{color:lang.color}}>{lang.flag}</div>
                        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {lang.phrases.map((p,i) => (
                            <motion.div key={p.phrase} whileHover={{y:-4,scale:1.02}} onClick={() => { setActivePhraseIdx(i); speakPhrase(p.phrase, lang.accent); }}
                              className="rounded-2xl p-5 border cursor-pointer transition-all duration-300"
                              style={{background:activePhraseIdx===i?lang.color+"1e":"rgba(255,255,255,0.02)",borderColor:activePhraseIdx===i?lang.color+"50":"rgba(255,255,255,0.05)"}}>
                              <p className="text-lg md:text-xl font-display font-bold leading-snug mb-2" style={{color:lang.color}}>{p.phrase}</p>
                              <p className="text-[9px] font-mono mb-1.5 italic" style={{color:"rgba(255,255,255,0.35)"}}>{p.roman}</p>
                              <p className="text-[11px] leading-relaxed font-light" style={{color:"rgba(255,255,255,0.4)"}}>{p.meaning}</p>
                              <div className="flex items-center gap-1.5 mt-3">
                                <Volume2 size={10} style={{color:lang.color,opacity:activePhraseIdx===i?1:0.35}}/>
                                <span className="text-[8px] uppercase tracking-widest font-bold" style={{color:lang.color,opacity:activePhraseIdx===i?0.8:0.25}}>hear it spoken</span>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}

              {/* ARCADE & SLEEP */}
              {activeTab === "arcade" && (
                <motion.div key="arcade" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-16}} transition={{duration:0.4}} className="space-y-7">
                  <div>
                    <div className="flex items-center gap-2 mb-2 text-cyan-400"><Gamepad2 size={12}/><span className="text-[9px] font-black uppercase tracking-[0.4em]">Cozy Arcade & Dreams</span></div>
                    <h3 className="text-3xl md:text-4xl font-display font-black tracking-tight">Play Hard, Rest Deep.</h3>
                  </div>
                  <div className="flex gap-2">
                    {(["game","sleep"] as const).map(m => (
                      <button key={m} onClick={() => { setArcadeMode(m); setGameStarted(false); stopSleepFreq(); }}
                        className="px-5 py-2.5 rounded-full border font-black text-[10px] uppercase tracking-widest transition-all duration-300"
                        style={{background:arcadeMode===m?"#22d3ee":"transparent",borderColor:arcadeMode===m?"#22d3ee":"rgba(255,255,255,0.1)",color:arcadeMode===m?"#000":"rgba(255,255,255,0.4)"}}>
                        {m==="game"?"🎮 Arcade Game":"😴 Sleep Frequencies"}
                      </button>
                    ))}
                  </div>
                  {arcadeMode === "game" && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 flex-wrap">
                        <button onClick={() => setGameStarted(g => !g)}
                          className="px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest"
                          style={{background:gameStarted?"#ef4444":"#22d3ee",color:"#000"}}>
                          {gameStarted?<><Pause size={11} className="inline mr-1.5"/>Stop</>:<><Play size={11} className="inline mr-1.5" fill="currentColor"/>Start Game</>}
                        </button>
                        {!gameStarted && <button onClick={() => { setScore(0); setStreak(0); setFallingItems([]); }} className="px-4 py-3 rounded-xl border border-white/10 text-xs" style={{color:"rgba(255,255,255,0.35)"}}><RotateCcw size={11} className="inline mr-1"/>Reset</button>}
                        <div className="flex gap-4 text-sm font-mono">
                          <span style={{color:"rgba(255,255,255,0.3)"}}>Score: <span className="font-bold text-white">{score}</span></span>
                          <span style={{color:"rgba(255,255,255,0.3)"}}>Best: <span className="font-bold" style={{color:"#fbbf24"}}>{highScore}</span></span>
                          {streak>1 && <span className="font-bold" style={{color:"#f97316"}}>🔥 ×{streak}</span>}
                        </div>
                      </div>
                      <div ref={gameAreaRef} onMouseMove={e => { if (!gameAreaRef.current) return; const r = gameAreaRef.current.getBoundingClientRect(); setPlayerPos(((e.clientX-r.left)/r.width)*100); }}
                        className="relative w-full h-72 rounded-[2rem] border overflow-hidden select-none cursor-none"
                        style={{borderColor:"rgba(34,211,238,0.12)",background:"linear-gradient(to bottom,#02040e,#060e18)"}}>
                        <div className="absolute inset-0 pointer-events-none" style={{backgroundImage:"linear-gradient(rgba(34,211,238,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(34,211,238,0.04) 1px,transparent 1px)",backgroundSize:"36px 36px"}} />
                        <div className="absolute inset-0 pointer-events-none opacity-15" style={{backgroundImage:"repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.35) 2px,rgba(0,0,0,0.35) 4px)"}} />
                        <div className="absolute top-0 bottom-0 left-0 w-px" style={{background:"linear-gradient(to bottom,transparent,rgba(34,211,238,0.4),transparent)"}} />
                        <div className="absolute top-0 bottom-0 right-0 w-px" style={{background:"linear-gradient(to bottom,transparent,rgba(34,211,238,0.4),transparent)"}} />
                        {fallingItems.map(it => (
                          <div key={it.id} className="absolute text-2xl pointer-events-none" style={{left:`${it.x}%`,top:`${it.y}%`,transform:"translate(-50%,-50%)",filter:"drop-shadow(0 0 6px rgba(255,255,255,0.4))"}}>{it.type}</div>
                        ))}
                        <motion.div animate={{x:"-50%"}} className="absolute bottom-4 h-3 rounded-full" style={{left:`${playerPos}%`,width:"13%",background:"linear-gradient(to right,#22d3ee,#818cf8)",boxShadow:"0 0 20px rgba(34,211,238,0.6),0 0 40px rgba(34,211,238,0.2)"}}>
                          <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white" style={{boxShadow:"0 0 8px rgba(255,255,255,0.9)"}} />
                        </motion.div>
                        {!gameStarted && (
                          <div className="absolute inset-0 flex items-center justify-center text-center">
                            <div>
                              <motion.p animate={{scale:[1,1.1,1]}} transition={{duration:1.6,repeat:Infinity}} className="text-5xl mb-3">🎮</motion.p>
                              <p className="text-sm font-light" style={{color:"rgba(255,255,255,0.4)"}}>Move cursor to catch falling icons</p>
                              <p className="text-[10px] font-mono uppercase tracking-widest mt-2" style={{color:"rgba(34,211,238,0.4)"}}>Press Start</p>
                            </div>
                          </div>
                        )}
                      </div>
                      <p className="text-[8px] font-mono" style={{color:"rgba(255,255,255,0.14)"}}>Move cursor left/right · catch = +10 pts · miss = streak reset</p>
                    </div>
                  )}
                  {arcadeMode === "sleep" && (
                    <div className="space-y-4">
                      <p className="text-sm font-light max-w-lg" style={{color:"rgba(255,255,255,0.4)"}}>Binaural frequencies for deep rest and focus. Click to toggle — close your eyes and breathe.</p>
                      {[
                        {freq:432,type:"sine" as OscillatorType,label:"432 Hz",sub:"Delta Sleep Wave",desc:"Ancient tuning frequency. Promotes deep relaxation and harmonious rest.",color:"#a855f7"},
                        {freq:528,type:"triangle" as OscillatorType,label:"528 Hz",sub:"DNA Repair Tone",desc:"Love frequency. Associated with transformation, clarity, and restoration.",color:"#22d3ee"},
                        {freq:40,type:"sine" as OscillatorType,label:"40 Hz",sub:"Gamma Focus",desc:"Gamma brainwave entrainment. Sharpens cognitive clarity and creative flow.",color:"#eab308"},
                      ].map(sf => (
                        <motion.button key={sf.freq} onClick={() => toggleSleepFreq(sf.freq,sf.type)}
                          className="w-full text-left p-6 rounded-[1.5rem] border transition-all duration-500 flex items-center gap-5 relative overflow-hidden"
                          animate={{boxShadow:activeSleepFreq===sf.freq?`0 0 60px ${sf.color}28,0 0 120px ${sf.color}0e`:"0 4px 20px rgba(0,0,0,0.2)"}}
                          style={{background:activeSleepFreq===sf.freq?sf.color+"10":"rgba(255,255,255,0.02)",borderColor:activeSleepFreq===sf.freq?sf.color+"40":"rgba(255,255,255,0.05)"}}>
                          {activeSleepFreq===sf.freq && (
                            <motion.div animate={{opacity:[0.05,0.14,0.05]}} transition={{duration:3,repeat:Infinity}}
                              className="absolute inset-0 pointer-events-none" style={{background:`radial-gradient(ellipse at 20% 50%,${sf.color},transparent 65%)`}} />
                          )}
                          <div className="relative shrink-0 w-14 h-14">
                            <div className="absolute inset-0 rounded-full flex items-center justify-center font-bold text-xl" style={{background:sf.color+"20",color:sf.color}}>
                              {activeSleepFreq===sf.freq?"◼":"▶"}
                            </div>
                            {activeSleepFreq===sf.freq && [0,1,2].map(i => (
                              <motion.div key={i} animate={{scale:[1,2.6,1],opacity:[0.4,0,0.4]}} transition={{duration:2.5,repeat:Infinity,delay:i*0.75}}
                                className="absolute inset-0 rounded-full pointer-events-none" style={{border:`1px solid ${sf.color}55`}} />
                            ))}
                          </div>
                          <div className="relative z-10">
                            <div className="flex items-baseline gap-3 mb-1">
                              <p className="font-display font-black text-2xl" style={{color:sf.color}}>{sf.label}</p>
                              <p className="text-[9px] font-bold uppercase tracking-widest opacity-60" style={{color:sf.color}}>{sf.sub}</p>
                            </div>
                            <p className="text-sm font-light" style={{color:"rgba(255,255,255,0.35)"}}>{sf.desc}</p>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {/* VOLUNTEERING */}
              {activeTab === "volunteering" && (
                <motion.div key="volunteering" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-16}} transition={{duration:0.4}} className="space-y-8">
                  <div>
                    <div className="flex items-center gap-2 mb-2 text-emerald-400"><HeartHandshake size={12}/><span className="text-[9px] font-black uppercase tracking-[0.4em]">Giving Back</span></div>
                    <h3 className="text-3xl md:text-4xl font-display font-black tracking-tight">Heart of Service</h3>
                    <p className="text-sm mt-2 font-light max-w-xl" style={{color:"rgba(255,255,255,0.4)"}}>Technology without community is just machinery. These spaces remind me why I build.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {[
                      {org:"Hiech Foundation",role:"Volunteer",emoji:"💚",color:"#22c55e",bg:"linear-gradient(135deg,#052e16,#0a3d22)",desc:"Community outreach and youth empowerment. Technology is only as valuable as the communities it uplifts. Hiech brings both together.",quote:'"Technology should lift all boats."'},
                      {org:"Ashesi Days",role:"Wellness Wednesday Events",emoji:"🫶",color:"#a855f7",bg:"linear-gradient(135deg,#1e0a3d,#2d1454)",desc:"Championing mental health culture on campus. We talk about code all week — Wednesdays are for the human being behind the screen.",quote:'"Rest is not wasted time. Rest is the work."'},
                    ].map((v,i) => (
                      <motion.div key={v.org} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:i*0.1,duration:0.4}}
                        whileHover={{y:-5}}
                        className="relative rounded-[2.5rem] p-8 overflow-hidden border transition-all duration-500"
                        style={{background:v.bg,borderColor:v.color+"25"}}>
                        <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full blur-[55px] pointer-events-none" style={{background:v.color+"30"}} />
                        <div className="absolute bottom-0 left-0 right-0 h-[2px] rounded-b-[2.5rem]" style={{background:`linear-gradient(to right,${v.color}00,${v.color}50,${v.color}00)`}} />
                        <div className="relative z-10">
                          <div className="text-5xl mb-5">{v.emoji}</div>
                          <p className="text-[8px] font-black uppercase tracking-[0.5em] mb-2 opacity-60" style={{color:v.color}}>{v.role}</p>
                          <h3 className="text-2xl md:text-3xl font-display font-black tracking-tight mb-4">{v.org}</h3>
                          <p className="font-light text-sm leading-relaxed mb-5" style={{color:"rgba(255,255,255,0.4)"}}>{v.desc}</p>
                          <div className="pt-4 border-t border-white/[0.06]">
                            <p className="text-base font-display font-black" style={{color:v.color+"cc"}}>{v.quote}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="pt-5 border-t border-white/[0.04]">
                    <p className="text-[8px] font-black uppercase tracking-[0.4em] opacity-20 mb-4">Also into</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {[
                        {icon:"✏️",label:"Drawing",sub:"Charcoal & canvas",color:"#f472b6"},
                        {icon:"🌊",label:"ATLA",sub:"4 nations, 1 truth",color:"#22d3ee"},
                        {icon:"🎌",label:"Japan Dreaming",sub:"Cherry & neon",color:"#ef4444"},
                        {icon:"😴",label:"Champion Sleeper",sub:"8 hrs minimum",color:"#a855f7"},
                      ].map((item,i) => (
                        <motion.div key={item.label} whileHover={{y:-8,scale:1.04}} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.2+i*0.07}}
                          className="rounded-2xl p-5 border text-center cursor-default"
                          style={{background:item.color+"08",borderColor:item.color+"20"}}>
                          <p className="text-3xl mb-2">{item.icon}</p>
                          <p className="text-sm font-display font-black" style={{color:item.color}}>{item.label}</p>
                          <p className="text-[8px] font-light mt-1" style={{color:"rgba(255,255,255,0.25)"}}>{item.sub}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  <div className="text-center pt-5 border-t border-white/[0.04]">
                    <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-5 rounded-full font-black text-xs uppercase tracking-[0.3em] text-black transition-all hover:scale-105" style={{background:"linear-gradient(135deg,#22c55e,#a855f7)"}}>
                      Let's Talk <ArrowRight size={13}/>
                    </Link>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};

const TimelinePage = () => (
  <PageTransition>
    <StoryFilm />
    <StoryTimeline />
    <StoryEnding email={DATA.contact.email} linkedin={DATA.contact.linkedin} github={DATA.contact.github} />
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
            Graduating July 2026 · Open to full-time roles
          </p>
        </motion.div>

      </div>
    </PageTransition>
  );
};

export default function App() {
  useSmoothScroll();
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return !sessionStorage.getItem("ros-intro-seen");
  });
  const finishIntro = () => {
    sessionStorage.setItem("ros-intro-seen", "1");
    setShowIntro(false);
  };

  return (
    <Router>
      <MotionConfig reducedMotion="user">
      <div className="relative overflow-clip selection:bg-white selection:text-black min-h-screen bg-[#080808] text-white">
        <AnimatePresence>
          {showIntro && <IntroReveal onDone={finishIntro} />}
        </AnimatePresence>
        <CursorTrail />
        <MusicPlayer />
        <SocialRail />
        <Navbar />

        <AnimatedRoutes />

        <footer className="w-full px-4 sm:px-6 py-10 md:py-14 mt-10 md:mt-16 border-t border-white/5 opacity-20 hover:opacity-100 transition-opacity">
           <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6 md:gap-12 text-center md:text-left">
              <div className="flex flex-col gap-2">
                 <p className="text-[10px] font-bold uppercase tracking-[0.4em]">Roseline Dzidzeme Tsatsu</p>
                 <p className="text-[9px] font-bold uppercase tracking-[0.4em] opacity-40">Developer • Accra</p>
              </div>
              <div className="flex gap-12">
                 <a href={DATA.contact.github} target="_blank" rel="noreferrer" className="text-[9px] font-bold uppercase tracking-[0.4em] hover:text-white transition-colors">GitHub</a>
                 <a href={DATA.contact.linkedin} target="_blank" rel="noreferrer" className="text-[9px] font-bold uppercase tracking-[0.4em] hover:text-white transition-colors">LinkedIn</a>
                 <a href={`mailto:${DATA.contact.email}`} className="text-[9px] font-bold uppercase tracking-[0.4em] hover:text-white transition-colors">Connect</a>
              </div>
           </div>
        </footer>
      </div>
      </MotionConfig>
    </Router>
  );
}
