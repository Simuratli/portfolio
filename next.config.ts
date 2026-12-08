import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    loader: "custom",
    loaderFile: "./lib/sanity-image-loader.ts",
  },
};

export default nextConfig;
