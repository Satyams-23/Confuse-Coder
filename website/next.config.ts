import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /wish (message game) and /shaadi (wedding card) are plain HTML in public/, so their clean addresses point at the files.
  async rewrites() {
    const pages = ["/wish", "/wish/christmas", "/wish/new-year", "/shaadi"].map((source) => ({ source, destination: `${source}/index.html` }));
    // Short links: the locked message is kept by a small function in our other app.
    return [...pages, { source: "/api/wish", destination: "https://cc-autodm.vercel.app/api/wish" }];
  },
};

export default nextConfig;
