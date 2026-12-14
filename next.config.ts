import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "8mb"
    }
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co"
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/*/hqdefault.jpg",
        search: ""
      }
    ]
  }
};

export default nextConfig;
