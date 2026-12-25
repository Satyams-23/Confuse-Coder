import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /wish is a plain HTML game in public/wish, so its clean addresses point at the files.
  async rewrites() {
    return ["/wish", "/wish/christmas", "/wish/new-year"].map((source) => ({ source, destination: `${source}/index.html` }));
  },
};

export default nextConfig;
