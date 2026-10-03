const SUPABASE_URL = "https://jwjzgxrinndfhtvkaeev.supabase.co";
const SUPABASE_KEY = "sb_publishable_3kIv0AJy5CepVJJ9MrjYtQ__mf6V5UX";

// Serves the project's image for social link previews. If the image is stored
// as a data URI (base64), it is decoded and returned as the appropriate image
// type. If it is a URL, the request is redirected to that URL. This allows
// social crawlers (WhatsApp, Facebook, etc.) to fetch the project image even
// when it is stored as a data URI in the database.
export default async function handler(
  req: Request,
  context: { params: { id: string } }
) {
  const { id } = context.params;

  let image: string | null = null;
  try {
    const url = `${SUPABASE_URL}/rest/v1/projects?id=eq.${encodeURIComponent(
      id
    )}&select=image`;
    const res = await fetch(url, {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
      },
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        image = data[0].image;
      }
    }
  } catch (err) {
    console.error("[project-image] Failed to fetch project image:", err);
  }

  if (!image) {
    return new Response("Not Found", { status: 404 });
  }

  // If the image is a data URI, decode it and return the image bytes.
  if (image.startsWith("data:")) {
    const commaIndex = image.indexOf(",");
    if (commaIndex === -1) {
      return new Response("Invalid image format", { status: 400 });
    }
    const header = image.slice(0, commaIndex);
    const data = image.slice(commaIndex + 1);
    // Extract the media type (e.g., "image/jpeg") from the header.
    const contentType = header.split(":")[1]?.split(";")[0] || "image/jpeg";
    const isBase64 = /;base64/i.test(header);
    let buffer: Buffer;
    if (isBase64) {
      buffer = Buffer.from(data, "base64");
    } else {
      // URL-encoded data (rare).
      buffer = Buffer.from(decodeURIComponent(data), "utf-8");
    }
    return new Response(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Length": String(buffer.length),
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  // If the image is a URL, redirect to it.
  if (image.startsWith("http://") || image.startsWith("https://")) {
    return new Response(null, {
      status: 302,
      headers: {
        Location: image,
      },
    });
  }

  return new Response("Invalid image format", { status: 400 });
}
