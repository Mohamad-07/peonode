// app/api/ai-image-detector/route.js
// Proxies image uploads to the WalterAI image detector so the API key never
// reaches the browser. See docs/ai-image-detector-serp-research.md.
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const WALTER_ENDPOINT =
  "https://developer-portal.walterwrites.ai/api/image-detector/predict/";

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/bmp",
  "image/tiff",
]);

const MAX_BYTES = 10 * 1024 * 1024; // detector hard limit

// ---------------------------------------------------------- per-IP throttle
// Aligned with the Walter trial plan (5 requests / minute) so a burst of
// traffic cannot exhaust the credit balance or trip upstream 429s.
const WINDOW_MS = 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map(); // ip -> [timestamps]

function throttled(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_PER_WINDOW) {
    hits.set(ip, list);
    return true;
  }
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) {
    for (const [key, stamps] of hits) {
      if (!stamps.some((t) => now - t < WINDOW_MS)) hits.delete(key);
    }
  }
  return false;
}

const RATE_MESSAGE =
  "Too many checks in a short time. Wait a moment and try again.";

const FRIENDLY_BY_STATUS = {
  400:
    "That file could not be read as an image. Use a JPEG, PNG, WebP, GIF, BMP, or TIFF under 10 MB.",
  403: "The detector is temporarily unavailable. Please try again in a minute.",
  409: "The detector is busy. Please try again shortly.",
  429: RATE_MESSAGE,
  503: "The detection engine is temporarily unavailable. Please try again later.",
};

export async function POST(req) {
  const apiKey = process.env.WALTER_IMAGE_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "The AI image detector is not configured." },
      { status: 503 }
    );
  }

  const ip =
    (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";
  if (throttled(ip)) {
    return NextResponse.json({ error: RATE_MESSAGE }, { status: 429 });
  }

  let formData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json(
      { error: "Send the image as a file upload." },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  if (!file || typeof file === "string") {
    return NextResponse.json(
      { error: "No image file received." },
      { status: 400 }
    );
  }
  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json(
      { error:
          "Unsupported format. Use JPEG, PNG, WebP, GIF, BMP, or TIFF." },
      { status: 400 }
    );
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "File is too large (max 10 MB)." },
      { status: 400 }
    );
  }

  const outbound = new FormData();
  outbound.append("file", file, file.name || "image");

  let upstream;
  try {
    upstream = await fetch(WALTER_ENDPOINT, {
      method: "POST",
      headers: { "X-API-Key": apiKey },
      body: outbound,
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "Could not reach the detection service. Check your connection and try again.",
      },
      { status: 503 }
    );
  }

  let payload = null;
  try {
    payload = await upstream.json();
  } catch {
    payload = null;
  }

  if (!upstream.ok) {
    const message =
      FRIENDLY_BY_STATUS[upstream.status] ||
      (payload && typeof payload.detail === "string" && payload.detail) ||
      "The detection request failed. Please try again.";
    return NextResponse.json(
      { error: message },
      { status: upstream.status >= 500 ? 503 : upstream.status }
    );
  }

  if (!payload || typeof payload.prediction !== "string") {
    return NextResponse.json(
      { error: "The detection service returned an unexpected response." },
      { status: 502 }
    );
  }

  // Only the fields the UI renders — internal details (credit accounting)
  // stay server-side.
  return NextResponse.json({
    prediction: payload.prediction,
    confidence: payload.confidence,
    probabilities: payload.probabilities || {},
  });
}
