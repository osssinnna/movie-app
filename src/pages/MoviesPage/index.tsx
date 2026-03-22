import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@vkontakte/vkui";
import type { Movie } from "../../types/movie";
import { getMovies } from "../../api/movies";
import MovieCard from "../../components/MovieCard/MovieCard";
import { useSearchParams } from "react-router-dom";
import { mapMovieToMovieCardData } from "../../utils/movieMappers";
import type { MoviesFilters } from "../../types/filters";
import {
  emptyFilters,
  getFiltersFromSearchParams,
  setFiltersToSearchParams,
} from "../../utils/queryParams";
import FiltersPanel from "../../components/FiltersPanel/FiltersPanel";
import ComparisonPanel from "../../components/ComparisonPanel/ComparisonPanel";
import { useComparison } from "../../hooks/useComparison";
import styles from "./MoviesPage.module.css";

function MoviesPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const appliedFilters = getFiltersFromSearchParams(searchParams);
  const [filters, setFilters] = useState<MoviesFilters>(appliedFilters);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);

  const isFetchingNextPageRef = useRef(false);
  const observerRef = useRef<HTMLDivElement | null>(null);
  const requestedPagesRef = useRef<Set<string>>(new Set());

  const filtersKey = useMemo(() => searchParams.toString(), [searchParams]);

  const { toggleComparison, isInComparison, comparedMovies } = useComparison();

  useEffect(() => {
    setFilters(appliedFilters);
  }, [searchParams]);

  useEffect(() => {
    setMovies([]);
    setPage(1);
    setHasMore(true);
    isFetchingNextPageRef.current = false;
    requestedPagesRef.current.clear();
  }, [filtersKey]);
  useEffect(() => {
    const requestKey = `${filtersKey}::${page}`;

    if (requestedPagesRef.current.has(requestKey)) {
      return;
    }

    requestedPagesRef.current.add(requestKey);

    async function loadMovies() {
      try {
        setIsLoading(true);
        setError(null);

        const response = await getMovies(page, appliedFilters);

        setMovies((prevMovies) => {
          const nextMovies =
            page === 1 ? response.docs : [...prevMovies, ...response.docs];

          const uniqueMovies = nextMovies.filter(
            (movie, index, array) =>
              array.findIndex((item) => item.id === movie.id) === index
          );

          return uniqueMovies;
        });

        setHasMore(page < response.pages);
      } catch (err) {
        setError("Не удалось загрузить фильмы");
        console.error(err);
      } finally {
        setIsLoading(false);
        isFetchingNextPageRef.current = false;
      }
    }

    loadMovies();
  }, [page, filtersKey]);

  useEffect(() => {
    const node = observerRef.current;

    if (!node || isLoading || !hasMore) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const firstEntry = entries[0];

        if (
          firstEntry.isIntersecting &&
          !isLoading &&
          hasMore &&
          !isFetchingNextPageRef.current
        ) {
          isFetchingNextPageRef.current = true;
          setPage((prevPage) => prevPage + 1);
        }
      },
      {
        root: null,
        rootMargin: "300px",
        threshold: 0,
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [isLoading, hasMore, movies.length, filtersKey]);

  useEffect(() => {
    sessionStorage.setItem("moviesPageSearch", searchParams.toString());
  }, [searchParams]);

  return (
    <div className={styles.page}>
      <aside className={styles.sidebar}>
        <FiltersPanel
          filters={filters}
          onChange={setFilters}
          onApply={() => {
            setSearchParams(setFiltersToSearchParams(filters));
          }}
          onReset={() => {
            setFilters(emptyFilters);
            setSearchParams(new URLSearchParams());
          }}
        />
      </aside>

      <section className={styles.content}>
        <div className={styles.topBar}>
          <div>
            <h1 className={styles.title}>Список фильмов</h1>
            <p className={styles.subtitle}>Найдено: {movies.length}</p>
          </div>

          <Button
            size="m"
            mode="secondary"
            onClick={() => setIsComparisonOpen((prev) => !prev)}
          >
            Сравнение ({comparedMovies.length})
          </Button>
        </div>

        {isComparisonOpen && (
          <div className={styles.comparisonWrapper}>
            <ComparisonPanel />
          </div>
        )}

        {error && <div className={styles.message}>{error}</div>}

        {!error && movies.length === 0 && !isLoading && (
          <div className={styles.message}>Фильмы не найдены</div>
        )}

        {!error && movies.length > 0 && (
          <ul className={styles.grid}>
            {movies.map((movie) => {
              const movieCardData = mapMovieToMovieCardData(movie);
              const isCompared = isInComparison(movie.id);

              return (
                <li key={movie.id} className={styles.gridItem}>
                  <MovieCard
                    movie={movieCardData}
                    isCompared={isCompared}
                    onCompare={() => toggleComparison(movieCardData)}
                    to={`/movie/${movie.id}`}
                  />
                </li>
              );
            })}
          </ul>
        )}

        {!error && hasMore && <div ref={observerRef} style={{ height: 1 }} />}

        {isLoading && movies.length === 0 && (
          <div className={styles.message}>Загрузка фильмов...</div>
        )}

        {isLoading && movies.length > 0 && (
          <div className={styles.message}>Загружаем ещё фильмы...</div>
        )}
      </section>
    </div>
  );
}

export default MoviesPage;
