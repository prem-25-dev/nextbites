import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export", // build plain static files into out/
  basePath: isProd ? "/nextbites" : "", // GitHub Pages serves at /<repo-name>
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
