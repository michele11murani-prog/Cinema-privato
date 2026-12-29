
export async function onRequestGet({ request, env }) {
  const key = env.TMDB_API_KEY;

  if (!key) {
    return Response.json(
      { error: "Chiave TMDB non configurata" },
      { status: 500 }
    );
  }

  const params = new URL(request.url).searchParams;
  const query = params.get("query");

  const endpoint = query
    ? "search/multi"
    : "movie/popular";

  const url = new URL(
    `https://api.themoviedb.org/3/${endpoint}`
  );

  url.searchParams.set("api_key", key);
  url.searchParams.set("language", "it-IT");
  url.searchParams.set("page", "1");

  if (query) {
    url.searchParams.set("query", query);
    url.searchParams.set("include_adult", "false");
  }

  const result = await fetch(url);
  const data = await result.json();

  return Response.json(data, {
    headers: {
      "Cache-Control": "public, max-age=300"
    }
  });
}

