/**
 * Two build targets:
 *  - default: a Node server (`next start`), with the inquiry API route and security headers.
 *  - GITHUB_PAGES=true: a static export for GitHub Pages, served from /<repo>.
 */
const pages = process.env.GITHUB_PAGES === "true";
const basePath = pages ? process.env.PAGES_BASE_PATH || "/dueora" : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  eslint: { ignoreDuringBuilds: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_STATIC_HOST: pages ? "1" : "",
  },
  ...(pages
    ? {
        output: "export",
        distDir: "out",
        basePath,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        // Lets a production build run alongside `next dev` (NEXT_DIST_DIR=.next-prod).
        distDir: process.env.NEXT_DIST_DIR || ".next",
        async headers() {
          return [
            {
              source: "/:path*",
              headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "X-Frame-Options", value: "DENY" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
              ],
            },
          ];
        },
      }),
};
export default nextConfig;
