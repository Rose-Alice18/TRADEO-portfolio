import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { SkipForward, Volume2, VolumeX } from "lucide-react";
import { gsap } from "gsap";

// The songs, played one after another and then from the first again. She supplied these three.
// Two were uploaded as .m4a; asking Cloudinary for .mp3 makes them play in every browser (VS Code's skipped them).
// The volumes differ because the recordings do: together they sound equally loud.
const CLOUD = "https://res.cloudinary.com/dimixdrfu/video/upload/";
const SONGS = [
  { src: CLOUD + "v1798401671/he-whi-e-woodkid-run-boy-run-instrumental-slowed-reverb_kh9arj.mp3", volume: 0.32 },
  { src: CLOUD + "v1798401672/xcxcameo-olivia-rodrigo-honeybee-instrumental_bxzayh.mp3", volume: 0.25 },
  { src: CLOUD + "v1798401672/07_-_Training_Wheels_Instrumental_abhoph.mp3", volume: 0.2 },
];

/** Anything else that makes sound calls this first, so two songs never play at once. */
export const quietSiteMusic = () => window.dispatchEvent(new Event("site-music-quiet"));

/** Site music: off until someone presses the button. At the top of the home page a small label invites them to. */
export const MusicPlayer = () => {
  const [playing, setPlaying] = useState(false);
  const [invite, setInvite] = useState(true);
  const { pathname } = useLocation();
  const controls = useRef({ play: () => {}, stop: () => {}, next: () => {} });

  useEffect(() => {
    const audio = new Audio();
    audio.preload = "none"; // nothing is downloaded unless it's wanted
    audio.src = SONGS[0].src;
    audio.volume = 0;
    let wanted = false, song = 0, failed = 0;

    const play = () => {
      wanted = true;
      setPlaying(true);
      const mine = song;
      audio.play().then(() => {
        failed = 0;
        if (wanted) gsap.to(audio, { volume: SONGS[song].volume, duration: 1.5, ease: "none", overwrite: true });
        else audio.pause();
      }, () => {
        if (!wanted || mine !== song) return; // turned off, or already on to another song
        // A song that won't load is skipped; if none will, the button goes back to off
        if (audio.error && ++failed < SONGS.length) next();
        else { wanted = false; failed = 0; setPlaying(false); }
      });
    };
    const next = () => {
      song = (song + 1) % SONGS.length;
      gsap.killTweensOf(audio);
      audio.volume = 0;
      audio.src = SONGS[song].src;
      if (wanted) play();
    };
    const stop = () => {
      wanted = false;
      setPlaying(false);
      gsap.to(audio, { volume: 0, duration: 0.4, ease: "none", overwrite: true, onComplete: () => audio.pause() });
    };
    controls.current = { play, stop, next }; // off and on again carries on with the same song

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
    audio.addEventListener("ended", next);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      removeEventListener("scroll", onScroll);
      removeEventListener("site-music-quiet", stop);
      audio.removeEventListener("ended", next);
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
    <div className={"fixed bottom-8 z-50 " + (story ? "left-8" : "md:left-8 " + (pathname === "/work" ? "max-md:left-8" : "max-md:right-5"))}>
    <button type="button" onClick={toggle} aria-pressed={playing} aria-label="Play music"
      className={
        (story ? "p-[10px] " : "p-4 max-md:p-3 max-md:bg-[#0c0c0f]/85 ") +
        "group site-chrome relative block rounded-full border transition-all duration-500 backdrop-blur-sm " +
        (playing ? "bg-white! text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.3)]" : inviting ? "border-white/60 text-white" : "border-white/20 text-white/50 hover:border-white/50 max-md:border-white/40 max-md:text-white/90")
      }>
      {playing ? (
        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }}><Volume2 size={icon} /></motion.div>
      ) : <VolumeX size={icon} />}
      {/* Beside the button on phones; above it on wide screens, where the hero's words are beside it */}
      <span aria-hidden className={"absolute whitespace-nowrap text-sm lg:text-[13px] font-semibold text-white pointer-events-none transition-opacity duration-500 max-md:right-full max-md:mr-3 md:left-full top-1/2 -translate-y-1/2 md:ml-3 lg:left-0 lg:top-auto lg:bottom-full lg:translate-y-0 lg:ml-0 lg:mb-2 " + (inviting ? "opacity-100" : "opacity-0")}>Play music</span>
    </button>
    {/* Next song: tiny, above the button, and only while music plays. On phones the Work page has no room for it. */}
    {playing && (
      <button type="button" onClick={() => controls.current.next()} aria-label="Next song" title="Next song"
        className={"site-chrome absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full border border-white/30 bg-[#0c0c0f]/85 grid place-items-center text-white/80 hover:text-white hover:border-white/70 transition-colors before:absolute before:-inset-x-2 before:-top-3 before:-bottom-1 " + (pathname === "/work" ? "max-md:hidden" : "")}>
        <SkipForward size={11} fill="currentColor" aria-hidden />
      </button>
    )}
    </div>
  );
};
