import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Genera salida autónoma (.next/standalone) optimizada para contenedores Docker y Cloud Run.
  output: "standalone",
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
