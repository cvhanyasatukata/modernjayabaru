import { useEffect } from "react";

interface SEOOptions {
  title: string;
  description: string;
  image?: string;
  url?: string;
  type?: string;
}

const SITE_NAME = "CV Modern Jaya Baru";
const DEFAULT_IMAGE = "https://www.cvmodernjayabaru.co.id/logo-cv-modern-jaya-baru.png";

function setMetaTag(attr: "name" | "property", key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`
  );
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function setCanonical(url: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = url;
}

function toAbsoluteUrl(input?: string): string {
  if (!input) return DEFAULT_IMAGE;
  // Data URLs (base64 images) should be returned as-is
  if (input.startsWith("data:")) return input;
  if (input.startsWith("http://") || input.startsWith("https://")) return input;
  if (input.startsWith("//")) return `https:${input}`;
  // Gunakan domain publik tetap untuk gambar proyek/news agar konsisten
  if (input.startsWith("/proyek-image/") || input.startsWith("/news-image/")) {
    return `https://www.cvmodernjayabaru.co.id${input}`;
  }
  return `${window.location.origin}${input.startsWith("/") ? "" : "/"}${input}`;
}

export function useSEO({ title, description, image, url, type = "website" }: SEOOptions) {
  useEffect(() => {
    const finalUrl = url || window.location.href;
    const finalImage = toAbsoluteUrl(image);

    // Document title
    document.title = `${title} | ${SITE_NAME}`;

    // Basic meta
    setMetaTag("name", "description", description);

    // Open Graph
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:image", finalImage);
    setMetaTag("property", "og:url", finalUrl);
    setMetaTag("property", "og:type", type);
    setMetaTag("property", "og:site_name", SITE_NAME);
    setMetaTag("property", "og:locale", "id_ID");

    // Twitter Card
    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", description);
    setMetaTag("name", "twitter:image", finalImage);

    // Canonical
    setCanonical(finalUrl);
  }, [title, description, image, url, type]);
}
