import { useEffect, useState } from 'react';

const FAVORITES_STORAGE_KEY = 'prayagraj_favorite_businesses';

function readStoredFavorites() {
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Persists favorite business IDs in localStorage until user accounts are wired.
 */
export function useFavorites() {
  const [favorites, setFavorites] = useState(readStoredFavorites);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        FAVORITES_STORAGE_KEY,
        JSON.stringify(favorites)
      );
    } catch {
      // Ignore storage quota or restricted-mode errors
    }
  }, [favorites]);

  const isFavorite = (businessId) => favorites.includes(businessId);

  const toggleFavorite = (businessId) => {
    setFavorites((prev) =>
      prev.includes(businessId)
        ? prev.filter((id) => id !== businessId)
        : [...prev, businessId]
    );
  };

  return { favorites, isFavorite, toggleFavorite };
}
