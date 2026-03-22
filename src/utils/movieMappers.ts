import type { Movie } from "../types/movie";
import type { MovieCardData } from "../types/movieCard";
import type { SavedMovie } from "../types/storage";

export function mapMovieToMovieCardData(movie: Movie): MovieCardData {
  return {
    id: movie.id,
    title: movie.name || movie.alternativeName || "Без названия",
    year: movie.year ?? null,
    rating: movie.rating?.kp ?? null,
    posterUrl: movie.poster?.previewUrl || movie.poster?.url || null,
    genres: Array.isArray(movie.genres)
      ? movie.genres.map((genre) => genre.name)
      : [],
    movieLength: movie.movieLength ?? null,
  };
}

export function mapSavedMovieToMovieCardData(movie: SavedMovie): MovieCardData {
  return {
    id: movie.id,
    title: movie.name || movie.alternativeName || "Без названия",
    year: movie.year ?? null,
    rating: movie.rating ?? null,
    posterUrl: movie.posterUrl ?? null,
    genres: Array.isArray(movie.genres) ? movie.genres : [],
    movieLength: movie.movieLength ?? null,
  };
}
