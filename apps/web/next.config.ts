import type { NextConfig } from "next";
import { categoryRedirectRules, categoryRewriteRules } from "./src/lib/category-urls";
import { legacyRedirectRules } from "./src/lib/legacy-urls";

const nextConfig: NextConfig = {
  transpilePackages: ["@hr-ecom/shared"],
  /**
   * Cap ISR stale-while-revalidate. Next default (~1 year) kept wrong product prices
   * in CloudFront/HTML long after DynamoDB + API had the correct storefront price.
   */
  expireTime: 300,
  async redirects() {
    return [
      ...categoryRedirectRules(),
      ...legacyRedirectRules(),
      // Prefer 301 over Next's default 308 for permanent:true so crawlers treat these as classic permanent moves.
      // Legacy /cities/* → canonical /send-gifts-to-* (handled by locations/[slug] dynamic route).
      { source: "/cities/:slug", destination: "/send-gifts-to-:slug", statusCode: 301 },
      { source: "/cities/:slug/", destination: "/send-gifts-to-:slug", statusCode: 301 },
      // Previous location URLs → current gifts URLs.
      { source: "/send-rakhi-to-:slug", destination: "/send-gifts-to-:slug", statusCode: 301 },
      { source: "/send-rakhi-to/:city", destination: "/send-gifts-to-:city", statusCode: 301 },
      { source: "/send-rakhi-to/:city/", destination: "/send-gifts-to-:city", statusCode: 301 },
      { source: "/rakhi-from-uk", destination: "/gifts-from-uk", statusCode: 301 },
      { source: "/rakhi-from-uk/", destination: "/gifts-from-uk", statusCode: 301 },
      { source: "/rakhi-from-canada", destination: "/gifts-from-canada", statusCode: 301 },
      { source: "/rakhi-from-canada/", destination: "/gifts-from-canada", statusCode: 301 },
      // Slash form → hyphenated canonical (keeps one public URL per city).
      { source: "/send-gifts-to/:city", destination: "/send-gifts-to-:city", statusCode: 301 },
      { source: "/send-gifts-to/:city/", destination: "/send-gifts-to-:city", statusCode: 301 },
      { source: "/gifts-from-uk/", destination: "/gifts-from-uk", statusCode: 301 },
      { source: "/gifts-from-canada/", destination: "/gifts-from-canada", statusCode: 301 },
      // Blog article trailing slash → canonical slug (SEO stub upgraded to full guide).
      {
        source: "/blog/what-to-gift-bhabhi-on-raksha-bandhan/",
        destination: "/blog/what-to-gift-bhabhi-on-raksha-bandhan",
        statusCode: 301,
      },
      {
        source: "/blog/what-is-lumba-rakhi/",
        destination: "/blog/what-is-lumba-rakhi",
        statusCode: 301,
      },
      { source: "/sitemap.rss", destination: "/sitemap.xml", statusCode: 301 },
      { source: "/thanksgiving-day", destination: "/christmas-gifts-to-usa", statusCode: 301 },
      { source: "/thanksgiving-day/", destination: "/christmas-gifts-to-usa", statusCode: 301 },
      { source: "/flowers", destination: "/flower-to-usa", statusCode: 301 },
      { source: "/flowers/", destination: "/flower-to-usa", statusCode: 301 },
      { source: "/cakes", destination: "/cakes-to-usa", statusCode: 301 },
      { source: "/cakes/", destination: "/cakes-to-usa", statusCode: 301 },
      { source: "/hampers", destination: "/hampers-to-usa", statusCode: 301 },
      { source: "/hampers/", destination: "/hampers-to-usa", statusCode: 301 },
      { source: "/combos", destination: "/combo-to-usa", statusCode: 301 },
      { source: "/combos/", destination: "/combo-to-usa", statusCode: 301 },
      { source: "/about-us", destination: "/about", statusCode: 301 },
      { source: "/about-us/", destination: "/about", statusCode: 301 },
      { source: "/contact-us", destination: "/contact", statusCode: 301 },
      { source: "/contact-us/", destination: "/contact", statusCode: 301 },
      { source: "/send-gifts-to-fairfax-va", destination: "/send-gifts-to-fairfax-virginia", statusCode: 301 },
      { source: "/send-gifts-to-fairfax-va/", destination: "/send-gifts-to-fairfax-virginia", statusCode: 301 },
      { source: "/christmas", destination: "/christmas-gifts-to-usa", statusCode: 301 },
      { source: "/christmas/", destination: "/christmas-gifts-to-usa", statusCode: 301 },
      { source: "/new-year", destination: "/new-year-gifts-to-usa", statusCode: 301 },
      { source: "/new-year/", destination: "/new-year-gifts-to-usa", statusCode: 301 },
      { source: "/valentines-day", destination: "/valentines-day-gifts-to-usa", statusCode: 301 },
      { source: "/valentines-day/", destination: "/valentines-day-gifts-to-usa", statusCode: 301 },
      { source: "/valentines-day/rose-day", destination: "/valentines-day/rose-day-to-usa", statusCode: 301 },
      { source: "/valentines-day/propose-day", destination: "/valentines-day/propose-day-to-usa", statusCode: 301 },
      { source: "/valentines-day/chocolate-day", destination: "/valentines-day/chocolate-day-to-usa", statusCode: 301 },
      { source: "/valentines-day/teddy-day", destination: "/valentines-day/teddy-day-to-usa", statusCode: 301 },
      { source: "/valentines-day/promise-day", destination: "/valentines-day/promise-day-to-usa", statusCode: 301 },
      { source: "/valentines-day/hug-day", destination: "/valentines-day/hug-day-to-usa", statusCode: 301 },
      { source: "/valentines-day/kiss-day", destination: "/valentines-day/kiss-day-to-usa", statusCode: 301 },
      { source: "/valentines-day-gifts-to-usa/rose-day", destination: "/valentines-day/rose-day-to-usa", statusCode: 301 },
      { source: "/valentines-day-gifts-to-usa/propose-day", destination: "/valentines-day/propose-day-to-usa", statusCode: 301 },
      { source: "/valentines-day-gifts-to-usa/chocolate-day", destination: "/valentines-day/chocolate-day-to-usa", statusCode: 301 },
      { source: "/valentines-day-gifts-to-usa/teddy-day", destination: "/valentines-day/teddy-day-to-usa", statusCode: 301 },
      { source: "/valentines-day-gifts-to-usa/promise-day", destination: "/valentines-day/promise-day-to-usa", statusCode: 301 },
      { source: "/valentines-day-gifts-to-usa/hug-day", destination: "/valentines-day/hug-day-to-usa", statusCode: 301 },
      { source: "/valentines-day-gifts-to-usa/kiss-day", destination: "/valentines-day/kiss-day-to-usa", statusCode: 301 },
    ];
  },
  async rewrites() {
    return [
      ...categoryRewriteRules(),
      // All city/state landings (express + secondary + other) → one dynamic handler.
      { source: "/send-gifts-to-:slug", destination: "/locations/:slug" },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [64, 96, 128, 256, 384],
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
    NEXT_PUBLIC_RAZORPAY_KEY_ID: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    NEXT_PUBLIC_COGNITO_USER_POOL_ID: process.env.NEXT_PUBLIC_COGNITO_USER_POOL_ID,
    NEXT_PUBLIC_COGNITO_CLIENT_ID: process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID,
    NEXT_PUBLIC_COGNITO_REGION: process.env.NEXT_PUBLIC_COGNITO_REGION,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_CDN_URL: process.env.NEXT_PUBLIC_CDN_URL,
  },
};

export default nextConfig;
