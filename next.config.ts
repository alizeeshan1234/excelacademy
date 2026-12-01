import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Courses that are no longer offered send visitors to the course list.
  async redirects() {
    return ["special-educational-needs", "art-and-craft-teachers-training"].map((slug) => ({
      source: `/courses/${slug}`,
      destination: "/courses",
      permanent: false,
    }));
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
