import type {NextConfig} from 'next';

// The site moved to airwingtechnologies.co. Every URL on this deployment
// (airwingtechnologies.com, www, and the vercel.app alias) permanently
// redirects to the new home page, so search engines transfer the ranking.
const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        destination: 'https://airwingtechnologies.co/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
