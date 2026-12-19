import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  redirects() {
    return [{ source: '/blog', destination: '/projects', permanent: true }];
  },
};

export default nextConfig;
