import type { MoviesFilters } from "../types/filters";

export const emptyFilters: MoviesFilters = {
  genres: [],
  ratingFrom: "",
  ratingTo: "",
  yearFrom: "",
  yearTo: "",
};

export function getFiltersFromSearchParams(
  searchParams: URLSearchParams
): MoviesFilters {
  const genresParam = searchParams.get("genres");

  return {
    genres: genresParam ? genresParam.split(",") : [],
    ratingFrom: searchParams.get("ratingFrom") || "",
    ratingTo: searchParams.get("ratingTo") || "",
    yearFrom: searchParams.get("yearFrom") || "",
    yearTo: searchParams.get("yearTo") || "",
  };
}

export function setFiltersToSearchParams(
  filters: MoviesFilters
): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.genres.length > 0) {
    params.set("genres", filters.genres.join(","));
  }

  if (filters.ratingFrom) {
    params.set("ratingFrom", filters.ratingFrom);
  }

  if (filters.ratingTo) {
    params.set("ratingTo", filters.ratingTo);
  }

  if (filters.yearFrom) {
    params.set("yearFrom", filters.yearFrom);
  }

  if (filters.yearTo) {
    params.set("yearTo", filters.yearTo);
  }
  return params;
}
