// Vercel Serverless Function: /api/news-image/[id]
// Menyajikan gambar berita dari Supabase (data URI atau URL).
// Diperlukan oleh social media crawlers (WhatsApp, Facebook) yang tidak bisa
// menggunakan data: URIs sebagai og:image.

import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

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
  const id = pathParts[pathParts.indexOf("news-image") + 1];

  if (!id) {
    return new Response("Not Found", { status: 404, headers: corsHeaders });
  }

  try {
    const { data, error } = await supabase
      .from("news")
      .select("image_url")
      .eq("id", id)
      .single();

    if (error || !data || !data.image_url) {
      return new Response("Image not found", { status: 404, headers: corsHeaders });
    }

    const image = data.image_url as string;

    // Jika gambar berupa URL (http/https), redirect ke URL tersebut
    if (image.startsWith("http://") || image.startsWith("https://")) {
      return new Response(null, {
        status: 302,
        headers: {
          ...corsHeaders,
          Location: image,
        },
      });
    }

    // Jika gambar berupa data URI, decode dan kirim sebagai binary
    if (image.startsWith("data:")) {
      const commaIndex = image.indexOf(",");
      if (commaIndex === -1) {
        return new Response("Invalid image format", { status: 400, headers: corsHeaders });
      }

      const header = image.slice(0, commaIndex);
      const dataPart = image.slice(commaIndex + 1);
      const contentType = header.split(":")[1]?.split(";")[0] || "image/jpeg";
      const isBase64 = /;base64/i.test(header);

      let buffer: Uint8Array;
      if (isBase64) {
        buffer = new Uint8Array(Buffer.from(dataPart, "base64"));
      } else {
        buffer = new Uint8Array(Buffer.from(decodeURIComponent(dataPart), "utf-8"));
      }

      return new Response(buffer, {
        status: 200,
        headers: {
          ...corsHeaders,
          "Content-Type": contentType,
          "Content-Length": String(buffer.length),
          "Cache-Control": "public, max-age=3600",
        },
      });
    }

    return new Response("Invalid image format", { status: 400, headers: corsHeaders });
  } catch (err) {
    console.error("Error serving news image:", err);
    return new Response("Internal Server Error", { status: 500, headers: corsHeaders });
  }
});