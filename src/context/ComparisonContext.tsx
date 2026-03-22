import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { MovieCardData } from "../types/movieCard";
import type { ComparisonMovie } from "../types/comparison";

type ComparisonContextValue = {
  comparedMovies: ComparisonMovie[];
  toggleComparison: (movie: MovieCardData) => void;
  isInComparison: (movieId: number) => boolean;
  clearComparison: () => void;
};

const ComparisonContext = createContext<ComparisonContextValue | null>(null);

function mapMovieCardDataToComparisonMovie(
  movie: MovieCardData
): ComparisonMovie {
  return {
    id: movie.id,
    title: movie.title,
    year: movie.year,
    rating: movie.rating,
    genres: movie.genres,
    movieLength: movie.movieLength,
  };
}

type ComparisonProviderProps = {
  children: ReactNode;
};

export function ComparisonProvider({ children }: ComparisonProviderProps) {
  const [comparedMovies, setComparedMovies] = useState<ComparisonMovie[]>([]);

  function toggleComparison(movie: MovieCardData) {
    const preparedMovie = mapMovieCardDataToComparisonMovie(movie);

    setComparedMovies((prevMovies) => {
      const isAlreadyAdded = prevMovies.some(
        (comparedMovie) => comparedMovie.id === movie.id
      );

      if (isAlreadyAdded) {
        return prevMovies.filter(
          (comparedMovie) => comparedMovie.id !== movie.id
        );
      }

      if (prevMovies.length < 2) {
        return [...prevMovies, preparedMovie];
      }

      return [prevMovies[1], preparedMovie];
    });
  }

  function isInComparison(movieId: number) {
    return comparedMovies.some((movie) => movie.id === movieId);
  }

  function clearComparison() {
    setComparedMovies([]);
  }

  const value: ComparisonContextValue = {
    comparedMovies,
    toggleComparison,
    isInComparison,
    clearComparison,
  };

  return (
    <ComparisonContext.Provider value={value}>
      {children}
    </ComparisonContext.Provider>
  );
}

export function useComparisonContext() {
  const context = useContext(ComparisonContext);

  if (!context) {
    throw new Error(
      "useComparisonContext must be used within ComparisonProvider"
    );
  }

  return context;
}
