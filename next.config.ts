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
  async rewrites() {
    if (process.env.NODE_ENV !== "development") {
      return [];
    }

    // next dev does not run Vercel Python functions. Proxy /api/chat to the local server.
    return [
      {
        source: "/api/chat",
        destination: "http://127.0.0.1:5328/api/chat",
      },
    ];
  },
};

export default nextConfig;
