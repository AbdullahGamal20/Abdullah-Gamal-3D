import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // three.js ships ESM that Next should transpile for the client bundle
  transpilePackages: ["three"],
};

export default nextConfig;
