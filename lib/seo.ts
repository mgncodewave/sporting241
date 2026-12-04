import type { Metadata } from "next";

export function pageMeta(title: string, description: string, path: string, opts: { noindex?: boolean } = {}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: opts.noindex ? { index: false, follow: false } : undefined,
    openGraph: { type: "website", locale: "fr_GA", siteName: "Sporting 241", title, description, url: path },
    twitter: { card: "summary_large_image", title, description },
  };
}
