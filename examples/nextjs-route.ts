// Next.js App Router: app/api/og/route.ts (zero Puppeteer / Chromium cold starts)
import { NextRequest } from "next/server";

const HOST = "dynamic-og-image-social-card-generator-api.p.rapidapi.com";

export async function GET(req: NextRequest) {
  const title = req.nextUrl.searchParams.get("title") ?? "Deterministic Open Graph Cards";
  const template = req.nextUrl.searchParams.get("template") ?? "saas-clean";

  const upstream = await fetch(`https://${HOST}/v2/og/render-png`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-RapidAPI-Key": process.env.RAPIDAPI_KEY ?? "",
      "X-RapidAPI-Host": HOST,
    },
    body: JSON.stringify({ title, template, output: "raw" }),
  });

  if (!upstream.ok) {
    return new Response("Failed to generate OG image", { status: 502 });
  }
  return new Response(upstream.body, {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
