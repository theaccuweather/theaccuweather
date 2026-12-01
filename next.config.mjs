/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        // Static files (globe images, fonts, etc.) never change by name, so the CDN can hold
        // them indefinitely instead of re-fetching from the server on every visit.
        source: '/:path*(svg|jpg|jpeg|png|webp|avif|ico|woff|woff2)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};
export default nextConfig;
