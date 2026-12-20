"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const videoPath = "/videos/wca-homepage-loop-v1.mp4";

function playVideo(player: HTMLVideoElement) {
  if (!player.hasAttribute("src")) player.src = videoPath;
  void player.play().catch(() => {
    // A browser can decline autoplay. The play button remains available.
  });
}

export function HeroBackgroundVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [hasFrame, setHasFrame] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;

    function updatePreference() {
      const player = video.current;
      if (!player) return;
      if (!motion.matches && !connection?.saveData) {
        playVideo(player);
      } else if (player.hasAttribute("src")) {
        player.pause();
        player.removeAttribute("src");
        player.load();
        setHasFrame(false);
        setPlaying(false);
      }
    }

    updatePreference();
    motion.addEventListener("change", updatePreference);
    return () => motion.removeEventListener("change", updatePreference);
  }, []);

  function togglePlayback() {
    const player = video.current;
    if (!player) return;

    if (player.paused) {
      playVideo(player);
    } else {
      player.pause();
    }
  }

  if (failed) return null;

  const action = playing ? "Pause background video" : "Play background video";

  return (
    <>
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPlaying={() => setHasFrame(true)}
        onPause={() => setPlaying(false)}
        onError={(event) => {
          if (event.currentTarget.hasAttribute("src")) setFailed(true);
        }}
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${hasFrame ? "opacity-100" : "opacity-0"}`}
      />
      <button
        type="button"
        aria-label={action}
        title={action}
        onClick={togglePlayback}
        className="focus-ring absolute bottom-4 right-4 z-20 grid size-11 place-items-center rounded-full border border-white/40 bg-[var(--charcoal)] text-white hover:bg-[var(--navy)]"
      >
        {playing ? <Pause aria-hidden="true" className="size-5" /> : <Play aria-hidden="true" className="size-5" />}
      </button>
    </>
  );
}
