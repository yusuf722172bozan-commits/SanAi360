import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/SanAi360",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
