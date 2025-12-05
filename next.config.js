/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ["pdf-parse", "puppeteer-core", "@sparticuz/chromium-min"],
  },
}

module.exports = nextConfig
