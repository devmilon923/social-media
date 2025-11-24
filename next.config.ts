import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "192.168.31.157",
        port: "8083",
      },
    ],

    unoptimized: true, // Disable image optimization for local/private IPs
  },
};

export default nextConfig;
