/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React strict mode for better development warnings
  reactStrictMode: true,

  // Image optimization config
  images: {
    remotePatterns: [],
  },

  // Experimental features
  experimental: {
    // Optimize package imports for large libraries
    optimizePackageImports: [
      "lucide-react",
      "recharts",
      "@radix-ui/react-dialog",
      "@radix-ui/react-tabs",
    ],
  },
};

module.exports = nextConfig;
