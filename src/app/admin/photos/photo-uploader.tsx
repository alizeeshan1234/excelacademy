"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { addPhotos } from "../actions";
import { uploadFile } from "../ui";

const LONGEST_SIDE = 2000;

/** Shrinks a phone photo to a web-friendly JPEG and reports its size. */
async function prepare(
  file: File,
): Promise<{ blob: Blob; width: number; height: number }> {
  const bitmap = await createImageBitmap(file, {
    imageOrientation: "from-image",
  });
  const scale = Math.min(
    1,
    LONGEST_SIDE / Math.max(bitmap.width, bitmap.height),
  );
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.85),
  );
  if (!blob) throw new Error(`"${file.name}" could not be read as a photo.`);
  return { blob, width, height };
}

export function PhotoUploader({ albums }: { albums: string[] }) {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const busy = status !== "";

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setDone("");
    const data = new FormData(event.currentTarget);
    const files = data
      .getAll("files")
      .filter((file): file is File => file instanceof File && file.size > 0);
    const album = String(data.get("album") || "").trim();
    if (files.length === 0) return setError("Choose one or more photos first.");
    if (!album)
      return setError("Name the album, for example Graduation Ceremony 2026.");

    try {
      const photos = [];
      for (const [index, file] of files.entries()) {
        setStatus(`Uploading photo ${index + 1} of ${files.length}…`);
        const { blob, width, height } = await prepare(file);
        photos.push({
          url: await uploadFile(blob, "photo", "jpg"),
          width,
          height,
        });
      }
      await addPhotos({ album, photos });
      form.current?.reset();
      setDone(
        `${photos.length} ${photos.length === 1 ? "photo" : "photos"} added to "${album}".`,
      );
      router.refresh();
    } catch (problem) {
      setError(
        problem instanceof Error
          ? problem.message
          : "The upload did not finish. Try again.",
      );
    } finally {
      setStatus("");
    }
  }

  return (
    <form
      ref={form}
      onSubmit={submit}
      className="rounded-lg border border-line bg-surface p-6"
    >
      <h2 className="h3">Add photos</h2>
      <p className="mt-1 text-sm text-muted">
        Choose as many as you like. Large photos are resized for you.
      </p>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="photo-files" className="label">
            Photos
          </label>
          <input
            id="photo-files"
            name="files"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            disabled={busy}
            className="field file:mr-4 file:rounded file:border-0 file:bg-navy file:px-3 file:py-1.5 file:font-semibold file:text-white"
          />
        </div>
        <div>
          <label htmlFor="photo-album" className="label">
            Album
          </label>
          <input
            id="photo-album"
            name="album"
            list="albums"
            className="field"
            maxLength={80}
            disabled={busy}
          />
          <datalist id="albums">
            {albums.map((album) => (
              <option key={album} value={album} />
            ))}
          </datalist>
        </div>
      </div>
      {busy && (
        <p role="status" className="mt-5 text-sm text-muted">
          {status} Keep this page open.
        </p>
      )}
      {error && (
        <p
          role="alert"
          className="mt-5 rounded-md bg-[#fdecee] px-4 py-3 font-medium text-sash"
        >
          {error}
        </p>
      )}
      {done && (
        <p
          role="status"
          className="mt-5 rounded-md bg-[#e8f6ee] px-4 py-3 font-medium text-[#0e733d]"
        >
          {done}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="btn btn-primary mt-6 disabled:opacity-60"
      >
        {busy ? "Uploading…" : "Upload photos"}
      </button>
    </form>
  );
}
