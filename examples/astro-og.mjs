// Astro / Node.js 18+ helper to generate 1200x630 OG cards without Chromium or Sharp
import { writeFile } from "node:fs/promises";

const HOST = "dynamic-og-image-social-card-generator-api.p.rapidapi.com";

export async function buildOgCard({ title, subtitle = "", tag = "BLOG", brand = "my-site.dev", template = "editorial-light", accent = "#0F766E", out = "public/og.png" }) {
  const apiKey = process.env.RAPIDAPI_KEY;
  if (!apiKey) throw new Error("Missing RAPIDAPI_KEY environment variable");

  const res = await fetch(`https://${HOST}/v2/og/render-png`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-RapidAPI-Key": apiKey,
      "X-RapidAPI-Host": HOST,
    },
    body: JSON.stringify({ title, subtitle, tag, brand, template, accent_color: accent, output: "base64" }),
  });
  if (!res.ok) throw new Error(`OG render failed: HTTP ${res.status}`);
  const data = await res.json();
  await writeFile(out, Buffer.from(data.image_base64, "base64"));
  return { out, renderMs: data.render_ms, bytes: data.bytes };
}
