import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // O CSS da página é pequeno: embutir no HTML evita uma requisição que bloqueia a renderização.
    inlineCss: true,
  },
};

export default nextConfig;
