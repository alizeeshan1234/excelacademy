"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { addVideo } from "../actions";
import { uploadFile } from "../ui";

const EXTENSIONS = ["mp4", "mov", "webm", "m4v"];

type Preview = { width?: number; height?: number; poster?: Blob };

/** Reads the video size and grabs a still frame to use as its cover image. */
function inspect(file: File): Promise<Preview> {
  return new Promise((resolve) => {
    const video = document.createElement("video");
    const url = URL.createObjectURL(file);
    let settled = false;
    const finish = (preview: Preview) => {
      if (settled) return;
      settled = true;
      URL.revokeObjectURL(url);
      resolve(preview);
    };
    const timer = setTimeout(() => finish({}), 8000);

    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";
    video.onerror = () => finish({});
    video.onloadedmetadata = () => {
      video.currentTime = Math.min(1, (video.duration || 2) / 2);
    };
    video.onseeked = () => {
      const { videoWidth: width, videoHeight: height } = video;
      if (!width || !height) return finish({});
      const scale = Math.min(1, 720 / width);
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      canvas
        .getContext("2d")
        ?.drawImage(video, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(
        (blob) => {
          clearTimeout(timer);
          finish({ width, height, poster: blob ?? undefined });
        },
        "image/jpeg",
        0.8,
      );
    };
    video.src = url;
  });
}

export function VideoUploader() {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setDone("");
    const data = new FormData(event.currentTarget);
    const file = data.get("file");
    const title = String(data.get("title") || "").trim();
    if (!(file instanceof File) || file.size === 0)
      return setError("Choose a video file first.");
    if (!title) return setError("Give the video a title.");
    const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (!EXTENSIONS.includes(extension))
      return setError("Choose an MP4, MOV or WebM video.");

    try {
      setProgress(0);
      const preview = await inspect(file);
      const url = await uploadFile(file, "video", extension, setProgress);
      const poster = preview.poster
        ? await uploadFile(preview.poster, "photo", "jpg").catch(
            () => undefined,
          )
        : undefined;
      await addVideo({
        url,
        poster,
        title,
        caption: String(data.get("caption") || ""),
        width: preview.width,
        height: preview.height,
      });
      form.current?.reset();
      setDone(`"${title}" is now on the website.`);
      router.refresh();
    } catch (problem) {
      setError(
        problem instanceof Error
          ? problem.message
          : "The upload did not finish. Try again.",
      );
    } finally {
      setProgress(null);
    }
  }

  const busy = progress !== null;

  return (
    <form
      ref={form}
      onSubmit={submit}
      className="rounded-lg border border-line bg-surface p-6"
    >
      <h2 className="h3">Add a video</h2>
      <p className="mt-1 text-sm text-muted">
        Videos filmed upright on a phone look best. MP4, MOV or WebM, up to 500
        MB.
      </p>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="video-file" className="label">
            Video file
          </label>
          <input
            id="video-file"
            name="file"
            type="file"
            accept="video/mp4,video/quicktime,video/webm,.mp4,.mov,.webm,.m4v"
            className="field file:mr-4 file:rounded file:border-0 file:bg-navy file:px-3 file:py-1.5 file:font-semibold file:text-white"
            disabled={busy}
          />
        </div>
        <div>
          <label htmlFor="video-title" className="label">
            Title
          </label>
          <input
            id="video-title"
            name="title"
            className="field"
            maxLength={120}
            disabled={busy}
          />
        </div>
        <div>
          <label htmlFor="video-caption" className="label">
            Caption <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="video-caption"
            name="caption"
            className="field"
            maxLength={400}
            disabled={busy}
          />
        </div>
      </div>

      {busy && (
        <div className="mt-5" role="status">
          <div className="h-2 overflow-hidden rounded-full bg-line">
            <div
              className="h-full bg-royal transition-[width]"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>
          <p className="mt-2 text-sm text-muted">
            Uploading, {Math.round(progress * 100)}%. Keep this page open.
          </p>
        </div>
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
        {busy ? "Uploading…" : "Upload video"}
      </button>
    </form>
  );
}
