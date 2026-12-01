/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
          {
            protocol: 'http',
            hostname: 'www.menucool.com',
            port: '', 
          },
          {
            protocol: 'https',
            hostname: 'imgs.search.brave.com',
          },
        ],
      },
};

export default nextConfig;