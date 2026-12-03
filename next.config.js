const { i18n } = require('./next-i18next.config');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Standalone server for Dockerfile.prod (node server.js, minimal node_modules).
  output: 'standalone',
  i18n,
  trailingSlash: false,
  // Pin the root to this app so tracing/Turbopack ignore lockfiles of a parent workspace.
  turbopack: { root: __dirname },
  // Never flip: a type error must fail the build.
  typescript: { ignoreBuildErrors: false },
  // next dev refuses cross-origin dev requests; the app is served through the https proxy.
  allowedDevOrigins: ['filamentrust.local', '*.filamentrust.local'],
  sassOptions: {
    // `@use 'variables' as *;` from any module without relative climbs.
    loadPaths: ['./src/styles'],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Content-Security-Policy is added when third-party scripts are known.
        ],
      },
      {
        source: '/:path*.(jpg|jpeg|png|webp|avif|svg|woff2)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};

module.exports = nextConfig;
