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

  const toggle = () => {
    setInvite(false);
    if (playing) controls.current.stop(); else controls.current.play();
  };
  const inviting = invite && !playing && pathname === "/";

  // Always in sight. On the Story page it is small and sits beside the controls; on phones elsewhere it keeps to the right, clear of the words (on Work the row of names leaves room for it on the left)
  const story = pathname === "/about";
  const icon = story ? 16 : 20;

  return (
    <button type="button" onClick={toggle} aria-pressed={playing} aria-label="Play music"
      className={
        (story ? "left-8 p-[10px] " : "p-4 md:left-8 max-md:p-3 max-md:bg-[#0c0c0f]/85 " + (pathname === "/work" ? "max-md:left-8 " : "max-md:right-5 ")) +
        "group site-chrome fixed bottom-8 z-50 rounded-full border transition-all duration-500 backdrop-blur-sm " +
        (playing ? "bg-white! text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.3)]" : inviting ? "border-white/60 text-white" : "border-white/20 text-white/50 hover:border-white/50 max-md:border-white/40 max-md:text-white/90")
      }>
      {playing ? (
        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }}><Volume2 size={icon} /></motion.div>
      ) : <VolumeX size={icon} />}
      {/* Beside the button on phones; above it on wide screens, where the hero's words are beside it */}
      <span aria-hidden className={"absolute whitespace-nowrap text-sm lg:text-[13px] font-semibold text-white pointer-events-none transition-opacity duration-500 max-md:right-full max-md:mr-3 md:left-full top-1/2 -translate-y-1/2 md:ml-3 lg:left-0 lg:top-auto lg:bottom-full lg:translate-y-0 lg:ml-0 lg:mb-2 " + (inviting ? "opacity-100" : "opacity-0")}>Play music</span>
    </button>
  );
};
