import { randomUUID } from "node:crypto";
import { createWriteStream } from "node:fs";
import { mkdir, unlink } from "node:fs/promises";
import path from "node:path";
import { Readable, Transform } from "node:stream";
import { pipeline } from "node:stream/promises";
import type { ReadableStream as NodeReadableStream } from "node:stream/web";
import { isAdmin } from "@/lib/auth";
import { UPLOAD_DIR } from "@/lib/store";

const KINDS = {
  video: {
    folder: "videos",
    extensions: ["mp4", "mov", "webm", "m4v"],
    maxBytes: 500 * 1024 * 1024,
  },
  photo: {
    folder: "photos",
    extensions: ["jpg", "jpeg", "png", "webp"],
    maxBytes: 20 * 1024 * 1024,
  },
} as const;

/**
 * Receives one file as the raw request body and streams it to disk, so a
 * large video never has to fit in memory.
 */
export async function POST(request: Request) {
  if (!(await isAdmin()))
    return Response.json(
      { error: "Sign in again to upload." },
      { status: 401 },
    );

  const params = new URL(request.url).searchParams;
  const kind = KINDS[params.get("kind") as keyof typeof KINDS];
  const extension = (params.get("ext") || "").toLowerCase();
  if (!kind || !(kind.extensions as readonly string[]).includes(extension)) {
    return Response.json(
      { error: "That file type is not supported." },
      { status: 400 },
    );
  }
  if (!request.body)
    return Response.json({ error: "The file was empty." }, { status: 400 });

  const limitMb = Math.round(kind.maxBytes / 1024 / 1024);
  if (Number(request.headers.get("content-length") || 0) > kind.maxBytes) {
    return Response.json(
      { error: `That file is larger than ${limitMb} MB.` },
      { status: 413 },
    );
  }

  const directory = path.join(
    /* turbopackIgnore: true */ UPLOAD_DIR,
    kind.folder,
  );
  await mkdir(directory, { recursive: true });
  const name = `${randomUUID()}.${extension}`;
  const target = path.join(/* turbopackIgnore: true */ directory, name);

  let received = 0;
  const meter = new Transform({
    transform(chunk: Buffer, _encoding, done) {
      received += chunk.length;
      done(received > kind.maxBytes ? new Error("too-large") : null, chunk);
    },
  });

  try {
    await pipeline(
      Readable.fromWeb(request.body as unknown as NodeReadableStream),
      meter,
      createWriteStream(target),
    );
  } catch (error) {
    await unlink(target).catch(() => undefined);
    const tooLarge = error instanceof Error && error.message === "too-large";
    return Response.json(
      {
        error: tooLarge
          ? `That file is larger than ${limitMb} MB.`
          : "The upload was interrupted. Try again.",
      },
      { status: tooLarge ? 413 : 500 },
    );
  }

  if (received === 0) {
    await unlink(target).catch(() => undefined);
    return Response.json({ error: "The file was empty." }, { status: 400 });
  }
  return Response.json({ url: `/media/${kind.folder}/${name}` });
}
