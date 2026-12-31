// next.config.js
// ─────────────────────────────────────────────────────
// Next.js configuration for the BitBite platform.
//
// Key setting: images.remotePatterns
// This tells Next.js which external image domains
// are allowed. Add any domain your businesses use
// for their product photos here.
// ─────────────────────────────────────────────────────

/** @type {import('next').NextConfig} */
const nextConfig = {
  // STATIC_EXPORT=1 builds plain files into out/ for Cloudflare. Vercel builds are unchanged.
  ...(process.env.STATIC_EXPORT && { output: 'export' }),
  images: {
    remotePatterns: [
      {
        // Allow images from Unsplash (for placeholder/stock photos)
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        // Allow images from Pexels (free stock photos)
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
    ],
  },
};

module.exports = nextConfig;