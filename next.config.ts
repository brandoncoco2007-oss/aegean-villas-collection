import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  // Static export serves plain <img>; no image optimization server exists.
  images: { unoptimized: true },
  // A stray lockfile exists in the parent directory on this machine;
  // pin the workspace root so the build never resolves outside the repo.
  turbopack: { root: __dirname },
};

export default nextConfig;
