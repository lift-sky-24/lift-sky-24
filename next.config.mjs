/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Add remote image hosts here when you start using them, e.g.
    // remotePatterns: [{ protocol: "https", hostname: "images.example.com" }],
  },
};
export default nextConfig;
