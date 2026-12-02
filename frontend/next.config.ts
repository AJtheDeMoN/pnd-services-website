import type { NextConfig } from "next";

// The backend's URL, e.g. https://pnd-backend.vercel.app (no trailing slash).
const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000").replace(/\/+$/, "");
const isDev = process.env.NODE_ENV !== "production";

const nextConfig: NextConfig = {
  // Proxy browser API calls through this site's own domain. The login cookie
  // is then first-party, which browsers always send (frontend and backend live
  // on different *.vercel.app domains, which browsers treat as separate sites).
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${API_URL}/api/:path*` }];
  },
  images: {
    remotePatterns: [
      // Production uploads (Vercel Blob)
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com", pathname: "/**" },
      // Local-dev uploads served by the backend
      { protocol: "http", hostname: "localhost", port: "4000", pathname: "/uploads/**" },
    ],
    // Next 16 blocks optimizing images from local IPs; allow it only in dev.
    dangerouslyAllowLocalIP: isDev,
  },
};

export default nextConfig;
