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
      {
        protocol: 'https',
        hostname: 'anzaraltd.s3.amazonaws.com',
        pathname: '**', // Match all paths under the hostname
      },
      {
        protocol: 'https',
        hostname: 'shordindu.com.bd',
        pathname: '**', // Match all paths under the hostname
      },
      {
        protocol: 'https',
        hostname: 'i.ibb.co',
        pathname: '**', // Match all paths under the hostname
      },
      
    ],
  },

  experimental: {
    authInterrupts: true,
  },
  
};

export default nextConfig;