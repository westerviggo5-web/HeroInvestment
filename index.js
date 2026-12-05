export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/status") {
      return Response.json({
        status: "online",
        name: "Heroinvestment API",
        message: "API fungerar!"
      });
    }

if (url.pathname === "/api/ai" && request.method === "POST") {
  return Response.json(
    {
      error: "AI-tjänsten är inte aktiverad ännu."
    },
    { status: 503 }
  );
}

if (url.pathname.startsWith("/api/")) {
  return Response.json(
    { error: "Okänd API-adress." },
    { status: 404 }
  );
}
    return env.ASSETS.fetch(request);
  }
};
