/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  // Security headers on every page. The Content-Security-Policy allows only what the site uses:
  // its own files, the Google Maps embed on the contact page, and inline scripts/styles that
  // Next.js needs ('unsafe-eval' is added in development only, for hot reload).
  async headers() {
    const dev = process.env.NODE_ENV !== 'production';
    const csp = [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "media-src 'self'",
      "connect-src 'self'",
      "frame-src https://maps.google.com https://www.google.com",
      "frame-ancestors 'none'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; ');
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
        ],
      },
    ];
  },
  // The old Services pages and How we work now live on What we do.
  async redirects() {
    return [
      { source: '/sample', destination: '/', permanent: false },
      { source: '/faq', destination: '/contact-us', permanent: false },
      { source: '/about-us/how-we-work', destination: '/about-us/what-we-do', permanent: false },
      { source: '/services', destination: '/about-us/what-we-do', permanent: false },
      { source: '/services/business-development', destination: '/about-us/partnering', permanent: false },
      { source: '/services/:slug', destination: '/about-us/what-we-do#:slug', permanent: false },
    ];
  },
};

export default nextConfig;
