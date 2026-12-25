import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /wish is a plain HTML game in public/wish, so its clean addresses point at the files.
  async rewrites() {
    const pages = ["/wish", "/wish/christmas", "/wish/new-year"].map((source) => ({ source, destination: `${source}/index.html` }));
    // Short links: the locked message is kept by a small function in our other app.
    return [...pages, { source: "/api/wish", destination: "https://cc-autodm.vercel.app/api/wish" }];
  },
};

export default nextConfig;
