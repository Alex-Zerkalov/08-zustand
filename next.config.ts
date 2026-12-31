import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Не створювати AGENTS.md під час next dev
  agentRules: false,
  async redirects() {
    return [
      {
        source: "/notes",
        destination: "/notes/filter/all",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
