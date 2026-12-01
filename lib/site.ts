import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const IS_INDEXABLE = process.env.NEXT_PUBLIC_INDEXABLE === "true";
export const SITE_NAME = "Cesare Catà";
export const DEFAULT_OG_IMAGE = "/images/bg_cesare-header1.webp";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
};

export function pageMetadata({ title, description, path, image = DEFAULT_OG_IMAGE, noindex }: PageSeo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "it_IT",
      siteName: SITE_NAME,
      url: path,
      title,
      description,
      images: [{ url: image }],
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
