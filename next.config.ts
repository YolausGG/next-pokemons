import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  images:{
    remotePatterns:[{
      protocol: 'https',
      hostname: 'images.unsplash.com'
    },   
    {
      protocol: 'https',
      hostname: 'raw.githubusercontent.com'
    }   
    ]
  },
  
  /* config options here */
};

export default nextConfig;
