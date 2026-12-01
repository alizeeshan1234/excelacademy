"use server";

import { randomUUID } from "node:crypto";
import { refresh, updateTag } from "next/cache";
import { headers } from "next/headers";
import {
  defaultPhotos,
  defaultSettings,
  defaultTestimonials,
  defaultVideos,
} from "@/content/seed";
import {
  allow,
  checkPassword,
  endSession,
  requireAdmin,
  startSession,
} from "@/lib/auth";
import { removeUpload, update } from "@/lib/store";
import type { Enquiry, Photo, Settings, Testimonial, Video } from "@/lib/types";

function text(form: FormData, key: string, max = 300) {
  const value = form.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function uploaded(url: string, folder: "videos" | "photos") {
  return new RegExp(`^/media/${folder}/[a-z0-9-]+\\.[a-z0-9]+$`).test(url);
}

function dimension(value: unknown) {
  const n = Math.round(Number(value));
  return Number.isFinite(n) && n > 0 && n < 20000 ? n : undefined;
}

export type SignInState = { error?: string };

export async function signIn(
  _previous: SignInState,
  form: FormData,
): Promise<SignInState> {
  const ip =
    (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!allow(`signin:${ip}`, 8, 15 * 60 * 1000)) {
    return { error: "Too many attempts. Wait 15 minutes and try again." };
  }
  if (!checkPassword(text(form, "password", 200)))
    return { error: "That password is not right." };
  await startSession();
  return {};
}

export async function signOut() {
  await endSession();
}

/* Videos */

export async function addVideo(input: {
  url: string;
  poster?: string;
  title: string;
  caption?: string;
  width?: number;
  height?: number;
}) {
  await requireAdmin();
  if (!uploaded(input.url, "videos")) throw new Error("Unknown video file");
  const video: Video = {
    id: randomUUID(),
    url: input.url,
    poster:
      input.poster && uploaded(input.poster, "photos")
        ? input.poster
        : undefined,
    title: input.title.trim().slice(0, 120) || "Untitled video",
    caption: input.caption?.trim().slice(0, 400) || undefined,
    width: dimension(input.width),
    height: dimension(input.height),
    createdAt: new Date().toISOString(),
  };
  await update<Video[]>("videos", defaultVideos, (all) => [video, ...all]);
  updateTag("videos");
}

export async function editVideo(form: FormData) {
  await requireAdmin();
  const id = text(form, "id");
  await update<Video[]>("videos", defaultVideos, (all) =>
    all.map((v) =>
      v.id === id
        ? {
            ...v,
            title: text(form, "title", 120) || v.title,
            caption: text(form, "caption", 400) || undefined,
          }
        : v,
    ),
  );
  updateTag("videos");
}

export async function deleteVideo(form: FormData) {
  await requireAdmin();
  const id = text(form, "id");
  let removed: Video | undefined;
  await update<Video[]>("videos", defaultVideos, (all) => {
    removed = all.find((v) => v.id === id);
    return all.filter((v) => v.id !== id);
  });
  await removeUpload(removed?.url);
  await removeUpload(removed?.poster);
  updateTag("videos");
}

/* Photos */

export async function addPhotos(input: {
  album: string;
  photos: { url: string; width: number; height: number }[];
}) {
  await requireAdmin();
  const album = input.album.trim().slice(0, 80) || "Gallery";
  const now = new Date().toISOString();
  const photos: Photo[] = input.photos
    .filter((p) => uploaded(p.url, "photos"))
    .map((p) => ({
      id: randomUUID(),
      url: p.url,
      width: dimension(p.width) ?? 1200,
      height: dimension(p.height) ?? 900,
      album,
      alt: `${album} at Excel Academy`,
      createdAt: now,
    }));
  await update<Photo[]>("photos", defaultPhotos, (all) => [...photos, ...all]);
  updateTag("photos");
}

export async function deletePhoto(form: FormData) {
  await requireAdmin();
  const id = text(form, "id");
  let removed: Photo | undefined;
  await update<Photo[]>("photos", defaultPhotos, (all) => {
    removed = all.find((p) => p.id === id);
    return all.filter((p) => p.id !== id);
  });
  await removeUpload(removed?.url);
  updateTag("photos");
}

/* Reviews */

export async function addTestimonial(form: FormData) {
  await requireAdmin();
  const name = text(form, "name", 80);
  const body = text(form, "text", 800);
  if (!name || !body) return;
  const testimonial: Testimonial = {
    id: randomUUID(),
    name,
    text: body,
    course: text(form, "course", 120) || undefined,
    source:
      (["google", "justdial"] as const).find(
        (s) => s === text(form, "source"),
      ) ?? "student",
    createdAt: new Date().toISOString(),
  };
  await update<Testimonial[]>("testimonials", defaultTestimonials, (all) => [
    testimonial,
    ...all,
  ]);
  updateTag("testimonials");
}

export async function deleteTestimonial(form: FormData) {
  await requireAdmin();
  const id = text(form, "id");
  await update<Testimonial[]>("testimonials", defaultTestimonials, (all) =>
    all.filter((t) => t.id !== id),
  );
  updateTag("testimonials");
}

export async function refreshGoogleReviews() {
  await requireAdmin();
  updateTag("google-reviews");
}

/* Enquiries */

export async function setEnquiryStatus(form: FormData) {
  await requireAdmin();
  const id = text(form, "id");
  const status = text(form, "status") === "contacted" ? "contacted" : "new";
  await update<Enquiry[]>("enquiries", [], (all) =>
    all.map((e) => (e.id === id ? { ...e, status } : e)),
  );
  refresh();
}

export async function deleteEnquiry(form: FormData) {
  await requireAdmin();
  const id = text(form, "id");
  await update<Enquiry[]>("enquiries", [], (all) =>
    all.filter((e) => e.id !== id),
  );
  refresh();
}

/* Settings */

function link(form: FormData, key: string) {
  const value = text(form, key, 300);
  if (!value) return "";
  return /^https:\/\//i.test(value) ? value : "";
}

export async function saveSettings(form: FormData) {
  await requireAdmin();
  const announcementLink = text(form, "announcementLink", 300);
  const next: Settings = {
    announcement: text(form, "announcement", 160),
    announcementLink:
      announcementLink.startsWith("/") || /^https:\/\//i.test(announcementLink)
        ? announcementLink
        : "",
    phone: text(form, "phone", 20) || defaultSettings.phone,
    whatsapp: text(form, "whatsapp", 20) || defaultSettings.whatsapp,
    email: text(form, "email", 120) || defaultSettings.email,
    googleReviewUrl: link(form, "googleReviewUrl"),
    justdialUrl: link(form, "justdialUrl"),
    instagram: link(form, "instagram"),
    facebook: link(form, "facebook"),
    youtube: link(form, "youtube"),
  };
  await update<Partial<Settings>>("settings", {}, () => next);
  updateTag("settings");
}
