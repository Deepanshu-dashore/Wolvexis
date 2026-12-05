import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "wolvexistechnologies.cloud",
          },
        ],
        destination: "https://www.wolvexistechnologies.cloud/:path*",
        permanent: true,
      },
      {
        source: "/services",
        destination: "/what-we-do",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
