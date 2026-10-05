// Vercel Serverless Function: /api/news/[id]
// Menyajikan halaman berita dengan meta tag OG yang spesifik untuk setiap berita.
// Diperlukan agar social media preview (WhatsApp, Facebook, dll) menampilkan
// gambar berita yang benar bukan logo default.

import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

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

const DEFAULT_IMAGE = "https://cvmodernjayabaru.co.id/logo-cv-modern-jaya-baru.png";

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
    const { data, error } = await supabase
      .from("news")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) {
      return new Response("News not found", { status: 404, headers: corsHeaders });
    }

    const news = data as {
      id: string;
      title: string;
      excerpt: string;
      date: string;
      category: string;
      image_url?: string | null;
    };

    let html = HTML_TEMPLATE;

    // Determine image URL
    let imageUrl = DEFAULT_IMAGE;
    if (news.image_url) {
      if (news.image_url.startsWith("http://") || news.image_url.startsWith("https://")) {
        imageUrl = news.image_url;
      } else {
        imageUrl = `${req.headers.get("origin")}/news-image/${news.id}`;
      }
    }

    // Replace OG tags with news-specific data
    html = html.replace(
      /<meta property="og:image" content="[^"]*"\/?>/,
      `<meta property="og:image" content="${imageUrl}" />`,
    );

    html = html.replace(
      /<meta property="og:title" content="[^"]*"\/?>/,
      `<meta property="og:title" content="${news.title}" />`,
    );

    html = html.replace(
      /<meta name="description" content="[^"]*"\/?>/,
      `<meta name="description" content="${news.excerpt}" />`,
    );

    html = html.replace(
      /<meta property="og:description" content="[^"]*"\/?>/,
      `<meta property="og:description" content="${news.excerpt}" />`,
    );

    html = html.replace(
      /<meta name="twitter:title" content="[^"]*"\/?>/,
      `<meta name="twitter:title" content="${news.title}" />`,
    );

    html = html.replace(
      /<meta name="twitter:description" content="[^"]*"\/?>/,
      `<meta name="twitter:description" content="${news.excerpt}" />`,
    );

    html = html.replace(
      /<meta name="twitter:image" content="[^"]*"\/?>/,
      `<meta name="twitter:image" content="${imageUrl}" />`,
    );

    html = html.replace(
      /<meta property="og:url" content="[^"]*"\/?>/,
      `<meta property="og:url" content="${req.headers.get("origin")}/news/${news.id}" />`,
    );

    // Update page title
    html = html.replace(
      /<title>[^<]*<\/title>/,
      `<title>${news.title} | CV Modern Jaya Baru</title>`,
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