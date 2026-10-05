import { useEffect } from "react";

interface HeadProps {
  title: string;
  description: string;
  image: string;
  url: string;
  type?: string;
  siteName?: string;
}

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

export function Head({
  title,
  description,
  image,
  url,
  type = "website",
  siteName = "CV Modern Jaya Baru",
}: HeadProps) {
  useEffect(() => {
    // Document title
    document.title = `${title} | ${siteName}`;

    // Basic meta
    setMetaTag("name", "description", description);

    // Open Graph
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:image", image);
    setMetaTag("property", "og:url", url);
    setMetaTag("property", "og:type", type);
    setMetaTag("property", "og:site_name", siteName);
    setMetaTag("property", "og:locale", "id_ID");

    // Twitter Card
    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", description);
    setMetaTag("name", "twitter:image", image);

    // Canonical
    setCanonical(url);
  }, [title, description, image, url, type, siteName]);

  return null;
}
