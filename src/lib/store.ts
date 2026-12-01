import "server-only";
import { mkdir, readFile, rename, writeFile, unlink } from "node:fs/promises";
import path from "node:path";

/**
 * File-backed storage. Every collection is one JSON file under DATA_DIR and
 * uploaded media lives under DATA_DIR/uploads. This is the only module that
 * touches the disk, so moving to a hosted database and file storage means
 * replacing this file and nothing else.
 */
export const DATA_DIR = process.env.DATA_DIR || path.join(/* turbopackIgnore: true */ process.cwd(), "data");
export const UPLOAD_DIR = path.join(/* turbopackIgnore: true */ DATA_DIR, "uploads");

const locks = new Map<string, Promise<unknown>>();

function fileFor(collection: string) {
  return path.join(/* turbopackIgnore: true */ DATA_DIR, `${collection}.json`);
}

/** Returns the stored value, or `fallback` when nothing has been saved yet. */
export async function read<T>(collection: string, fallback: T): Promise<T> {
  try {
    return JSON.parse(await readFile(fileFor(collection), "utf8")) as T;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return fallback;
    throw error;
  }
}

async function write<T>(collection: string, value: T) {
  await mkdir(DATA_DIR, { recursive: true });
  const target = fileFor(collection);
  const temp = `${target}.${process.pid}.tmp`;
  await writeFile(temp, JSON.stringify(value, null, 2), "utf8");
  await rename(temp, target);
}

/** Read, change and save a collection without two writers overwriting each other. */
export async function update<T>(collection: string, fallback: T, change: (current: T) => T): Promise<T> {
  const previous = locks.get(collection) ?? Promise.resolve();
  const next = previous
    .catch(() => undefined)
    .then(async () => {
      const value = change(await read(collection, fallback));
      await write(collection, value);
      return value;
    });
  locks.set(collection, next);
  return next;
}

/** Deletes an uploaded file given its public /media/... address. Seed files are left alone. */
export async function removeUpload(url: string | undefined) {
  if (!url || !url.startsWith("/media/")) return;
  const relative = url.slice("/media/".length);
  if (!/^(videos|photos)\/[a-z0-9-]+\.[a-z0-9]+$/.test(relative)) return;
  await unlink(path.join(/* turbopackIgnore: true */ UPLOAD_DIR, relative)).catch(() => undefined);
}
