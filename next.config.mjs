/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/kits", destination: "/", permanent: false },
      { source: "/results/:path*", destination: "/", permanent: false },
      { source: "/prompts/business-in-a-box", destination: "/", permanent: false },
    ]
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
// Trigger Vercel rebuild Tue May 19 11:36:01 CEST 2026
