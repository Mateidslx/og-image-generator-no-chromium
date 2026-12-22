// Next.js App Router: app/api/og/route.ts (zero Puppeteer / Chromium cold starts)
import { NextRequest } from "next/server";

const HOST = "dynamic-og-image-social-card-generator-api.p.rapidapi.com";
const ALLOWED_TEMPLATES = new Set(["editorial-light", "obsidian-dev", "saas-clean", "changelog", "quote"]);

export async function GET(req: NextRequest) {
  const apiKey = process.env.RAPIDAPI_KEY?.trim();
  if (!apiKey) {
    return new Response("Server misconfigured: RAPIDAPI_KEY is missing", { status: 500 });
  }

  const rawTitle = req.nextUrl.searchParams.get("title") ?? "Deterministic Open Graph Cards";
  const title = rawTitle.trim().slice(0, 140) || "Deterministic Open Graph Cards";
  const rawTemplate = req.nextUrl.searchParams.get("template") ?? "saas-clean";
  const template = ALLOWED_TEMPLATES.has(rawTemplate) ? rawTemplate : "saas-clean";

  try {
    const upstream = await fetch(`https://${HOST}/v2/og/render-png`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-RapidAPI-Key": apiKey,
        "X-RapidAPI-Host": HOST,
      },
      body: JSON.stringify({ title, template, output: "raw" }),
      signal: AbortSignal.timeout(15_000),
    });

    if (!upstream.ok) {
      return new Response("Failed to generate OG image", { status: 502 });
    }
    return new Response(upstream.body, {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=86400, s-maxage=86400",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("OG image upstream timeout or network error", { status: 504 });
  }
}
