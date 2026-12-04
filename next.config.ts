import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/cv.pdf", destination: "/cv-en.pdf" }];
  },
};

export default nextConfig;
