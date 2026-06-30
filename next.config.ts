import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "itc.edu.kh",
      },
      {
        protocol: "https",
        hostname: "numuniversity.com",
      },
      {
        protocol: "https",
        hostname: "www.kshrd.com.kh",
      },
      {
        protocol: "https",
        hostname: "kshrd.com.kh",
      },
    ],
  },
};

export default nextConfig;