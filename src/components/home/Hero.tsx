import * as React from "react";
import { Link } from "@tanstack/react-router";
import { Pause, Play, Volume2, VolumeX, Calendar } from "lucide-react";

import { Glyph } from "@/components/common/BuilderArt";
import { WhatsAppIcon } from "@/components/ui/icons";
import { HERO_CONFIG, SITE_CONFIG } from "@/lib/constants";

interface HeroProps {
  /**
   * Optional custom video URL. Defaults to HERO_CONFIG.videoUrl from constants.ts.
   * You can pass an external MP4/WebM URL or a local path like "/hero/hero-bg.mp4"
   */
  videoUrl?: string;
}

export function Hero({ videoUrl = HERO_CONFIG.videoUrl }: HeroProps) {
  const [isMuted, setIsMuted] = React.useState(true);
  const [isPaused, setIsPaused] = React.useState(true);
  const [started, setStarted] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const posterRef = React.useRef<HTMLImageElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const sectionRef = React.useRef<HTMLElement>(null);
  const wantsPlayback = React.useRef(false);

  // A fast start needs no indicator. Never leave a spinner on a stalled connection.
  React.useEffect(() => {
    if (isPaused || started) return;
    const show = window.setTimeout(() => setLoading(true), 300);
    const hide = window.setTimeout(() => setLoading(false), 5500);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
      setLoading(false);
    };
  }, [isPaused, started]);

  function play(video: HTMLVideoElement) {
    wantsPlayback.current = true;
    setIsPaused(false);
    video.play().catch((error) => {
      if (error.name === "AbortError") return;
      wantsPlayback.current = false;
      setIsPaused(true);
      video.muted = true;
      setIsMuted(true);
    });
  }

  React.useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;
    video.volume = 0.5;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (
      navigator as Navigator & { connection?: { saveData: boolean } }
    ).connection;
    const poster = posterRef.current;
    let automatic =
      !motion.matches && !connection?.saveData && !wantsPlayback.current;
    let visible = false;
    let ready = false;
    function sync() {
      if (!video) return;
      if (wantsPlayback.current) automatic = false;
      if (!visible || document.hidden) {
        video.pause();
        video.muted = true;
        setIsMuted(true);
      } else if (wantsPlayback.current || (automatic && ready)) {
        automatic = false;
        play(video);
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.15;
        sync();
      },
      { threshold: [0, 0.15] },
    );
    observer.observe(section);
    const loaded = () => {
      ready = true;
      sync();
    };
    const reduce = () => {
      if (!motion.matches) return;
      automatic = false;
      wantsPlayback.current = false;
      video.pause();
      setIsPaused(true);
    };
    if (!poster || poster.complete) loaded();
    else {
      poster.addEventListener("load", loaded);
      poster.addEventListener("error", loaded);
    }
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", reduce);
    return () => {
      observer.disconnect();
      poster?.removeEventListener("load", loaded);
      poster?.removeEventListener("error", loaded);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", reduce);
      video.pause();
    };
  }, [videoUrl]);

  function playbackFailed() {
    wantsPlayback.current = false;
    videoRef.current?.pause();
    setStarted(false);
    setIsPaused(true);
    setIsMuted(true);
  }

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (isPaused) play(video);
    else {
      wantsPlayback.current = false;
      video.pause();
      setIsPaused(true);
    }
  }
  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
    if (!video.muted && isPaused) play(video);
  }

  return (
    <section
      ref={sectionRef}
      className="blueprint-grid relative min-h-[calc(100vh-4rem)] w-full flex flex-col justify-end overflow-hidden bg-[#0D0D0D] text-white"
    >
      {/* ========================================================================= */}
      {/* SOUND TOGGLE BUTTON (Default Enabled)                                     */}
      {/* ========================================================================= */}
      <div className="absolute top-6 right-4 sm:top-8 sm:right-8 z-30 flex items-center gap-2">
        <button
          onClick={togglePlayback}
          className="flex items-center gap-2 px-3.5 py-2 bg-[#0D0D0D]/85 hover:bg-[#151515] border border-white/20 hover:border-[#FF9900]/60 text-xs font-mono text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9900] backdrop-blur-md cursor-pointer rounded-[2px] select-none"
          aria-label={
            isPaused ? "Play background video" : "Pause background video"
          }
          title={isPaused ? "Play background video" : "Pause background video"}
        >
          {isPaused ? (
            <Play className="w-4 h-4" />
          ) : (
            <Pause className="w-4 h-4" />
          )}
          <span className="hidden sm:inline">
            {isPaused ? "Play" : "Pause"}
          </span>
        </button>
        <button
          onClick={toggleSound}
          className="flex items-center gap-2 px-3.5 py-2 bg-[#0D0D0D]/85 hover:bg-[#151515] border border-white/20 hover:border-[#FF9900]/60 text-xs font-mono text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9900] backdrop-blur-md cursor-pointer rounded-[2px] group select-none"
          aria-label={isMuted ? "Enable sound" : "Mute sound"}
          title={isMuted ? "Click to enable sound" : "Click to mute sound"}
        >
          {isMuted ? (
            <>
              <VolumeX className="w-4 h-4 text-slate-400 group-hover:text-white" />
              <span className="text-slate-300 group-hover:text-white">
                Sound: OFF
              </span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-[#FF9900] " />
              <span className="text-white font-bold">Sound: ON</span>
              <span className="w-1.5 h-1.5 bg-accent inline-block ml-0.5" />
            </>
          )}
        </button>
      </div>

      {/* ========================================================================= */}
      {/* BACKGROUND VIDEO LAYER - Clean, Vibrant, Unobstructed                     */}
      {/* ========================================================================= */}
      <img
        ref={posterRef}
        src="/hero/signal-poster.webp"
        alt=""
        fetchPriority="high"
        className={`absolute inset-0 size-full object-cover pointer-events-none motion-safe:transition-opacity motion-safe:duration-300 ${started ? "opacity-0" : "opacity-85"}`}
      />
      {loading && !started && !isPaused && (
        <div
          aria-hidden="true"
          className="hero-loader absolute top-8 left-4 z-20 flex pointer-events-none sm:top-8 sm:left-8"
        >
          {[4, 3, 5, 1, 2].map((index) => (
            <Glyph key={index} index={index} className="size-4 sm:size-8" />
          ))}
        </div>
      )}
      {videoUrl ? (
        <video
          ref={videoRef}
          src={videoUrl === HERO_CONFIG.videoUrl ? undefined : videoUrl}
          muted={isMuted}
          loop
          playsInline
          preload="none"
          onPlaying={() => setStarted(true)}
          onError={playbackFailed}
          className={`absolute inset-0 size-full object-cover pointer-events-none motion-safe:transition-opacity motion-safe:duration-300 ${started ? "opacity-85" : "opacity-0"}`}
        >
          {videoUrl === HERO_CONFIG.videoUrl && (
            <>
              <source
                media="(width < 40rem)"
                src={HERO_CONFIG.mobileVideoUrl}
                type="video/mp4"
              />
              <source src={HERO_CONFIG.videoUrl} type="video/webm" />
              <source
                onError={playbackFailed}
                src={HERO_CONFIG.videoFallbackUrl}
                type="video/mp4"
              />
            </>
          )}
        </video>
      ) : null}

      {/* Top subtle fade to keep navbar navigation readable */}
      <div className="absolute inset-x-0 top-0 h-28 sm:h-36 hero-top-scrim z-10 pointer-events-none" />

      {/* ========================================================================= */}
      {/* BOTTOM DARK FADING OVERLAY FOR THE VIDEO                                 */}
      {/* Mathematically eased multi-stop scrim gradient for ultra-smooth fading    */}
      {/* ========================================================================= */}
      <div className="absolute inset-x-0 bottom-0 h-[72%] sm:h-[78%] lg:h-[84%] hero-bottom-scrim z-10 pointer-events-none" />

      {/* ========================================================================= */}
      {/* BOTTOM SECTION: HEADLINE, DESCRIPTION & DUAL ACTION CTAS                 */}
      {/* ========================================================================= */}
      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20 pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end justify-between">
          {/* Bottom Left: Headline & Body Copy */}
          <div className="lg:col-span-8 space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-display leading-[1.08] text-balance">
              {SITE_CONFIG.tagline}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 font-sans max-w-2xl leading-relaxed text-pretty">
              {SITE_CONFIG.description}
            </p>
          </div>

          {/* Bottom Right: Dual Student Action CTAs */}
          <div className="lg:col-span-4 flex flex-wrap items-center lg:justify-end gap-3.5">
            {/* Primary CTA (WhatsApp Channel) */}
            <a
              href={SITE_CONFIG.links.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3.5 bg-[#FF9900] hover:bg-[#FF9900]/90 text-[#0D0D0D] text-sm font-mono font-bold tracking-wider uppercase transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9900] active:scale-[0.96] rounded-[2px] cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#0D0D0D]" />
              <span>Follow on WhatsApp</span>
            </a>

            {/* Secondary CTA (Explore Workshops) */}
            <Link
              to="/events/"
              className="flex items-center gap-2 px-6 py-3.5 bg-[#0D0D0D]/80 hover:bg-white/10 border border-white/25 hover:border-white text-white text-sm font-mono font-semibold tracking-wider uppercase transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF9900] active:scale-[0.96] rounded-none cursor-pointer backdrop-blur-sm"
            >
              <Calendar className="w-4 h-4 text-[#FF9900]" />
              <span>View Workshops</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
