import type { MoviesFilters } from "../types/filters";

type FiltersPanelProps = {
  filters: MoviesFilters;
  onChange: (filters: MoviesFilters) => void;
  onApply: () => void;
  onReset: () => void;
};

function FiltersPanel({
  filters,
  onChange,
  onApply,
  onReset,
}: FiltersPanelProps) {
  return (
    <div>
      <h2>Фильтры</h2>

      <div>
        <label>
          Жанры (через запятую)
          <input
            type="text"
            value={filters.genres.join(",")}
            onChange={(event) =>
              onChange({
                ...filters,
                genres: event.target.value
                  .split(",")
                  .map((genre) => genre.trim())
                  .filter(Boolean),
              })
            }
          />
        </label>
      </div>

      <div>
        <label>
          Рейтинг от
          <input
            type="number"
            value={filters.ratingFrom}
            onChange={(event) =>
              onChange({
                ...filters,
                ratingFrom: event.target.value,
              })
            }
          />
        </label>
      </div>

      <div>
        <label>
          Рейтинг до
          <input
            type="number"
            value={filters.ratingTo}
            onChange={(event) =>
              onChange({
                ...filters,
                ratingTo: event.target.value,
              })
            }
          />
        </label>
      </div>

      <div>
        <label>
          Год от
          <input
            type="number"
            min="1990"
            value={filters.yearFrom}
            onChange={(event) =>
              onChange({
                ...filters,
                yearFrom: event.target.value,
              })
            }
          />
        </label>
      </div>

      <div>
        <label>
          Год до
          <input
            type="number"
            min="1990"
            value={filters.yearTo}
            onChange={(event) =>
              onChange({
                ...filters,
                yearTo: event.target.value,
              })
            }
          />
        </label>
      </div>

      <button type="button" onClick={onApply}>
        Применить фильтры
      </button>
      <button type="button" onClick={onReset}>
        Сбросить фильтры
      </button>
    </div>
  );
}

export default FiltersPanel;
