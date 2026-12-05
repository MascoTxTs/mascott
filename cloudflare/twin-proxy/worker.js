const DEFAULT_UPSTREAM_URL =
  "https://tgyjdfssmpyopqlgnmky.supabase.co/functions/v1/twin";
const DEFAULT_UPSTREAM_ORIGIN = "https://mascotxts.github.io";
const ALLOWED_PATHS = new Set(["/", "/twin", "/functions/v1/twin"]);

function isAllowedOrigin(origin) {
  if (!origin) return false;
  if (origin === "https://mascotxts.github.io") return true;
  return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
}

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers":
      "content-type, apikey, authorization, x-client-info",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
    "Cache-Control": "no-store",
  };
}

function jsonResponse(data, status, origin) {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    ...(origin ? corsHeaders(origin) : { "Cache-Control": "no-store" }),
  };
  return new Response(JSON.stringify(data), { status, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || "";
    const allowedOrigin = isAllowedOrigin(origin) ? origin : "";

    if (!ALLOWED_PATHS.has(url.pathname)) {
      return jsonResponse({ code: "not_found" }, 404, allowedOrigin);
    }

    if (!allowedOrigin) {
      return jsonResponse({ code: "origin" }, 403, "");
    }

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders(allowedOrigin),
      });
    }

    if (request.method !== "POST") {
      return jsonResponse({ code: "method" }, 405, allowedOrigin);
    }

    const upstreamUrl = env?.UPSTREAM_URL || DEFAULT_UPSTREAM_URL;
    const upstreamOrigin = env?.UPSTREAM_ORIGIN || DEFAULT_UPSTREAM_ORIGIN;

    const forwardHeaders = new Headers();
    forwardHeaders.set(
      "Content-Type",
      request.headers.get("Content-Type") || "application/json"
    );
    forwardHeaders.set("Origin", upstreamOrigin);

    const apiKey =
      request.headers.get("apikey") || env?.SUPABASE_PUBLISHABLE_KEY || "";
    if (apiKey) {
      forwardHeaders.set("apikey", apiKey);
    }

    const clientIp = request.headers.get("CF-Connecting-IP");
    if (clientIp) {
      forwardHeaders.set("CF-Connecting-IP", clientIp);
      forwardHeaders.set("X-Real-IP", clientIp);
      const existingXff = request.headers.get("X-Forwarded-For");
      forwardHeaders.set(
        "X-Forwarded-For",
        existingXff ? `${existingXff}, ${clientIp}` : clientIp
      );
    }

    try {
      const upstreamResponse = await fetch(upstreamUrl, {
        method: "POST",
        headers: forwardHeaders,
        body: request.body,
      });

      const responseHeaders = new Headers(corsHeaders(allowedOrigin));
      const contentType = upstreamResponse.headers.get("Content-Type");
      if (contentType) {
        responseHeaders.set("Content-Type", contentType);
      }

      return new Response(upstreamResponse.body, {
        status: upstreamResponse.status,
        headers: responseHeaders,
      });
    } catch {
      return jsonResponse({ code: "upstream" }, 502, allowedOrigin);
    }
  },
};
