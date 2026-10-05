// Vercel Serverless Function: /api/news/[id]
// Mengganti OG meta tags dengan data berita spesifik agar social media preview
// (WhatsApp, Facebook, dll) menampilkan gambar berita bukan logo default.

import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

// Import HTML template yang di-generate oleh Vite plugin saat build
import { HTML_TEMPLATE } from "../../../generated/html-template.ts";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL") || "https://jwjzgxrinndfhtvkaeev.supabase.co",
  Deno.env.get("SUPABASE_ANON_KEY") || "sb_publishable_3kIv0AJy5CepVJJ9MrjYtQ__mf6V5UX"
);

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const url = new URL(req.url);
  const pathParts = url.pathname.split("/").filter(Boolean);
  const id = pathParts[pathParts.indexOf("news") + 1];

  if (!id) {
    return new Response("Not Found", { status: 404, headers: corsHeaders });
  }

  try {
    // Fetch news data from Supabase
    const { data, error } = await supabase
      .from("news")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) {
      return new Response("News not found", { status: 404, headers: corsHeaders });
    }

    let html = HTML_TEMPLATE;

    // Replace OG tags with news-specific data
    // Ambil protocol/host dari request header (lebih reliable daripada origin)
    const protocol = req.headers.get("x-forwarded-proto") || req.headers.get("protocol") || "https";
    const host = req.headers.get("host") || "cvmodernjayabaru.co.id";
    const origin = `${protocol}://${host}`;

    const imageUrl = `${origin}/api/news-image/${data.id}`;
    html = html.replace(
      /<meta property="og:image" content="[^"]*"\/?>/,
      `<meta property="og:image" content="${imageUrl}" />`,
    );
    html = html.replace(
      /<meta property="og:title" content="[^"]*"\/?>/,
      `<meta property="og:title" content="${data.title}" />`,
    );
    html = html.replace(
      /<meta name="description" content="[^"]*"\/?>/,
      `<meta name="description" content="${data.excerpt}" />`,
    );
    html = html.replace(
      /<meta property="og:description" content="[^"]*"\/?>/,
      `<meta property="og:description" content="${data.excerpt}" />`,
    );
    html = html.replace(
      /<meta name="twitter:title" content="[^"]*"\/?>/,
      `<meta name="twitter:title" content="${data.title}" />`,
    );
    html = html.replace(
      /<meta name="twitter:description" content="[^"]*"\/?>/,
      `<meta name="twitter:description" content="${data.excerpt}" />`,
    );
    html = html.replace(
      /<meta name="twitter:image" content="[^"]*"\/?>/,
      `<meta name="twitter:image" content="${imageUrl}" />`,
    );
    html = html.replace(
      /<meta property="og:url" content="[^"]*"\/?>/,
      `<meta property="og:url" content="${origin}/news/${data.id}" />`,
    );

    return new Response(html, {
      status: 200,
      headers: {
        ...corsHeaders,
        "Content-Type": "text/html; charset=utf-8",
      },
    });
  } catch (err) {
    console.error("Error serving news page:", err);
    return new Response("Internal Server Error", { status: 500, headers: corsHeaders });
  }
});