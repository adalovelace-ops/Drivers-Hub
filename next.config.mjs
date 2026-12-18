/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Limit page detection to TypeScript files so leftover JS/JSX in /src aren't treated as Pages-Router routes.
  pageExtensions: ["ts", "tsx"],
}

export default nextConfig
