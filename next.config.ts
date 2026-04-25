import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'beautiful-friend-e3b66d0581.media.strapiapp.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'gayabaru-desa.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
