import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import MoviesPage from "../pages/MoviesPage";
import MovieDetailsPage from "../pages/MoviesDetailsPage";
import FavoritesPage from "../pages/FavoritesPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <MoviesPage />,
      },
      {
        path: "movie/:id",
        element: <MovieDetailsPage />,
      },
      {
        path: "favorites",
        element: <FavoritesPage />,
      },
    ],
  },
]);
