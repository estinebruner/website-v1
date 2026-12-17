import { withPayload } from "@payloadcms/next/withPayload"
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Stop the build if there are type errors, so problems are caught before deploying.
  typescript: {
    ignoreBuildErrors: false,
  },
  poweredByHeader: false,
  // Prerender source maps add ~100 MB per static build worker
  enablePrerenderSourceMaps: false,
  experimental: {
    // Caps static build workers (~250-380 MB each) to lower `next build` peak memory
    cpus: 2,
  },
  // Old website addresses that people may still have bookmarked or linked to.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/team.html", destination: "/team", permanent: true },
      { source: "/about.html", destination: "/team", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
    ]
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ]
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
