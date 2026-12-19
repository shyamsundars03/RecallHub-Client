import type { NextConfig } from 'next';
import { ApiProxy } from './src/constants/routes/api-routes';
import { readApiOrigin } from './src/lib/api-origin';

const apiOrigin = readApiOrigin();

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  async rewrites() {
    return [
      {
        source: ApiProxy.SOURCE,
        destination: `${apiOrigin}/:path*`,
      },
    ];
  },
};

export default nextConfig;
