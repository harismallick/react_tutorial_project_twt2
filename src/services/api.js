const APIKEY = import.meta.env.VITE_API_KEY
const BASEURL = import.meta.env.VITE_BASE_URL

export const getPopularMovies = async () => {
  const response = await fetch(`${BASEURL}/movie/popular?api_key=${APIKEY}`);
  const data = await response.json();
  return data.results;
}

export const searchMovies = async (query) => {
  const response = await fetch(`${BASEURL}/search/movie?api_key=${APIKEY}&query=${encodeURIComponent(query)}`);
  const data = await response.json();
  return data.results;
}