/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["flagpedia.net", "iplix.in", "i2-prod.cornwalllive.com"],
    deviceSizes: [320, 420, 768, 1024, 1200], 
    imageSizes: [16, 32, 48, 64, 96], 
  },
};

export default nextConfig;
