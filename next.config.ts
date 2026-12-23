import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  // next/image cannot use and image from a different url
  // without adding this code 
  // just add the host to the remotePatterns
  images: {
    remotePatterns: [
      {hostname: "upload.wikimedia.org"},
      {hostname: "upload.nelson.org"}
    ]
  },
};

export default nextConfig;
