/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@splice-mcp/core', '@splice-mcp/store'],
  serverExternalPackages: ['yaml', '@neondatabase/serverless'],
};

export default nextConfig;

