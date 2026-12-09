import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    // AVIF first (smallest), WebP as the fallback for browsers without AVIF.
    formats: ["image/avif", "image/webp"],
  },
};

export default withNextIntl(nextConfig);
