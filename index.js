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

    if (url.pathname.startsWith("/api/")) {
      return Response.json(
        { error: "API-funktionen är inte färdig ännu." },
        { status: 501 }
      );
    }

    return env.ASSETS.fetch(request);
  }
};
