import { useSEO } from "@/hooks/useSEO";

interface SEOProps {
  title: string;
  description: string;
  image?: string;
  url?: string;
  type?: string;
}

export function SEO({ title, description, image, url, type = "website" }: SEOProps) {
  useSEO({ title, description, image, url, type });
  return null;
}