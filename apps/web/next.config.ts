import type { NextConfig } from "next";
import redirects from "./src/redirects.json" with { type: "json" };

const config: NextConfig = {
  transpilePackages: ["@bookacall/core"],
  poweredByHeader: false,
  // Old addresses of pages whose URL now follows the page name.
  async redirects() {
    return redirects;
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
      ],
    }];
  },
};

export default config;
