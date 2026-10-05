import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const supabase = createClient(
  Deno.env.get("SUPABASE_URL") || "https://jwjzgxrinndfhtvkaeev.supabase.co",
  Deno.env.get("SUPABASE_ANON_KEY") || "sb_publishable_3kIv0AJy5CepVJJ9MrjYtQ__mf6V5UX"
);

// Daftar crawler media sosial
const crawlerUserAgents = [
  "facebookexternalhit",
  "twitterbot",
  "rogerbot",
  "linkedinbot",
  "embedly",
  "quora link preview",
  "showyoubot",
  "outbrain",
  "pinterest",
  "whatsapp",
  "applebot",
  "googlebot",
  "bingbot",
  "baidu",
  "yandex",
  "vkshare",
  "w3c_",
  "developers.google",
];

function isCrawler(ua: string): boolean {
  if (!ua) return false;
  const lower = ua.toLowerCase();
  return crawlerUserAgents.some((crawler) => lower.includes(crawler));
}

function toAbsoluteUrl(input?: string): string {
  if (!input) return "https://cvmodernjayabaru.co.id/logo-cv-modern-jaya-baru.png";
  if (input.startsWith("data:")) return "https://cvmodernjayabaru.co.id";
  if (input.startsWith("http://") || input.startsWith("https://")) return input;
  if (input.startsWith("//")) return `https:${input}`;
  return `https://cvmodernjayabaru.co.id${input.startsWith("/") ? "" : "/"}${input}`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
        "Access-Control-Allow-Methods": "GET, OPTIONS",
      },
    });
  }

  const url = new URL(req.url);
  const ua = req.headers.get("user-agent") || "";

  let pathName = url.pathname;

  // Cek apakah request dari crawler
  const isBrowser = !isCrawler(ua);

  if (isBrowser) {
      // Untuk browser, baca index.html statis dari filesystem
      let indexHtml: string;
      try {
        indexHtml = readFileSync(join(__dirname, "..", "..", "dist", "index.html"), "utf-8");
      } catch {
        // Fallback jika dist/index.html belum ada (development mode)
        indexHtml = `<!doctype html>
  <html lang="id">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>CV Modern Jaya Baru</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    </head>
    <body>
      <div id="root"></div>
      <script type="module" src="https://cvmodernjayabaru.co.id/src/main.tsx"></script>
    </body>
  </html>`;
      }
      return new Response(indexHtml, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
        },
      });
    }

  let title = "CV Modern Jaya Baru";
  let description = "Perusahaan kontraktor konstruksi yang berbasis di Kota Banda Aceh, Provinsi Aceh. Spesialisasi: Kontraktor konstruksi sipil, pengerjaan bangunan gedung, dan leveransier.";
  let image = "https://cvmodernjayabaru.co.id/logo-cv-modern-jaya-baru.png";
  let ogType = "website";

  // Ekstrak id dari path
  const match = pathName.match(/^(\/proyek|\/news)\/([^/]+)$/);
  if (match) {
    const kind = match[1] === "/proyek" ? "projects" : "news";
    const id = match[2];

    try {
      let data;
      if (kind === "projects") {
        const result = await supabase.from(kind).select("*").eq("id", id).single();
        data = result.data;
      } else {
        const result = await supabase.from(kind).select("*").eq("id", id).single();
        data = result.data;
      }

      if (data) {
        title = escapeHtml(String(data.title || ""));
        description = escapeHtml(String(data.description || ""));
        if (kind === "projects") {
          const projectId = String(data.id);
          image = `https://cvmodernjayabaru.co.id/proyek-image/${projectId}`;
          ogType = "article";
        } else {
          image = `https://cvmodernjayabaru.co.id/news-image/${id}`;
          ogType = "article";
        }
      }
    } catch (err) {
      console.error("[render] Error fetching data:", err);
    }
  }

  const ogImage = toAbsoluteUrl(image);

  // HTML template dengan meta tags dinamis
  const metaTags = [
    `<title>${escapeHtml(title)} | CV Modern Jaya Baru</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`,
    `<meta property="og:url" content="${escapeHtml(url.href)}" />`,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`,
    `<meta property="og:site_name" content="CV Modern Jaya Baru" />`,
    `<meta property="og:locale" content="id_ID" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
  ].join("\n    ");

  const html = `<!doctype html>
<html lang="id">
  <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
${metaTags}
      <link rel="canonical" href="${escapeHtml(url.href)}" />
      <link rel="icon" type="image/png" sizes="16x16" href="/logo.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/logo.png" />
      <link rel="icon" type="image/png" sizes="48x48" href="/logo.png" />
      <link rel="icon" type="image/png" sizes="192x192" href="/logo.png" />
      <link rel="icon" type="image/png" sizes="512x512" href="/logo.png" />
      <link rel="shortcut icon" href="/logo.png" type="image/png" />
      <link rel="apple-touch-icon" sizes="180x180" href="/logo.png" />
      <link rel="apple-touch-icon" sizes="192x192" href="/logo.png" />
      <meta name="theme-color" content="#FF6F00" />
      <meta name="description" content="${escapeHtml(description)}" />
      <meta property="og:title" content="${escapeHtml(title)}" />
      <meta property="og:description" content="${escapeHtml(description)}" />
      <meta property="og:image" content="${escapeHtml(ogImage)}" />
      <meta property="og:url" content="${escapeHtml(url.href)}" />
      <meta property="og:type" content="${escapeHtml(ogType)}" />
      <meta property="og:site_name" content="CV Modern Jaya Baru" />
      <meta property="og:locale" content="id_ID" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="${escapeHtml(title)}" />
      <meta name="twitter:description" content="${escapeHtml(description)}" />
      <meta name="twitter:image" content="${escapeHtml(ogImage)}" />
      
      <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "CV Modern Jaya Baru",
        "url": "https://cvmodernjayabaru.co.id",
        "logo": "https://cvmodernjayabaru.co.id/logo-cv-modern-jaya-baru.png",
        "description": "Perusahaan kontraktor konstruksi yang berbasis di Kota Banda Aceh, Provinsi Aceh. Spesialisasi: Kontraktor konstruksi sipil, pengerjaan bangunan gedung, dan leveransier.",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Jl. Kampus Unida, Lamtemen Tim., Kec. Jaya Baru",
          "addressLocality": "Kota Banda Aceh",
          "addressRegion": "Aceh",
          "postalCode": "23232",
          "addressCountry": "ID"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "customer service",
          "area_served": "ID",
          "availableLanguage": "id"
        },
        "sameAs": [
          "https://www.indokontraktor.id/",
          "https://www.google.com/maps/place/CV.+Modern+Jaya+Baru"
        ]
      }
      </script>
  </head>

  <body>
    <div id="root"></div>
    <script type="module" src="https://cvmodernjayabaru.co.id/src/main.tsx"></script>
  </body>
</html>`;

  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=60",
    },
  });
});
