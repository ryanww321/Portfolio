import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The unlinked "Site info" page is gone; it was in the sitemap, so search engines may still have it.
  async redirects() {
    return [{ source: "/site", destination: "/", permanent: true }];
  },
  watchOptions: {
    pollIntervalMs: 1000,
  },
};

export default nextConfig;
