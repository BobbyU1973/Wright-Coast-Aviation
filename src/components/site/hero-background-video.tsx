"use client";

import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const videoPath = "/videos/wca-homepage-loop-v1.mp4";
const posterPath = "/images/wca-homepage-video-poster.jpg";

function playVideo(player: HTMLVideoElement, onBlocked: () => void) {
  player.muted = true;
  if (!player.hasAttribute("src") || player.error) player.src = videoPath;
  void player.play().catch(onBlocked);
}

export function HeroBackgroundVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [hasFrame, setHasFrame] = useState(false);
  const [showPlay, setShowPlay] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;

    function updatePreference() {
      const player = video.current;
      if (!player) return;
      if (!motion.matches && !connection?.saveData) {
        playVideo(player, () => setShowPlay(true));
      } else {
        if (player.hasAttribute("src")) {
          player.pause();
          player.removeAttribute("src");
          player.load();
          setHasFrame(false);
        }
        setShowPlay(true);
      }
    }

    updatePreference();
    const fallbackTimer = window.setTimeout(() => {
      const player = video.current;
      if (player && (player.paused || player.readyState < 2)) setShowPlay(true);
    }, 3000);
    motion.addEventListener("change", updatePreference);
    return () => {
      window.clearTimeout(fallbackTimer);
      motion.removeEventListener("change", updatePreference);
    };
  }, []);

  function startPlayback() {
    if (video.current) playVideo(video.current, () => setShowPlay(true));
  }

  return (
    <>
      <video
        ref={video}
        autoPlay
        muted
        loop
        playsInline
        poster={posterPath}
        preload="none"
        aria-hidden="true"
        onPlaying={() => {
          setHasFrame(true);
          setShowPlay(false);
        }}
        onPause={() => {
          setHasFrame(false);
          setShowPlay(true);
        }}
        onError={(event) => {
          if (event.currentTarget.hasAttribute("src")) {
            setHasFrame(false);
            setShowPlay(true);
          }
        }}
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${hasFrame ? "opacity-100" : "opacity-0"}`}
      />
      {showPlay && (
        <button
          type="button"
          onClick={startPlayback}
          className="focus-ring absolute inset-x-4 top-4 z-20 inline-flex min-h-12 items-center justify-center gap-2 rounded-[8px] bg-[var(--sun)] px-5 py-3 font-bold text-[var(--charcoal)] shadow-lg hover:bg-yellow-300 sm:right-6 sm:left-auto"
        >
          <Play aria-hidden="true" className="size-5 fill-current" />
          Play Background Video
        </button>
      )}
    </>
  );
}
