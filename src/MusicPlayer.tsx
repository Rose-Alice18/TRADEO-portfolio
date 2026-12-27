import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { Volume2, VolumeX } from "lucide-react";
import { gsap } from "gsap";

// The song. To use another, put the file in public/audio and write its path here, e.g. "/audio/theme.mp3".
// It must be music she has the right to use on a public website.
const TRACK = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3";
const VOLUME = 0.25;

/** Anything else that makes sound calls this first, so two songs never play at once. */
export const quietSiteMusic = () => window.dispatchEvent(new Event("site-music-quiet"));

/** Site music: off until someone presses the button. At the top of the home page a small label invites them to. */
export const MusicPlayer = () => {
  const [playing, setPlaying] = useState(false);
  const [invite, setInvite] = useState(true);
  const [tucked, setTucked] = useState(false);
  const { pathname } = useLocation();
  const controls = useRef({ play: () => {}, stop: () => {} });

  useEffect(() => {
    const audio = new Audio();
    audio.preload = "none"; // nothing is downloaded unless it's wanted
    audio.src = TRACK;
    audio.loop = true;
    audio.volume = 0;
    let wanted = false;

    const play = () => {
      wanted = true;
      setPlaying(true);
      audio.play().then(() => {
        if (wanted) gsap.to(audio, { volume: VOLUME, duration: 1.5, ease: "none", overwrite: true });
        else audio.pause();
      }, () => { if (wanted) { wanted = false; setPlaying(false); } });
    };
    const stop = () => {
      wanted = false;
      setPlaying(false);
      gsap.to(audio, { volume: 0, duration: 0.4, ease: "none", overwrite: true, onComplete: () => audio.pause() });
    };
    controls.current = { play, stop };

    // Quiet while the visitor is in another tab, or while something else on the site is playing
    let resume = false;
    const onHide = () => {
      if (document.hidden) { resume = wanted; if (wanted) audio.pause(); }
      else if (resume) { resume = false; audio.play().catch(stop); }
    };
    const onScroll = () => { if (scrollY > 80) { setInvite(false); removeEventListener("scroll", onScroll); } };
    document.addEventListener("visibilitychange", onHide);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("site-music-quiet", stop);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      removeEventListener("scroll", onScroll);
      removeEventListener("site-music-quiet", stop);
      gsap.killTweensOf(audio);
      audio.pause();
      audio.removeAttribute("src");
    };
  }, []);

  // On phones the button would sit on the words being read: it leaves on the way down and returns on the way up
  useEffect(() => {
    let last = scrollY;
    setTucked(false);
    const onScroll = () => {
      const y = scrollY;
      if (y < 80) setTucked(false);
      else if (Math.abs(y - last) < 12) return;
      else setTucked(y > last);
      last = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [pathname]);

  const toggle = () => {
    setInvite(false);
    if (playing) controls.current.stop(); else controls.current.play();
  };
  const inviting = invite && !playing && pathname === "/";

  // It stays while a song is on, so it can always be stopped, and on the Story page, beside the play bar
  const away = tucked && !playing && pathname !== "/about";

  const icon = pathname === "/about" ? 16 : 20;

  return (
    <button type="button" onClick={toggle} aria-pressed={playing} aria-label="Play music"
      className={
        (away ? "max-md:opacity-0 max-md:invisible max-md:translate-y-4 " : "") +
        (pathname === "/about" ? "p-[10px] " : "p-4 ") + // smaller on the Story page, to match its controls
        "group site-chrome fixed bottom-8 left-8 z-50 rounded-full border transition-all duration-500 backdrop-blur-sm " +
        (playing ? "bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.3)]" : inviting ? "border-white/60 text-white" : "border-white/20 text-white/50 hover:border-white/50")
      }>
      {playing ? (
        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }}><Volume2 size={icon} /></motion.div>
      ) : <VolumeX size={icon} />}
      {/* Beside the button on phones; above it on wide screens, where the hero's words are beside it */}
      <span aria-hidden className={"absolute whitespace-nowrap text-sm lg:text-[13px] font-semibold text-white pointer-events-none transition-opacity duration-500 left-full top-1/2 -translate-y-1/2 ml-3 lg:left-0 lg:top-auto lg:bottom-full lg:translate-y-0 lg:ml-0 lg:mb-2 " + (inviting ? "opacity-100" : "opacity-0")}>Play music</span>
    </button>
  );
};
