/** @type {import('next').NextConfig} */
module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.stoxkart.com",
      },
    ],
  },
  reactStrictMode: true,
  swcMinify: true,
  output: "standalone",
};
