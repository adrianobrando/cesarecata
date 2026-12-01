import type { MetadataRoute } from "next";
import { spettacoli } from "@/data/spettacoli";
import { SITE_URL } from "@/lib/site";

const paths = [
  "/",
  "/biografia",
  "/calendario",
  "/contatti",
  "/corsi",
  "/lezioni-spettacolo",
  "/libri-e-scritti",
  "/viaggi-letterari",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL.replace(/\/$/, "");
  return [...paths, ...spettacoli.map((show) => `/lezioni-spettacolo/${show.id}`)].map((path) => ({
    url: `${base}${path === "/" ? "" : path}`,
  }));
}
