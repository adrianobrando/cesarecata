import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from "next/constants";

const OFFICIAL_SITE_URL = "https://cesarecatacesare.it";
const PRODUCTION_BRANCH = "main";

// Indicizzabile solo: build di produzione, URL ufficiale e (su Cloudflare Pages) branch di produzione.
// Valore congelato in build: a runtime edge le variabili CF_PAGES_* non esistono.
const isIndexable = (phase: string) =>
  phase === PHASE_PRODUCTION_BUILD &&
  process.env.NEXT_PUBLIC_SITE_URL === OFFICIAL_SITE_URL &&
  (!process.env.CF_PAGES || process.env.CF_PAGES_BRANCH === PRODUCTION_BRANCH);

const nextConfig = (phase: string): NextConfig => ({
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
  env: { NEXT_PUBLIC_INDEXABLE: isIndexable(phase) ? "true" : "false" },
  async redirects() {
    return [
      { source: "/teaching", destination: "/corsi", statusCode: 301 },
      { source: "/books", destination: "/libri-e-scritti", statusCode: 301 },
      { source: "/performing", destination: "/lezioni-spettacolo", statusCode: 301 },
      { source: "/literary-travels", destination: "/viaggi-letterari", statusCode: 301 },
      { source: "/upcoming-events", destination: "/calendario", statusCode: 301 },
      { source: "/portfolio/:slug*", destination: "/libri-e-scritti", statusCode: 301 },
      { source: "/magicalafternoon", destination: "/lezioni-spettacolo", statusCode: 301 },
    ];
  },
  /* config options here */
  // Rimosse per Next 15 / Cloudflare Edge:
  // cacheComponents: true,
  // partialPrefetching: true,
  // turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
});

export default nextConfig;
