
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // API:ets testadress
    if (url.pathname === "/api/status") {
      return Response.json({
        status: "online",
        name: "Heroinvestment API",
        message: "API fungerar!"
      });
    }

    // Aktieskannern är ännu inte ansluten
    if (url.pathname.startsWith("/api/")) {
      return Response.json(
        { error: "API-funktionen är inte färdig ännu." },
        { status: 501 }
      );
    }

    // Visa hemsidans vanliga filer
    return env.ASSETS.fetch(request);
  }
};
