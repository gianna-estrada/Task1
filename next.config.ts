import type { NextConfig } from "next";
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "tudublin17.b-cdn.net",
      },
    ],
  },
};
module.exports = nextConfig;