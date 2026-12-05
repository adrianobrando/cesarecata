import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const IS_INDEXABLE = process.env.NEXT_PUBLIC_INDEXABLE === "true";
export const SITE_NAME = "Cesare Catà";
export const DEFAULT_OG_IMAGE = "/images/pic-cesare_2.jpg";

export function robotsMetadata(noindex = false): NonNullable<Metadata["robots"]> {
  const index = IS_INDEXABLE && !noindex;

  return {
    index,
    follow: index,
    googleBot: index
      ? {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        }
      : { index: false, follow: false },
  };
}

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
    twitter: { card: "summary_large_image", images: [image] },
    other: { "article:publisher": "https://www.facebook.com/cesare.cata" },
    robots: robotsMetadata(noindex),
  };
}
