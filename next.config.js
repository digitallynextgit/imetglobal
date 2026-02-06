/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  reactStrictMode: true,
  output:"standalone",
  swcMinify: true,
  images: {
    domains: [
      "feeds.abplive.com",
      "images.unsplash.com",
      "media.istockphoto.com",
      "plus.unsplash.com",
      "flagpedia.net",
      "akm-img-a-in.tosshub.com",
      "media.assettype.com",
      "images.hindustantimes.com",
    ],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  webpack: (config, { dev, isServer }) => {
    // Handle client-side only modules
    if (!isServer) {
      // Configure module resolution fallbacks
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
        child_process: false,
      };

      // Ensure proper handling of 'self' reference in client-side code
      config.output = {
        ...config.output,
        globalObject:
          'typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : this',
      };

      // Configure chunk splitting for client bundles
      config.optimization = {
        ...config.optimization,
        splitChunks: {
          chunks: "async",
          minSize: 20000,
          maxSize: 244000,
          cacheGroups: {
            default: false,
            vendors: false,
            // Vendor chunk
            vendor: {
              name: "vendor",
              chunks: "all",
              test: /[\\]node_modules[\\]/,
              priority: 20,
              enforce: true,
              reuseExistingChunk: true,
            },
            // Commons chunk
            commons: {
              name: "commons",
              chunks: "all",
              minChunks: 2,
              priority: 10,
              reuseExistingChunk: true,
              enforce: true,
            },
          },
        },
      };
    }

    // Production optimizations
    if (!dev && !isServer) {
      config.optimization.minimize = true;
      config.optimization.concatenateModules = true;
    }

    return config;
  },
  experimental: {
    optimizeCss: true,
    scrollRestoration: true,
  },
};

module.exports = nextConfig;
