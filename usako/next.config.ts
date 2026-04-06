import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  allowedDevOrigins: ["usako.fr", "www.usako.fr"],
};

export default nextConfig;
