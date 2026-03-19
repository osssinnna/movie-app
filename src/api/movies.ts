import type { Movie } from "../types/movie";
import { apiRequest } from "./client";

export type MoviesResponse = {
  docs: Movie[];
  total: number;
  limit: number;
  page: number;
  pages: number;
};

export async function getMovies(page = 1): Promise<MoviesResponse> {
  return apiRequest<MoviesResponse>("/v1.4/movie", {
    method: "GET",
    queryParams: {
      page,
      limits: 50,
    },
  });
}

export async function getMovieById(id: string): Promise<Movie> {
  return apiRequest<Movie>(`/v1.4/movie/${id}`, {
    method: "GET",
  });
}
