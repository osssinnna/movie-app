import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Movie } from "../types/movie";
import type { SavedMovie } from "../types/storage";
import {
  getFavoritesFromStorage,
  saveFavoritesToStorage,
} from "../utils/localStorage";

type FavoritesContextValue = {
  favorites: SavedMovie[];
  addToFavorites: (movie: Movie) => void;
  removeFromFavorites: (movieId: number) => void;
  isFavorite: (movieId: number) => boolean;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

function mapMovieToSavedMovie(movie: Movie): SavedMovie {
  return {
    id: movie.id,
    name: movie.name,
    alternativeName: movie.alternativeName,
    year: movie.year,
    posterUrl: movie.poster?.previewUrl || movie.poster?.url || null,
    rating: movie.rating?.kp ?? null,
    genres: movie.genres.map((genre) => genre.name),
    movieLength: movie.movieLength,
  };
}

type FavoritesProviderProps = {
  children: ReactNode;
};

export function FavoritesProvider({ children }: FavoritesProviderProps) {
  const [favorites, setFavorites] = useState<SavedMovie[]>([]);

  useEffect(() => {
    const storedFavorites = getFavoritesFromStorage();
    setFavorites(storedFavorites);
  }, []);

  useEffect(() => {
    saveFavoritesToStorage(favorites);
  }, [favorites]);

  function addToFavorites(movie: Movie) {
    const savedMovie = mapMovieToSavedMovie(movie);
    const isAlreadyAdded = favorites.some(
      (favorite) => favorite.id === movie.id
    );
    if (isAlreadyAdded) {
      return;
    }

    setFavorites((prevFavorites) => [...prevFavorites, savedMovie]);
  }

  function removeFromFavorites(movieId: number) {
    setFavorites((prevFavorites) =>
      prevFavorites.filter((movie) => movie.id !== movieId)
    );
  }

  function isFavorite(movieId: number) {
    return favorites.some((movie) => movie.id === movieId);
  }

  const value: FavoritesContextValue = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavoritesContext() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error(
      "useFavoritesContext must be used within FavoritesProvider"
    );
  }

  return context;
}
