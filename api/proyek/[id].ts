import { HTML_TEMPLATE } from "../../generated/html-template";

const SUPABASE_URL = "https://jwjzgxrinndfhtvkaeev.supabase.co";
const SUPABASE_KEY = "sb_publishable_3kIv0AJy5CepVJJ9MrjYtQ__mf6V5UX";
const SITE_NAME = "CV Modern Jaya Baru";
const DEFAULT_IMAGE = "https://cvmodernjayabaru.co.id/logo-cv-modern-jaya-baru.png";

// Escape a value for use inside an HTML attribute (meta content="...").
function escapeAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

interface ProjectRow {
  title?: string;
  description?: string;
  image?: string;
}

// Serves the project detail page with project-specific Open Graph / Twitter
// meta tags so that shared links (WhatsApp, Facebook, etc.) show the project
// image, title and description instead of the generic site logo.
export default async function handler(
  req: Request,
  context: { params: { id: string } }
) {
  const { id } = context.params;

  let project: ProjectRow | null = null;
  try {
    const url = `${SUPABASE_URL}/rest/v1/projects?id=eq.${encodeURIComponent(
      id
    )}&select=title,description,image`;
    const res = await fetch(url, {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
      },
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        project = data[0];
      }
    }
  } catch (err) {
    console.error("[project-seo] Failed to fetch project:", err);
  }

  let html = HTML_TEMPLATE;

  if (project && project.title) {
    const title = project.title.replace(/\s+/g, " ").trim();
    const description = (
      project.description || "Detail proyek CV Modern Jaya Baru"
    )
      .replace(/\s+/g, " ")
      .trim();
    const host = req.headers.get("host") || "cvmodernjayabaru.co.id";
    const pageUrl = `https://${host}/proyek/${id}`;
    // Social crawlers (WhatsApp, etc.) only process absolute URLs in meta
    // tags. Use the image URL directly when available; for data URIs (base64
    // images stored in the database), point to the image server function which
    // decodes and serves the image. Fall back to the site logo otherwise.
    let image: string;
    if (
      project.image &&
      (project.image.startsWith("http://") ||
        project.image.startsWith("https://"))
    ) {
      image = project.image;
    } else if (project.image && project.image.startsWith("data:")) {
      image = `https://${host}/proyek-image/${id}`;
    } else {
      image = DEFAULT_IMAGE;
    }

    html = html
      .replace(
        /<title>[\s\S]*?<\/title>/,
        `<title>${escapeAttr(title)} | ${SITE_NAME}</title>`
      )
      .replace(
        /<link rel="canonical" href="[^"]*"/,
        `<link rel="canonical" href="${escapeAttr(pageUrl)}"`
      )
      .replace(
        /<meta name="description" content="[^"]*"/,
        `<meta name="description" content="${escapeAttr(description)}"`
      )
      .replace(
        /<meta property="og:title" content="[^"]*"/,
        `<meta property="og:title" content="${escapeAttr(title)}"`
      )
      .replace(
        /<meta property="og:description" content="[^"]*"/,
        `<meta property="og:description" content="${escapeAttr(description)}"`
      )
      .replace(
        /<meta property="og:image" content="[^"]*"/,
        `<meta property="og:image" content="${escapeAttr(image)}"`
      )
      .replace(
        /<meta property="og:url" content="[^"]*"/,
        `<meta property="og:url" content="${escapeAttr(pageUrl)}"`
      )
      .replace(
        /<meta property="og:type" content="[^"]*"/,
        `<meta property="og:type" content="article"`
      )
      .replace(
        /<meta name="twitter:title" content="[^"]*"/,
        `<meta name="twitter:title" content="${escapeAttr(title)}"`
      )
      .replace(
        /<meta name="twitter:description" content="[^"]*"/,
        `<meta name="twitter:description" content="${escapeAttr(description)}"`
      )
      .replace(
        /<meta name="twitter:image" content="[^"]*"/,
        `<meta name="twitter:image" content="${escapeAttr(image)}"`
      );
  }

  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=3600",
    },
  });
}
