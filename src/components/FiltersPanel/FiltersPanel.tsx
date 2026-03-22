import { Button, Checkbox, Input } from "@vkontakte/vkui";
import type { MoviesFilters } from "../../types/filters";
import { GENRES } from "../../constants/genres";
import styles from "./FiltersPanel.module.css";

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
    <div className={styles.panel}>
      <div className={styles.header}>
        <h2 className={styles.title}>Фильтры</h2>
      </div>

      <div className={styles.section}>
        <p className={styles.label}>Жанры</p>

        <div className={styles.genresGrid}>
          {GENRES.map((genre) => {
            const checked = filters.genres.includes(genre);

            return (
              <Checkbox
                key={genre}
                checked={checked}
                onChange={() => {
                  const nextGenres = checked
                    ? filters.genres.filter((item) => item !== genre)
                    : [...filters.genres, genre];

                  onChange({
                    ...filters,
                    genres: nextGenres,
                  });
                }}
              >
                {genre}
              </Checkbox>
            );
          })}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <p className={styles.label}>Рейтинг от</p>
          <Input
            type="number"
            value={filters.ratingFrom}
            onChange={(event) =>
              onChange({
                ...filters,
                ratingFrom: event.target.value,
              })
            }
          />
        </div>

        <div className={styles.field}>
          <p className={styles.label}>Рейтинг до</p>
          <Input
            type="number"
            value={filters.ratingTo}
            onChange={(event) =>
              onChange({
                ...filters,
                ratingTo: event.target.value,
              })
            }
          />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <p className={styles.label}>Год от</p>
          <Input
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
        </div>

        <div className={styles.field}>
          <p className={styles.label}>Год до</p>
          <Input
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
        </div>
      </div>

      <div className={styles.actions}>
        <Button size="m" stretched onClick={onApply}>
          Применить
        </Button>

        <Button size="m" mode="secondary" stretched onClick={onReset}>
          Сбросить
        </Button>
      </div>
    </div>
  );
}

export default FiltersPanel;
