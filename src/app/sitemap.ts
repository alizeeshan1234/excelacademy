import type { MetadataRoute } from "next";
import { courses } from "@/content/courses";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/courses",
    "/about",
    "/careers",
    "/videos",
    "/gallery",
    "/reviews",
    "/workshops",
    "/contact",
    "/register",
  ];
  return [
    ...pages.map((path) => ({
      url: `${site.url}${path}`,
      priority: path === "" ? 1 : 0.7,
    })),
    ...courses.map((course) => ({
      url: `${site.url}/courses/${course.slug}`,
      priority: 0.8,
    })),
  ];
}
