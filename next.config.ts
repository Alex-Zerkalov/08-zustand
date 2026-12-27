import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Не створювати AGENTS.md під час next dev
  agentRules: false,
};

export default nextConfig;
