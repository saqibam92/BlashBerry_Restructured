/** @type {import('next').NextConfig} */
const nextConfig = {
  // Add any configurations here if needed, for example, images domains.
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
      },
    ],
  },
};

export default nextConfig;
