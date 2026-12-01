import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { defaultPhotos, defaultSettings, defaultTestimonials, defaultVideos } from "@/content/seed";
import { read } from "./store";
import type { Photo, Settings, Testimonial, Video } from "./types";

/**
 * Cached reads for the public pages. Each one is tagged, and the admin
 * actions expire the matching tag after a change.
 */

export async function getSettings(): Promise<Settings> {
  "use cache";
  cacheLife("max");
  cacheTag("settings");
  return { ...defaultSettings, ...(await read<Partial<Settings>>("settings", {})) };
}

export async function getVideos(): Promise<Video[]> {
  "use cache";
  cacheLife("max");
  cacheTag("videos");
  return read("videos", defaultVideos);
}

export async function getPhotos(): Promise<Photo[]> {
  "use cache";
  cacheLife("max");
  cacheTag("photos");
  return read("photos", defaultPhotos);
}

export async function getTestimonials(): Promise<Testimonial[]> {
  "use cache";
  cacheLife("max");
  cacheTag("testimonials");
  return read("testimonials", defaultTestimonials);
}
