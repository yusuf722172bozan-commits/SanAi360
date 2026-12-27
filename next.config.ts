
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/SanAI360",
  assetPrefix: "/SanAI360/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
