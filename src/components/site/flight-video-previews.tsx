"use client";

import { Play, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

const videos = [
  { id: "RaEyu_3S_lw", title: "What a discovery flight looks like" },
  { id: "xgljpECVZUc", title: "Your first flight lesson" },
  { id: "SZUe9eKYMOc", title: "A wing-camera view of the Outer Banks" }
] as const;

export function FlightVideoPreviews() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [activeVideo, setActiveVideo] = useState<(typeof videos)[number] | null>(null);

  function play(video: (typeof videos)[number]) {
    setActiveVideo(video);
    dialog.current?.showModal();
  }

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-3">
        {videos.map((video) => (
          <li key={video.id}>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={`Play: ${video.title}`}
              onClick={() => play(video)}
              className="focus-ring group w-full overflow-hidden rounded-[8px] border border-[var(--line)] bg-white text-left"
            >
              <span className="relative grid aspect-video place-items-center bg-[var(--navy)]">
                <Image
                  src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                  alt=""
                  fill
                  sizes="(min-width: 1152px) 365px, (min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
                <span className="relative grid size-12 place-items-center rounded-full bg-[var(--charcoal)]/85 text-white transition group-hover:bg-[var(--navy)]">
                  <Play aria-hidden="true" className="size-5 fill-current" />
                </span>
              </span>
              <span className="block p-4 font-bold leading-snug">{video.title}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-labelledby="flight-video-title"
        onClose={() => setActiveVideo(null)}
        className="m-auto w-[92%] max-w-sm rounded-[8px] border border-[var(--line)] bg-white p-4 backdrop:bg-black/75"
      >
        {activeVideo ? (
          <>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 id="flight-video-title" className="font-bold">{activeVideo.title}</h3>
              <button
                type="button"
                aria-label="Close video"
                onClick={() => dialog.current?.close()}
                className="focus-ring grid size-11 shrink-0 place-items-center rounded-[8px] bg-[var(--background)]"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&playsinline=1`}
              title={activeVideo.title}
              allow="autoplay; encrypted-media; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="aspect-[9/16] max-h-[68svh] w-full rounded-[8px] bg-black"
            />
            <a
              href={`https://www.youtube.com/watch?v=${activeVideo.id}`}
              target="_blank"
              rel="noreferrer"
              className="focus-ring mt-3 inline-block text-sm font-bold underline"
            >
              Watch on YouTube
            </a>
          </>
        ) : null}
      </dialog>
    </>
  );
}
