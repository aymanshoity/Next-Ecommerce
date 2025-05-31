import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'icthub-ecommerce.s3.amazonaws.com',
        pathname: '**', // Match all paths under the hostname
      },
      {
        protocol: 'https',
        hostname: 'icthub-ecommerce.s3.ap-southeast-1.amazonaws.com',
        pathname: '**', // Match all paths under the hostname
      },
      
    ],
  },

  experimental: {
    authInterrupts: true,
  },
  images: {
    domains: [
      'anzaraltd.s3.amazonaws.com','shordindu.com.bd',
      'i.ibb.co',
      // add any other domains you use for images
    ],
  },
};

export default nextConfig;