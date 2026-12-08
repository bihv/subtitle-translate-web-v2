import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.translate.io.vn",
          },
        ],
        destination: "https://translate.io.vn/:path*",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
