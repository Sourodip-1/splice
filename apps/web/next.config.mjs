/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@postpipe/splice-core', '@postpipe/splice-store'],
  serverExternalPackages: ['yaml', '@neondatabase/serverless'],
};

export default nextConfig;

