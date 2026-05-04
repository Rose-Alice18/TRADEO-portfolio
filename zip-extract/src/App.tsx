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
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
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
  SiJavascript, 
  SiTypescript, 
  SiPython, 
  SiNodedotjs, 
  SiTailwindcss, 
  SiFramer, 
  SiNextdotjs,
  SiMysql,
  SiFlutter,
  SiPostgresql,
  SiDocker,
  SiFigma
} from "react-icons/si";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Utility for Tailwind class merging */
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- DATA ---
const DATA = {
  name: "Roseline Tsatsu",
  fullName: "Tsatsu Roseline Dzidzeme",
  tagline: "Software Engineer & Information Systems Specialist",
  location: "Accra, Ghana",
  summary: "MasterCard Foundation Scholar at Ashesi University. Architecting the future of inclusive digital systems and AI-powered accessibility solutions.",
  profileImage: "https://res.cloudinary.com/dimixdrfu/image/upload/v1777663654/Enya_Dzidzeme_904-1536_1-Retouched_d6s2xo.jpg",
  altImage: "https://res.cloudinary.com/dimixdrfu/image/upload/v1777663921/_6__1497_aegxhm.jpg",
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
      description: "Leading technical developments in high-performance computing environments. Applying advanced algorithmic thinking to solve complex system bottlenecks.",
      skills: ["Python", "System Architecture", "Performance Tuning"]
    },
    {
      company: "Ashesi University",
      role: "Library Work Study",
      period: "Jan 2025 — Present",
      description: "Managing large-scale information database systems and optimizing student resource access through digital automation.",
      skills: ["Information Management", "Database Systems"]
    },
    {
      company: "Twafoman SHS",
      role: "Teaching Assistant (Volunteer)",
      period: "Sep 2024 — Present",
      description: "Empowering the next generation of scholars through linguistic excellence and critical thinking frameworks.",
      skills: ["Communication", "Mentorship"]
    },
    {
      company: "Ashesi Student Council",
      role: "Academic & Welfare Member",
      period: "2023 — 2024",
      description: "Facilitated strategic transition plans for academic scheduling during unprecedented trimester shifts.",
      skills: ["Strategic Planning", "Leadership"]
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
  ventures: [
    {
      id: "mrika",
      name: "Mrika Studio",
      tagline: "WhatsApp AI Agents",
      description: "Leading the next wave of conversational AI for enterprise-scale WhatsApp automation and customer success.",
      link: "https://mrika.vercel.app/",
      accent: "from-blue-600 to-indigo-600"
    },
    {
      id: "perpway",
      name: "PERPway",
      tagline: "Community Logistics",
      description: "A centralized logistics and service hub tailored for high-density student communities in Ghana.",
      link: "https://perpway.app/",
      accent: "from-red-600 to-rose-600"
    },
    {
      id: "fr3doctor",
      name: "Fr3doctor",
      tagline: "Lyluhealth Ecosystem",
      description: "Inclusive healthcare solutions bridging diagnostics and accessibility through voice-first technology.",
      link: "#",
      accent: "from-emerald-600 to-teal-600"
    },
    {
      id: "petals",
      name: "Lettered Petals",
      tagline: "Creative Visual Arts",
      description: "A digital-first agency celebrating floral aesthetics through visual identity and layout design.",
      link: "#",
      accent: "from-purple-600 to-pink-600"
    }
  ],
  projects: [
    {
      id: "laundry",
      title: "Laundrosphere",
      category: "Operations",
      description: "Comprehensive digital management system for operational efficiency in service sectors.",
      image: "https://images.unsplash.com/photo-1545173153-5205932968ce?auto=format&fit=crop&q=80&w=1200",
      link: "https://github.com/Rose-Alice18/LaundroSphere",
      year: "2024"
    },
    {
      id: "doc-ai",
      title: "Doctor AI",
      category: "HealthTech",
      description: "AI-powered medical consultation assistant using speech-to-text for enhanced patient interaction.",
      image: "https://images.unsplash.com/photo-1531746790731-6c087fecd05a?auto=format&fit=crop&q=80&w=1200",
      link: "https://github.com/Rose-Alice18/",
      year: "2024"
    },
    {
      id: "chatchain",
      title: "ChatChain AI",
      category: "LLM Engineering",
      description: "Chain-of-thought processing platform for complex AI communication sequences.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200",
      link: "https://github.com/Rose-Alice18/ChatChain",
      year: "2024"
    },
    {
      id: "scrib",
      title: "Scrib",
      category: "Information Systems",
      description: "Advanced documentation framework for architectural and engineering workflows.",
      image: "https://images.unsplash.com/photo-1455849318743-b2233052fcff?auto=format&fit=crop&q=80&w=1200",
      link: "#",
      year: "2024"
    },
    {
      id: "pharmavault",
      title: "PharmaVault",
      category: "Data Security",
      description: "Securing pharmacological records through distributed high-performance architectures.",
      image: "https://images.unsplash.com/photo-1587854680352-936b22b91030?auto=format&fit=crop&q=80&w=1200",
      link: "#",
      year: "2024"
    },
    {
      id: "hutte",
      title: "Hutte House",
      category: "Design",
      description: "Experimental architecture exploring the intersection of modularity and digital twins.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200",
      link: "#",
      year: "2023"
    }
  ],
  stack: [
    { name: "React", icon: SiReact },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "TypeScript", icon: SiTypescript },
    { name: "Node.js", icon: SiNodedotjs },
    { name: "Python", icon: SiPython },
    { name: "Flutter", icon: SiFlutter },
    { name: "MySQL", icon: SiMysql },
    { name: "PostgreSQL", icon: SiPostgresql },
    { name: "Tailwind", icon: SiTailwindcss },
    { name: "Framer", icon: SiFramer },
    { name: "Docker", icon: SiDocker },
    { name: "Figma", icon: SiFigma }
  ]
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
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-8 right-6 p-2 text-black"
            >
              <X size={32} />
            </button>
            {navItems.map((item, i) => (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 + 0.4 }}
              >
                <Link 
                  to={item.path} 
                  onClick={() => setIsOpen(false)}
                  className="text-7xl font-display font-black tracking-tighter leading-none hover:italic transition-all"
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const InteractivePortrait = ({ baseImage, revealImage }: { baseImage: string; revealImage: string }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, scale: 1 }}
      animate={{ opacity: 1, scale: 1 }}
      className="lg:col-span-5 relative group"
    >
      <motion.div 
        whileHover={{ scale: 1.02 }}
        className="relative aspect-[4/5] rounded-[3rem] md:rounded-[5rem] overflow-hidden shadow-2xl border border-white/5 cursor-none"
      >
        {/* Base Image */}
        <img 
          src={baseImage} 
          alt="Roseline Base"
          className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 contrast-125"
        />

        {/* Technical Reveal */}
        <motion.div
          className="absolute inset-0 pointer-events-none z-20"
          animate={{ 
            opacity: isHovered ? 1 : 0,
            WebkitMaskImage: `radial-gradient(circle 180px at ${position.x}px ${position.y}px, black 30%, transparent 100%)`
          }}
          style={{
            maskImage: `radial-gradient(circle 180px at ${position.x}px ${position.y}px, black 30%, transparent 100%)`
          }}
          transition={{ opacity: { duration: 0.3 } }}
        >
          <img 
            src={revealImage} 
            alt="Roseline Reveal"
            className="w-full h-full object-cover brightness-110 contrast-110"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-30" />
        
        <div className="absolute bottom-12 left-12 z-40">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40 mb-2">Systems Architect</p>
          <p className="text-xl font-display font-medium">Inside the Vision</p>
        </div>

        {/* Interaction Tracker */}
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
      
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-6 -right-6 bg-white text-black px-6 py-4 rounded-3xl font-display font-black text-[9px] tracking-widest z-50 shadow-2xl"
      >
        MASTERCARDFDN. SCHOLAR
      </motion.div>
    </motion.div>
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

