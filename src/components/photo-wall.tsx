"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/types";
import { CloseIcon } from "./icons";

/** A grid of photos that open large, with previous and next. */
export function PhotoWall({
  photos,
  tiles = false,
}: {
  photos: Photo[];
  tiles?: boolean;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const active = index === null ? null : photos[index];

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (active && !element.open) element.showModal();
    if (!active && element.open) element.close();
  }, [active]);

  const step = (by: number) =>
    setIndex((current) =>
      current === null ? null : (current + by + photos.length) % photos.length,
    );

  return (
    <>
      <ul
        data-stagger="zoom"
        className={
          tiles
            ? "grid grid-cols-2 gap-4 lg:grid-cols-4"
            : "columns-2 gap-4 sm:columns-3 lg:columns-4 [&>li]:mb-4"
        }
      >
        {photos.map((photo, i) => (
          <li key={photo.id} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => setIndex(i)}
              className={`zoom-img relative block w-full overflow-hidden rounded-2xl shadow-md shadow-navy/10 transition-shadow duration-500 hover:shadow-2xl hover:shadow-royal/30 ${tiles ? "aspect-[4/3]" : ""}`}
            >
              {tiles ? (
                <Image
                  src={photo.url}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 280px, 50vw"
                  className="object-cover"
                />
              ) : (
                <Image
                  src={photo.url}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 33vw, 50vw"
                  className="h-auto w-full"
                />
              )}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setIndex(null)}
        onClick={(event) => event.target === dialog.current && setIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        className="m-auto max-h-[94dvh] w-[min(94vw,70rem)] overflow-visible bg-transparent p-0"
        aria-label="Photo"
        data-lenis-prevent
      >
        {active && (
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={() => setIndex(null)}
              className="mb-2 flex size-11 items-center justify-center self-end rounded-full bg-white text-ink"
            >
              <CloseIcon />
              <span className="sr-only">Close photo</span>
            </button>
            <Image
              key={active.id}
              src={active.url}
              alt={active.alt}
              width={active.width}
              height={active.height}
              sizes="94vw"
              className="max-h-[74dvh] w-auto max-w-full rounded-md object-contain"
            />
            <div className="mt-3 flex items-center gap-4 text-white">
              <button
                type="button"
                onClick={() => step(-1)}
                className="btn btn-small bg-white/15 hover:bg-white/25"
              >
                Previous
              </button>
              <span className="text-sm text-white/80">{active.album}</span>
              <button
                type="button"
                onClick={() => step(1)}
                className="btn btn-small bg-white/15 hover:bg-white/25"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
