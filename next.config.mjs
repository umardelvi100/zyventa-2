/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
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