// --- PAGES ---

const Home = () => {
  return (
    <PageTransition>
      <div className="max-w-[1440px] mx-auto px-6 pt-40 md:pt-60 pb-40">
        <section className="mb-64">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="flex items-center gap-4 mb-8 opacity-40">
                  <span className="w-12 h-[1px] bg-white" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Founder • Engineer • Visionary</span>
                </div>
                <h1 className="text-7xl md:text-[10vw] lg:text-[9rem] font-display font-black tracking-tight leading-[0.8] mb-12">
                  ROSE <br />
                  <span className="text-transparent border-white/20 [-webkit-text-stroke:1px_rgba(255,255,255,0.2)]">TSATSU</span>
                </h1>
                <p className="text-xl md:text-4xl font-light text-white/50 max-w-3xl leading-[1.2] text-balance mb-20 md:pr-12">
                  Architecting the future of <span className="text-white italic">inclusive digital systems</span> and AI-powered accessibility solutions.
                </p>
                
                <div className="flex flex-wrap gap-12 items-center">
                   <Link 
                    to="/work" 
                    className="group flex items-center gap-6"
                  >
                    <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                      <ArrowRight size={32} />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-[0.3em]">View Ventures</span>
                  </Link>
                  <div className="flex gap-10">
                    <a href={DATA.contact.linkedin} target="_blank" rel="noreferrer" className="text-white/40 hover:text-white transition-all transform hover:scale-125"><Linkedin size={24} /></a>
                    <a href={DATA.contact.github} target="_blank" rel="noreferrer" className="text-white/40 hover:text-white transition-all transform hover:scale-125"><Github size={24} /></a>
                    <a href={`mailto:${DATA.contact.email}`} className="text-white/40 hover:text-white transition-all transform hover:scale-125"><Mail size={24} /></a>
                  </div>
                </div>
              </motion.div>
            </div>
            
            <InteractivePortrait 
              baseImage={DATA.profileImage} 
              revealImage={DATA.altImage} 
            />
          </div>
        </section>

        {/* Venture Ecosystem - Bento Grid */}
        <section className="mb-64">
           <div className="flex justify-between items-end mb-24">
              <div className="max-w-xl">
                 <p className="text-[10px] font-bold uppercase tracking-[0.5em] opacity-40 mb-6">Building The Future</p>
                 <h2 className="text-5xl md:text-7xl font-display font-black tracking-tighter italic">Venture <br /> Ecosystem.</h2>
              </div>
              <div className="hidden md:block">
                 <p className="max-w-xs text-sm text-white/40 leading-relaxed font-light">
                    A portfolio of high-impact ventures focused on accessibility, logistics, and artificial intelligence.
                 </p>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
              {DATA.ventures.map((venture, i) => (
                <motion.a
                  key={venture.id}
                  href={venture.link}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -10 }}
                  transition={{ delay: i * 0.1 }}
                  className={cn(
                    "relative overflow-hidden group p-12 rounded-[3.5rem] bg-white/[0.03] border border-white/5 flex flex-col justify-between aspect-square md:aspect-auto",
                    i === 0 ? "lg:col-span-8 lg:h-[500px]" : i === 1 ? "lg:col-span-4" : i === 2 ? "lg:col-span-5 lg:h-[450px]" : "lg:col-span-7"
                  )}
                >
                  <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${venture.accent} opacity-0 group-hover:opacity-20 blur-[100px] transition-opacity duration-[1s]`} />
                  
                  <div>
                    <div className="flex justify-between items-start mb-12">
                       <div className="w-16 h-16 rounded-3xl bg-white/[0.05] border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                          {i === 0 ? <Volume2 /> : i === 1 ? <Plus /> : i === 2 ? <VolumeX /> : <Navigation />}
                       </div>
                       <ArrowUpRight className="opacity-0 group-hover:opacity-40 transition-opacity" />
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-40 mb-4">{venture.tagline}</p>
                    <h3 className="text-4xl md:text-6xl font-display font-black tracking-tighter mb-8">{venture.name}</h3>
                  </div>
                  <p className="text-xl md:text-2xl font-light text-white/50 max-w-sm leading-tight leading-relaxed">
                    {venture.description}
                  </p>
                </motion.a>
              ))}
           </div>
        </section>

        {/* Visual Philosophy Section */}
        <section className="mb-64 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
           <div className="order-2 lg:order-1">
              <div className="relative aspect-video rounded-[4rem] overflow-hidden border border-white/5">
                 <img 
                  src={DATA.altImage} 
                  alt="Visual Design"
                  className="w-full h-full object-cover grayscale brightness-110 hover:grayscale-0 transition-all duration-[2s]"
                />
                 <div className="absolute inset-0 bg-black/40 mix-blend-overlay" />
              </div>
           </div>
           <div className="order-1 lg:order-2 space-y-12">
              <p className="text-[10px] font-bold uppercase tracking-[0.5em] opacity-40">The Vision</p>
              <h2 className="text-5xl md:text-8xl font-display font-black tracking-tighter leading-none">
                 Where <span className="italic opacity-50">Logic</span> <br /> Meets <span className="text-transparent [-webkit-text-stroke:1px_white]">Art.</span>
              </h2>
              <p className="text-2xl text-white/50 leading-relaxed font-light italic">
                 "I believe accessibility isn't a feature—it's a human right. Every line of code I write is a step toward a more inclusive digital world where voice, sight, and touch are treated with equal reverence."
              </p>
              <div className="flex gap-8 items-center pt-8">
                 <span className="text-[10px] font-bold uppercase tracking-widest opacity-20">— ROS TSATSU</span>
                 <div className="h-[1px] flex-1 bg-white/10" />
              </div>
           </div>
        </section>

        {/* Visions in Frame - Deep Interactive Section */}
        <section className="mb-64">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <motion.div 
                whileHover={{ scale: 0.98 }}
                className="relative aspect-square rounded-[4rem] overflow-hidden group cursor-none"
              >
                 <img 
                  src={DATA.profileImage} 
                  alt="Portrait 1"
                  className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-125 grayscale group-hover:grayscale-0"
                />
                 <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                    <p className="text-black font-display font-black text-4xl tracking-tighter mix-blend-difference">CREATIVE</p>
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
                 <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                    <p className="text-black font-display font-black text-4xl tracking-tighter mix-blend-difference">ENGINEER</p>
                 </div>
              </motion.div>
           </div>
        </section>

        {/* Tech Stack Scrolling Loop */}
        <section className="mb-64 overflow-hidden py-24 border-y border-white/5">
           <p className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-20 text-center mb-16">Global Stack • {DATA.stack.length} Core Technologies</p>
           <div className="flex gap-24 items-center">
             <motion.div 
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="flex gap-24 whitespace-nowrap"
             >
                {[...DATA.stack, ...DATA.stack].map((item, i) => (
                  <div key={i} className="flex items-center gap-8 group">
                    <div className="text-white/20 group-hover:text-white group-hover:scale-125 transition-all duration-700">
                      <item.icon size={50} />
                    </div>
                    <span className="text-3xl font-display font-black tracking-tighter opacity-10 group-hover:opacity-100 transition-opacity uppercase">{item.name}</span>
                  </div>
                ))}
             </motion.div>
           </div>
        </section>
      </div>
    </PageTransition>
  );
};

const Work = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <PageTransition>
      <div className="max-w-[1440px] mx-auto px-6 h-screen flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 aspect-[16/9] rounded-[4rem] overflow-hidden relative shadow-2xl group border border-white/5">
            <AnimatePresence mode="wait">
              <motion.img 
                key={activeIndex}
                src={DATA.projects[activeIndex].image}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="w-full h-full object-cover brightness-50"
              />
            </AnimatePresence>
            <div className="absolute inset-0 p-12 md:p-24 flex flex-col justify-end bg-gradient-to-t from-black via-black/20 to-transparent">
               <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
               >
                 <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-xl group-hover:bg-white group-hover:text-black transition-all duration-500">
                       <Play size={28} className="ml-1 fill-current" />
                    </div>
                    <div>
                       <p className="text-[10px] font-bold uppercase tracking-[0.5em] opacity-40 mb-2">Project Case Study</p>
                       <p className="text-sm font-bold uppercase tracking-widest">{DATA.projects[activeIndex].year} • {DATA.projects[activeIndex].category}</p>
                    </div>
                 </div>
               </motion.div>
            </div>
            {/* Project Quick Select Overlay */}
            <div className="absolute bottom-12 right-12 hidden md:flex flex-col gap-4 z-20">
              {DATA.projects.map((proj, i) => (
                <button
                  key={proj.id}
                  onClick={() => setActiveIndex(i)}
                  className={cn(
                    "w-3 h-3 rounded-full transition-all duration-500",
                    activeIndex === i ? "bg-white scale-150" : "bg-white/20 hover:bg-white/40"
                  )}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 pl-0 lg:pl-16 space-y-12">
            <div className="space-y-12">
               <div className="opacity-20 text-[10px] font-bold uppercase tracking-[0.4em]">0{activeIndex + 1} / 0{DATA.projects.length}</div>
               <AnimatePresence mode="wait">
                 <motion.div
                   key={activeIndex}
                   initial={{ opacity: 0, x: 40 }}
                   animate={{ opacity: 1, x: 0 }}
                   exit={{ opacity: 0, x: -40 }}
                   transition={{ duration: 0.6 }}
                   className="space-y-10"
                 >
                   <h3 className="text-6xl md:text-8xl font-display font-black tracking-tighter leading-[0.8] italic">
                     {DATA.projects[activeIndex].title}
                   </h3>
                   <p className="text-2xl text-white/40 leading-tight font-light font-display max-w-sm">
                     {DATA.projects[activeIndex].description}
                   </p>
                   <div className="pt-12">
                      <a 
                        href={DATA.projects[activeIndex].link}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center gap-8"
                      >
                         <span className="text-xs font-bold uppercase tracking-[0.4em] group-hover:tracking-[1em] transition-all duration-500">View Interaction</span>
                         <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                           <ArrowUpRight size={28} />
                         </div>
                      </a>
                   </div>
                 </motion.div>
               </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

const About = () => {
  return (
    <PageTransition>
      <div className="max-w-[1440px] mx-auto px-6 py-40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
          <div className="lg:col-span-5 space-y-12 lg:sticky lg:top-40">
             <h2 className="text-7xl md:text-9xl font-display font-black tracking-tighter leading-[0.8] mb-12">The <br /><span className="opacity-10">Journey.</span></h2>
             <div className="aspect-[4/5] rounded-[4rem] overflow-hidden mb-12 border border-white/5 relative group">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={DATA.altImage} 
                  alt="Roseline Dzidzeme" 
                  className="w-full h-full object-cover grayscale brightness-110 contrast-125 hover:grayscale-0 transition-all duration-[2s]"
                />
             </div>
             
             <div className="p-12 rounded-[3.5rem] bg-white/[0.03] border border-white/5 space-y-8">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500">
                      <Plus size={20} />
                   </div>
                   <p className="text-xs font-bold uppercase tracking-widest">Scholarship Recognition</p>
                </div>
                <p className="text-2xl font-display font-black tracking-tighter italic leading-none">MasterCard Foundation Scholar</p>
                <p className="text-sm text-white/40 leading-relaxed font-light">
                   Selected as part of a global cohort of young leaders committed to driving transformative change across the African continent.
                </p>
             </div>
          </div>

          <div className="lg:col-span-7 space-y-40">
            <section className="space-y-16">
               <p className="text-[10px] font-bold uppercase tracking-[0.5em] opacity-40">Biography</p>
               <h3 className="text-4xl md:text-6xl font-display font-black tracking-tight max-w-2xl">
                  Building at the intersection of <span className="text-white italic">Human Needs</span> and <span className="text-transparent [-webkit-text-stroke:1px_white]">Machine Logic</span>.
               </h3>
               <p className="text-xl text-white/50 leading-relaxed font-light max-w-3xl">
                  As a Management and Information Systems student at Ashesi University, my academic focus is matched only by my entrepreneurial drive. I specialize in architecting systems that don't just solve problems, but do so with a deep empathy for the end-user. From AI-driven healthcare chatbots to student-centric logistics hubs, my work is a testament to the power of purposeful technology.
               </p>
            </section>

            <section className="pt-24 border-t border-white/5">
                <p className="text-[10px] font-bold uppercase tracking-[0.5em] opacity-40 mb-20">Experience Timeline</p>
                <div className="space-y-32">
                  {DATA.experience.map((exp, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="group flex gap-12"
                    >
                       <div className="hidden md:block text-[10px] font-bold tracking-[0.4em] opacity-20 pt-2 uppercase min-w-[120px]">{exp.period.split('—')[0]}</div>
                       <div className="space-y-6 flex-1">
                          <h4 className="text-4xl font-display font-bold tracking-tight group-hover:italic transition-all duration-500">{exp.role}</h4>
                          <p className="text-xs font-bold uppercase tracking-[0.3em] opacity-40">{exp.company}</p>
                          <p className="text-xl text-white/40 leading-tight font-light max-w-xl group-hover:text-white/70 transition-colors">
                            {exp.description}
                          </p>
                          <div className="flex flex-wrap gap-3 pt-4">
                             {exp.skills.map(s => (
                               <span key={s} className="text-[9px] font-bold uppercase tracking-widest px-4 py-2 rounded-full bg-white/[0.05] border border-white/10">{s}</span>
                             ))}
                          </div>
                       </div>
                    </motion.div>
                  ))}
                </div>
            </section>

             <section className="pt-24 border-t border-white/5">
                <p className="text-[10px] font-bold uppercase tracking-[0.5em] opacity-40 mb-20">Academic Foundation</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
                   {DATA.education.map((edu, i) => (
                     <div key={i} className="space-y-6">
                        <h4 className="text-3xl font-display font-bold tracking-tight">{edu.degree}</h4>
                        <p className="text-xs font-bold uppercase tracking-widest opacity-40">{edu.institution}</p>
                        <p className="text-xs opacity-60 font-medium tracking-widest">{edu.year}</p>
                        {edu.status && <p className="text-xs text-white/40 italic">{edu.status}</p>}
                        {edu.note && <p className="text-xs text-white/40 italic">{edu.note}</p>}
                     </div>
                   ))}
                </div>
             </section>

             <section className="pt-24 border-t border-white/5 space-y-12">
                <p className="text-[10px] font-bold uppercase tracking-[0.5em] opacity-40">Creative Philosophy</p>
                <div className="p-12 md:p-16 rounded-[4rem] bg-white/[0.02] border border-white/5">
                   <p className="text-3xl md:text-5xl font-display font-black tracking-tighter leading-none mb-12">Beyond the <span className="opacity-10">Code.</span></p>
                   <p className="text-xl text-white/50 leading-relaxed font-light">
                      When I'm not architecting systems, you'll find me at the <span className="text-white font-medium">piano</span> searching for the perfect melody or exploring new creative tools to bridge the gap between art and logic. My background in Creative Arts continues to inform my approach to UI/UX, ensuring that every interface is as beautiful as it is functional.
                   </p>
                </div>
             </section>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

const Contact = () => {
  return (
    <PageTransition>
      <div className="h-screen flex flex-col justify-center items-center px-6 overflow-hidden">
        <motion.div 
           initial={{ opacity: 0, scale: 0.8 }}
           animate={{ opacity: 1, scale: 1 }}
           className="relative text-center z-10"
        >
          <div className="mb-8 opacity-20">
             <span className="text-[10px] font-bold uppercase tracking-[1em]">Get In Touch</span>
          </div>
          <h2 className="text-[12vw] md:text-[10rem] font-display font-black tracking-tighter leading-none mb-20">
            CONNECT<span className="text-transparent border-white/20 [-webkit-text-stroke:1px_rgba(255,255,255,0.2)]">.</span>
          </h2>
          
          <div className="flex flex-col md:flex-row gap-12 md:gap-24 items-center justify-center">
             <a href={`mailto:${DATA.contact.email}`} className="text-3xl md:text-5xl font-light hover:italic hover:opacity-50 transition-all border-b border-white/20 pb-4">
                {DATA.contact.email}
             </a>
             <div className="flex gap-12">
                <a href={DATA.contact.linkedin} target="_blank" rel="noreferrer" className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-500">
                   <Linkedin size={24} />
                </a>
                <a href={DATA.contact.github} target="_blank" rel="noreferrer" className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-500">
                   <Github size={24} />
                </a>
             </div>
          </div>
        </motion.div>
        
        {/* Abstract Background Element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-[0.03]">
           <div className="w-full h-full flex items-center justify-center">
               <h3 className="text-[30vw] font-black rotate-90 leading-none">RT</h3>
           </div>
        </div>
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
        <Navbar />
        
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </AnimatePresence>

        <footer className="w-full px-6 py-20 mt-40 border-t border-white/5 opacity-20 hover:opacity-100 transition-opacity">
           <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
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
