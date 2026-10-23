/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Caddy compresses responses in front of the app.
  compress: false,
  // Set by scripts/deploy.sh on the server: emits a self-contained server.js in .next/standalone.
  output: process.env.NEXT_STANDALONE === '1' ? 'standalone' : undefined,
  poweredByHeader: false,
};
export default nextConfig;
