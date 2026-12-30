import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // The fade between pages; see PageFade.tsx
  experimental: { viewTransition: true },
  // The agencies landing page was replaced by the menu dropdown; old links go to the home page section
  async redirects() {
    return [{ source: '/agencies', destination: '/#agencies', permanent: false }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
