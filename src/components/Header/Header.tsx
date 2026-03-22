import { Link, useLocation } from "react-router-dom";
import { Button } from "@vkontakte/vkui";
import styles from "./Header.module.css";

function Header() {
  const location = useLocation();

  const isHome = location.pathname === "/";
  const isFavorites = location.pathname === "/favorites";
  const savedMoviesSearch = sessionStorage.getItem("moviesPageSearch");
  const homeLink = savedMoviesSearch ? `/?${savedMoviesSearch}` : "/";

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div>
          <h1 className={styles.logo}>Movie App</h1>
          <p className={styles.subtitle}>
            Поиск, избранное и сравнение фильмов
          </p>
        </div>

        <nav className={styles.nav}>
          <Link to={homeLink}>
            <Button size="m" mode={isHome ? "primary" : "secondary"}>
              Главная
            </Button>
          </Link>

          <Link to="/favorites">
            <Button size="m" mode={isFavorites ? "primary" : "secondary"}>
              Избранное
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
