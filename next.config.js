/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  experimental: {
    serverComponentsExternalPackages: ['prisma', '@prisma/client'],
  },
  webpack: (config) => {
    config.externals.push('bufferutil', 'utf-8-validate');
    return config;
  },
};

module.exports = nextConfig;
