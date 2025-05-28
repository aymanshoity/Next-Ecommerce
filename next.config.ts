import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    // dynamicIO: true,
    
    authInterrupts: true,
    
  },
  images: {
    domains: [
      'anzaraltd.s3.amazonaws.com',
      'i.ibb.co',
      // add any other domains you use for images
    ],
  },
};

export default nextConfig;
