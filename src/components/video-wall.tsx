"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Video } from "@/lib/types";
import { CloseIcon, PlayIcon } from "./icons";

/** Tiles that open a video in a full-screen player. */
export function VideoWall({
  videos,
  layout = "grid",
}: {
  videos: Video[];
  layout?: "grid" | "row";
}) {
  const [active, setActive] = useState<Video | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (active && !element.open) element.showModal();
    if (!active && element.open) element.close();
  }, [active]);

  const list =
    layout === "row"
      ? "flex snap-x gap-5 overflow-x-auto px-1 pb-4 pt-3 [scrollbar-width:thin]"
      : "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4";
  const tile =
    layout === "row" ? "w-[62vw] max-w-[15rem] shrink-0 snap-start" : "";

  return (
    <>
      <ul className={list}>
        {videos.map((video) => (
          <li key={video.id} className={tile}>
            <button
              type="button"
              onClick={() => setActive(video)}
              className="zoom-img group relative block aspect-[9/16] w-full overflow-hidden rounded-3xl bg-navy text-left shadow-xl shadow-black/30 ring-1 ring-white/15 transition-transform duration-500 hover:-translate-y-2"
            >
              {video.poster ? (
                <Image
                  src={video.poster}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 240px, 62vw"
                  className="object-cover"
                />
              ) : (
                <video
                  src={`${video.url}#t=0.5`}
                  preload="metadata"
                  muted
                  playsInline
                  className="absolute inset-0 size-full object-cover"
                />
              )}
              <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
              <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-sash shadow-lg transition-transform duration-500 group-hover:scale-125">
                <PlayIcon className="size-7 translate-x-0.5" />
              </span>
              <span className="absolute inset-x-0 bottom-0 p-3 font-display text-xl font-semibold leading-tight text-white">
                {video.title}
                <span className="sr-only">, play video</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setActive(null)}
        onClick={(event) => event.target === dialog.current && setActive(null)}
        className="m-auto max-h-[92dvh] w-[min(92vw,60rem)] overflow-visible bg-transparent p-0"
        aria-label={active?.title}
        data-lenis-prevent
      >
        {active && (
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={() => setActive(null)}
              className="mb-2 flex size-11 items-center justify-center self-end rounded-full bg-white text-ink"
            >
              <CloseIcon />
              <span className="sr-only">Close video</span>
            </button>
            <video
              key={active.id}
              src={active.url}
              poster={active.poster}
              controls
              autoPlay
              playsInline
              className="max-h-[72dvh] max-w-full rounded-lg bg-black"
            />
            <p className="mt-3 max-w-[60ch] text-center text-white">
              <span className="font-semibold">{active.title}</span>
              {active.caption && (
                <span className="block text-white/80">{active.caption}</span>
              )}
            </p>
          </div>
        )}
      </dialog>
    </>
  );
}
