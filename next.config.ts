import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["axios-ntlm"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
