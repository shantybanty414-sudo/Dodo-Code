const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['localhost', 'res.cloudinary.com', 'images.unsplash.com'],
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    // appDir: true, // Removed as it's not needed in Next.js 13.4+
    // fontLoaders: [  // Removed as it's not needed
    //   { loader: '@next/font/google', options: [{ subsets: ['latin'] }] }
    // ],
  },
  webpack: (config, { isServer }) => {
    // Add support for SVG imports
    config.module.rules.push({
      test: /\.svg$/i,
      issuer: /\.[jt]sx?$/,
      use: ['@svgr/webpack'],
    });

    return config;
  },
};

module.exports = nextConfig;