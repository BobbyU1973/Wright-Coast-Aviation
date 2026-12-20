"use client";

import { useEffect, useRef, useState } from "react";

const videoPath = "/videos/wca-homepage-loop-v1.mp4";

export function HeroBackgroundVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [hasFrame, setHasFrame] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;

    function updatePreference() {
      const player = video.current;
      if (!player) return;
      if (!motion.matches && !connection?.saveData) {
        player.muted = true;
        if (!player.hasAttribute("src")) player.src = videoPath;
        void player.play().catch(() => {
          // Keep the existing hero image when the browser declines autoplay.
        });
      } else if (player.hasAttribute("src")) {
        player.pause();
        player.removeAttribute("src");
        player.load();
        setHasFrame(false);
      }
    }

    updatePreference();
    motion.addEventListener("change", updatePreference);
    return () => motion.removeEventListener("change", updatePreference);
  }, []);

  if (failed) return null;

  return (
    <video
      ref={video}
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      onPlaying={() => setHasFrame(true)}
      onError={(event) => {
        if (event.currentTarget.hasAttribute("src")) setFailed(true);
      }}
      className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${hasFrame ? "opacity-100" : "opacity-0"}`}
    />
  );
}
