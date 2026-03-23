import type { Movie } from "../types/movie";
import type { MoviesFilters } from "../types/filters";

export type MoviesResponse = {
  docs: Movie[];
  total: number;
  limit: number;
  page: number;
  pages: number;
};

export async function getMovies(
  page = 1,
  filters?: MoviesFilters
): Promise<MoviesResponse> {
  const queryParams = new URLSearchParams();

  queryParams.set("page", String(page));
  queryParams.set("limit", "50");

  if (filters?.genres.length) {
    queryParams.set("genres.name", filters.genres.join(","));
  }

  if (filters?.ratingFrom || filters?.ratingTo) {
    const from = filters.ratingFrom || "0";
    const to = filters.ratingTo || "10";
    queryParams.set("rating.kp", `${from}-${to}`);
  }

  if (filters?.yearFrom || filters?.yearTo) {
    const from = filters.yearFrom || "1990";
    const to = filters.yearTo || new Date().getFullYear().toString();
    queryParams.set("year", `${from}-${to}`);
  }

  const response = await fetch(`/api/movies?${queryParams.toString()}`);

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  return response.json();
}

export async function getMovieById(id: string): Promise<Movie> {
  const response = await fetch(`/api/movie?id=${id}`);

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  return response.json();
}
