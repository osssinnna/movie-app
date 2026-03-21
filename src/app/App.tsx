import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { FavoritesProvider } from "../context/FavoritesContext";

function App() {
  return (
    <FavoritesProvider>
      <RouterProvider router={router} />;
    </FavoritesProvider>
  );
}

export default App;
