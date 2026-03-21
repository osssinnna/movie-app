import type { SavedMovie } from "../types/storage";

const FAVORITES_STORAGE_KEY = "favorites";

export function getFavoritesFromStorage(): SavedMovie[] {
  const data = localStorage.getItem(FAVORITES_STORAGE_KEY);
  if (!data) {
    return [];
  }

  try {
    return JSON.parse(data) as SavedMovie[];
  } catch (err) {
    console.error("Failed to parse from localStorage", err);
    return [];
  }
}

export function saveFavoritesToStorage(favorites: SavedMovie[]): void {
  localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
}
