import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export keeps the portfolio deployable without a Node.js server.
  output: "export",
  trailingSlash: true,
};

export default nextConfig;
