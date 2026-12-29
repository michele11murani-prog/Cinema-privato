
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/movies") {
      const query = url.searchParams.get("query");

      if (!env.TMDB_API_KEY) {
        return Response.json(
          { error: "Chiave TMDB mancante" },
          { status: 500 }
        );
      }

      const endpoint = query
        ? "search/multi"
        : "movie/popular";

      const api = new URL(
        `https://api.themoviedb.org/3/${endpoint}`
      );

      api.searchParams.set("api_key", env.TMDB_API_KEY);
      api.searchParams.set("language", "it-IT");

      if (query) {
        api.searchParams.set("query", query);
      }

      const response = await fetch(api);
      const data = await response.json();

      return Response.json(data);
    }

    return new Response("Cinema Privato API attiva");
  }
};
