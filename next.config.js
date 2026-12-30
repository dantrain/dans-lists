import nextPWA from "@ducanh2912/next-pwa";

/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
await import("./src/env.js");

const withPWA = nextPWA({
  dest: "public",
  disable: process.env.NODE_ENV !== "production",
  customWorkerSrc: "worker",
});

const config = withPWA({
  // Turbopack config silences the "webpack config detected" warning
  // PWA plugin requires webpack, so builds use --webpack flag
  turbopack: {},
  // Stop `next dev` from generating an AGENTS.md
  agentRules: false,
  experimental: { agentUpgrade: false },
});

export default config;
