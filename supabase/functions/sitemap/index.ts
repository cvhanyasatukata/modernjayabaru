import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const BASE_URL = "https://cvmodernjayabaru.co.id";

const STATIC_PAGES = [
  { path: "", changefreq: "weekly", priority: "1.0" },
  { path: "/perusahaan", changefreq: "monthly", priority: "0.9" },
  { path: "/proyek", changefreq: "weekly", priority: "0.9" },
  { path: "/pelayanan", changefreq: "monthly", priority: "0.8" },
  { path: "/karir", changefreq: "monthly", priority: "0.7" },
  { path: "/news", changefreq: "weekly", priority: "0.8" },
  { path: "/pajak", changefreq: "yearly", priority: "0.6" },
  { path: "/kontak", changefreq: "yearly", priority: "0.7" },
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildUrlEntry(
  loc: string,
  lastmod?: string,
  changefreq = "monthly",
  priority = "0.7"
): string {
  const lastmodTag = lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : "";
  return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n${lastmodTag}    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const [projectsRes, newsRes] = await Promise.all([
      supabase.from("projects").select("id, created_at, updated_at"),
      supabase.from("news").select("id, created_at, updated_at"),
    ]);

    if (projectsRes.error) {
      console.error("[sitemap] Error fetching projects:", projectsRes.error);
    }
    if (newsRes.error) {
      console.error("[sitemap] Error fetching news:", newsRes.error);
    }

    const entries: string[] = [];

    // Halaman statis
    for (const page of STATIC_PAGES) {
      entries.push(
        buildUrlEntry(
          `${BASE_URL}${page.path}`,
          undefined,
          page.changefreq,
          page.priority
        )
      );
    }

    // Detail proyek (dinamis dari database)
    if (projectsRes.data) {
      for (const p of projectsRes.data) {
        const date = (p.updated_at || p.created_at || "").slice(0, 10);
        entries.push(
          buildUrlEntry(
            `${BASE_URL}/proyek/${p.id}`,
            date || undefined,
            "monthly",
            "0.8"
          )
        );
      }
    }

    // Detail berita (dinamis dari database)
    if (newsRes.data) {
      for (const n of newsRes.data) {
        const date = (n.updated_at || n.created_at || "").slice(0, 10);
        entries.push(
          buildUrlEntry(
            `${BASE_URL}/news/${n.id}`,
            date || undefined,
            "monthly",
            "0.7"
          )
        );
      }
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join(
      "\n"
    )}\n</urlset>`;

    console.log(
      `[sitemap] Generated sitemap with ${entries.length} URLs`
    );

    return new Response(xml, {
      status: 200,
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        ...corsHeaders,
      },
    });
  } catch (error) {
    console.error("[sitemap] Unexpected error:", error);
    return new Response("Internal Server Error", {
      status: 500,
      headers: corsHeaders,
    });
  }
});
