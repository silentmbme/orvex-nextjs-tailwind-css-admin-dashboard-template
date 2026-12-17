import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  async redirects() {
    return [
      {
        source: "/documentation",
        destination: "/documentation/index.html",
        permanent: false,
      },
      {
        source: "/landingpage",
        destination: "/landingpage/index.html",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
