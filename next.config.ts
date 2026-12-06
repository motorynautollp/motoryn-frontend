import type { NextConfig } from "next";

// The four category URLs all open the single /vehicles page with the right filter applied.
// Any query on the old URL (e.g. ?brand=BMW) is carried over.
const CATEGORY_ROUTES = [
  { source: "/used-cars", query: "type=car&segment=used" },
  { source: "/used-bikes", query: "type=bike&segment=used" },
  { source: "/premium-cars", query: "type=car&segment=premium" },
  { source: "/premium-bikes", query: "type=bike&segment=premium" },
];

const nextConfig: NextConfig = {
  images: {
    // photos are resized by Unsplash's CDN (see src/lib/imageLoader.ts)
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts",
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  async redirects() {
    return CATEGORY_ROUTES.map(({ source, query }) => ({
      source,
      destination: `/vehicles?${query}`,
      permanent: false,
    }));
  },
};

export default nextConfig;
