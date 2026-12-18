import './src/env';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Env validation runs here during `next dev` and `next build`.
  cacheComponents: true,
  partialPrefetching: true,
  typedRoutes: true,
  reactCompiler: true,
  agentRules: false,
  experimental: {
    turbopackRustReactCompiler: true,
    turbopackLazyDynamicImports: true,
    agentUpgrade: false, // 16.5+ writes an AGENTS.md block when enabled; security alerts come from the SessionStart hook
  },
};

export default nextConfig;
