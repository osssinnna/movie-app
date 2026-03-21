import MovieCard from "../../components/MovieCard";
import { useFavorites } from "../../hooks/useFavorites";
import { mapSavedMovieToMovieCardData } from "../../utils/movieMappers";

function FavoritesPage() {
  const { favorites, removeFromFavorites } = useFavorites();
  console.log(favorites);
  return (
    <div>
      <h1>Избранные фильмы</h1>
      {favorites.length === 0 ? (
        <p>Список избранного пуст</p>
      ) : (
        <ul>
          {favorites.map((movie) => (
            <li key={movie.id}>
              <MovieCard movie={mapSavedMovieToMovieCardData(movie)} />
              <button
                type="button"
                onClick={() => removeFromFavorites(movie.id)}
              >
                Удалить из избранного
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default FavoritesPage;
