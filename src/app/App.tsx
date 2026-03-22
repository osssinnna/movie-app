import { RouterProvider } from "react-router-dom";
import { AdaptivityProvider, AppRoot, ConfigProvider } from "@vkontakte/vkui";
import { router } from "./router";
import { FavoritesProvider } from "../context/FavoritesContext";
import { ComparisonProvider } from "../context/ComparisonContext";

function App() {
  return (
    <ConfigProvider>
      <AdaptivityProvider>
        <AppRoot>
          <FavoritesProvider>
            <ComparisonProvider>
              <RouterProvider router={router} />
            </ComparisonProvider>
          </FavoritesProvider>
        </AppRoot>
      </AdaptivityProvider>
    </ConfigProvider>
  );
}

export default App;
