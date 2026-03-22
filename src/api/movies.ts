import type { MoviesFilters } from "../types/filters";
import type { Movie } from "../types/movie";
import { apiRequest } from "./client";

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
  const queryParams: Record<string, string | number | boolean | undefined> = {
    page,
    limit: 50,
  };
  if (filters?.genres.length) {
    queryParams["genres.name"] = filters.genres.join(",");
  }

  if (filters?.ratingFrom || filters?.ratingTo) {
    const from = filters.ratingFrom || "0";
    const to = filters.ratingTo || "10";
    queryParams["rating.kp"] = `${from}-${to}`;
  }

  if (filters?.yearFrom || filters?.yearTo) {
    const from = filters.yearFrom || "1990";
    const to = filters.yearTo || new Date().getFullYear().toString();
    queryParams.year = `${from}-${to}`;
  }

  console.log("movies query params", queryParams);

  return apiRequest<MoviesResponse>("/v1.4/movie", {
    method: "GET",
    queryParams,
  });
}

export async function getMovieById(id: string): Promise<Movie> {
  return apiRequest<Movie>(`/v1.4/movie/${id}`, {
    method: "GET",
  });
}
