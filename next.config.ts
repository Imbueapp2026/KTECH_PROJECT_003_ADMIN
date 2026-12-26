import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/api/admin/products/upload": [
      "node_modules/sharp/**/*",
      "node_modules/@img/sharp-linux-*/**/*",
      "node_modules/@img/sharp-libvips-linux-*/**/*",
    ],
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cclsnzoixxmrbldveyam.supabase.co',
        pathname: '/**',
      },
    ],
    unoptimized: true, // Disable optimization to avoid private IP resolution issues
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      {
        source: '/api/:path*',
        headers: [
          { key: 'Cache-Control', value: 'no-store, max-age=0' },
          { key: 'Access-Control-Allow-Credentials', value: 'true' },
          { key: 'Access-Control-Allow-Methods', value: 'GET,OPTIONS,PATCH,DELETE,POST,PUT' },
          { key: 'Access-Control-Allow-Headers', value: 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization' },
        ],
      },
    ];
  },
};

export default nextConfig;
