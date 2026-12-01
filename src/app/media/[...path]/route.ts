import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { UPLOAD_DIR } from "@/lib/store";

const TYPES: Record<string, string> = {
  mp4: "video/mp4",
  m4v: "video/mp4",
  mov: "video/quicktime",
  webm: "video/webm",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

/** Serves uploaded videos and photos, with byte ranges so videos can seek. */
export async function GET(
  request: Request,
  context: RouteContext<"/media/[...path]">,
) {
  const { path: segments } = await context.params;
  const relative = segments.join("/");
  const match = /^(videos|photos)\/[a-z0-9-]+\.([a-z0-9]+)$/.exec(relative);
  const type = match && TYPES[match[2]];
  if (!type) return new Response("Not found", { status: 404 });

  const file = path.join(/* turbopackIgnore: true */ UPLOAD_DIR, relative);
  const info = await stat(file).catch(() => null);
  if (!info?.isFile()) return new Response("Not found", { status: 404 });

  const headers = new Headers({
    "Content-Type": type,
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=31536000, immutable",
    "X-Content-Type-Options": "nosniff",
  });

  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("range") || "");
  if (range && (range[1] || range[2])) {
    let start: number;
    let end: number;
    if (range[1]) {
      start = Number(range[1]);
      end = range[2]
        ? Math.min(Number(range[2]), info.size - 1)
        : info.size - 1;
    } else {
      start = Math.max(info.size - Number(range[2]), 0);
      end = info.size - 1;
    }
    if (start > end || start >= info.size) {
      return new Response(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${info.size}` },
      });
    }
    headers.set("Content-Range", `bytes ${start}-${end}/${info.size}`);
    headers.set("Content-Length", String(end - start + 1));
    return new Response(
      Readable.toWeb(createReadStream(file, { start, end })) as ReadableStream,
      {
        status: 206,
        headers,
      },
    );
  }

  headers.set("Content-Length", String(info.size));
  return new Response(
    Readable.toWeb(createReadStream(file)) as ReadableStream,
    { headers },
  );
}
