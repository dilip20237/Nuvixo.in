import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // Apply CSP headers to all routes
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              // Scripts — allow Next.js inline scripts + Cal.com embed scripts
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cal.com https://*.cal.com",
              // Styles — allow inline styles used by Cal.com embed
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cal.com https://*.cal.com",
              // Fonts
              "font-src 'self' https://fonts.gstatic.com",
              // Images
              "img-src 'self' data: blob: https:",
              // API connections — Web3Forms + Cal.com
              "connect-src 'self' https://api.web3forms.com https://cal.com https://*.cal.com",
              // iframes — Cal.com scheduling embed
              "frame-src https://cal.com https://*.cal.com",
              // Media
              "media-src 'self' blob:",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
