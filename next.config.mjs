export default {
  output: "standalone",
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: { unoptimized: true, localPatterns: [], remotePatterns: [] },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
    ]
  },
}
