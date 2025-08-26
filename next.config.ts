import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
    domains: ["i.ytimg.com"],
  },
};

export default nextConfig;
