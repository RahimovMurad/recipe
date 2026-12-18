
"use client";

import useFavorites from "@/hooks/useFavorites";

interface FavoriteButtonProps {
  recipeId: number;
}

export default function FavoriteButton({
  recipeId,
}: FavoriteButtonProps) {
  const {
    favorites,
    toggleFavorite,
    ready,
  } = useFavorites();

  const active = favorites.includes(recipeId);

  return (
    <button
      type="button"
      disabled={!ready}
      onClick={() => toggleFavorite(recipeId)}
      aria-label={
        active
          ? "Remove from favorites"
          : "Add to favorites"
      }
      className={`rounded-full px-4 py-2 text-sm font-bold transition ${
        active
          ? "bg-rose-100 text-rose-600"
          : "bg-stone-100 text-stone-700 hover:bg-rose-50 dark:bg-stone-700 dark:text-stone-100"
      }`}
    >
      {active ? "❤️ Saved" : "🤍 Save"}
    </button>
  );
}
