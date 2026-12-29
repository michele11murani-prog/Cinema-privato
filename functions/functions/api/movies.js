
export async function onRequestGet({ env }) {
  const key = env.TMDB_API_KEY;

  if (!key) {
    return Response.json(
      { error: "Chiave TMDB non configurata" },
      { status: 500 }
    );
  }

  const url = new URL(
    "https://api.themoviedb.org/3/movie/popular"
  );

  url.searchParams.set("api_key", key);
  url.searchParams.set("language", "it-IT");
  url.searchParams.set("page", "1");

  const result = await fetch(url);
  const data = await result.json();

  return Response.json(data, {
    headers: {
      "Cache-Control": "public, max-age=300"
    }
  });
}
