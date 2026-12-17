export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Authorization"
        }
      });
    }

    if (request.headers.get("Authorization") !== `Bearer ${env.PROXY_TOKEN}`) {
      return new Response("Unauthorized", { status: 401 });
    }

    if (!url.pathname.startsWith("/v1beta/")) {
      return new Response("Not Found", { status: 404 });
    }

    const target = "https://generativelanguage.googleapis.com" + url.pathname + url.search;

    const headers = new Headers(request.headers);
    headers.delete("Authorization");
    headers.delete("Host");
    headers.set("x-goog-api-key", env.GEMINI_API_KEY);

    try {
      const response = await fetch(target, {
        method: request.method,
        headers,
        body: ["GET", "HEAD"].includes(request.method)
          ? undefined
          : await request.arrayBuffer()
      });

      const out = new Headers(response.headers);
      out.delete("Content-Length");
      out.set("Access-Control-Allow-Origin", "*");

      return new Response(response.body, {
        status: response.status,
        headers: out
      });
    } catch {
      return new Response("Upstream connection failed", { status: 502 });
    }
  }
};
