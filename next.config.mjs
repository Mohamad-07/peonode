/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  
  images: {
    unoptimized: true,
    domains: ['res.cloudinary.com'],
  },

  // ----------- Redirects -----------
  async redirects() {
    return [
      {
        source: '/ads.txt',
        destination: 'https://srv.adstxtmanager.com/19390/rankstack.dev',
        permanent: true,
      },
      // Removed thin locale hubs -> English blog index (no article-level
      // equivalents exist, so locale articles intentionally return 404).
      {
        source: '/blogs/br',
        destination: '/blogs',
        permanent: true,
      },
      {
        source: '/blogs/sa',
        destination: '/blogs',
        permanent: true,
      },
      // NOTE: the legacy uppercase JetHost slug is NOT redirected here.
      // next.config redirects match paths case-insensitively, so a rule whose
      // destination equals its source modulo case becomes an infinite
      // self-redirect (the canonical lowercase URL looped on 308). It is
      // handled case-sensitively in middleware.js instead.
      // data-analytics service page retired -> replaced by cyber incident recovery
      {
        source: '/services/data-analytics',
        destination: '/services/cyber-incident-recovery',
        permanent: true,
      },
      // Branding & Creative page retired; preserve the old URL as a service-hub redirect.
      {
        source: '/services/branding-creative',
        destination: '/services',
        permanent: true,
      },
      // Renamed Kenya article -> new canonical slug
      {
        source: '/blogs/kenya-payment-gateway-options-small-business',
        destination: '/blogs/kenya-payment-gatway',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
