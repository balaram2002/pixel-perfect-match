// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages serves a project site from /<repo-name>/, and Netlify serves from /.
// Both are static hosts with no server runtime, so STATIC_SITE=true or GITHUB_PAGES=true
// enables the static SPA shell build. Local dev and Lovable preview stay unchanged.
const isGithubPages = process.env.GITHUB_PAGES === "true";
const isStaticSite = isGithubPages || process.env.STATIC_SITE === "true";
const repoBasepath = "/pixel-perfect-match/";

export default defineConfig({
  ...(isGithubPages ? { vite: { base: repoBasepath } } : {}),
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    ...(isStaticSite
      ? {
          ...(isGithubPages ? { router: { basepath: repoBasepath } } : {}),
          spa: {
            enabled: true,
            maskPath: "/",
            prerender: { enabled: true, crawlLinks: false, retryCount: 1 },
          },
        }
      : {}),
  },
});
