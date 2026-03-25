import createNextIntlPlugin from "next-intl/plugin";
// @ts-expect-error -- next-pwa has no type declarations
import withPWAInit from "next-pwa";
import type { NextConfig } from "next";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const withPWA = withPWAInit({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
});

const nextConfig: NextConfig = {
  output: "standalone",
};

export default withPWA(withNextIntl(nextConfig));
