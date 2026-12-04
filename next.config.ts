import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // garam.sh is shared with another Next.js app that owns `/_next`, so this
  // app's assets are asked for under a prefix of their own.
  assetPrefix: "/landing-assets",
  // A self-contained server, so the image carries only what it runs.
  output: "standalone",
  poweredByHeader: false,
};

export default nextConfig;
