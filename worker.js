
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization"
};

function reply(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...cors }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }

    if (url.pathname === "/api/health") {
      return reply({
        app: "Ivan Forex AI",
        status: "online",
        mt5: "not connected",
        mode: "demo setup"
      });
    }

    if (url.pathname === "/api/signal" && request.method === "POST") {
      if (!env.API_SECRET) {
        return reply({ error: "API secret not configured" }, 503);
      }

      if (request.headers.get("Authorization") !== `Bearer ${env.API_SECRET}`) {
        return reply({ error: "Unauthorized" }, 401);
      }

      let data;
      try {
        data = await request.json();
      } catch {
        return reply({ error: "Invalid JSON" }, 400);
      }

      if (
        typeof data.symbol !== "string" ||
        !/^[A-Z0-9._-]{3,20}$/.test(data.symbol) ||
        !["BUY", "SELL", "WAIT"].includes(data.action)
      ) {
        return reply({ error: "Invalid signal" }, 400);
      }

      return reply({
        received: true,
        symbol: data.symbol,
        action: data.action,
        execution: "not connected to MT5"
      });
    }

    return env.ASSETS.fetch(request);
  }
};
