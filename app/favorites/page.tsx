
"use client";

import { useEffect, useState } from "react";
import type { Recipe } from "@/app/types/recipe";

import RecipeCard from "@/components/RecipeCard";
import useFavorites from "@/hooks/useFavorites";

export default function FavoritesPage() {
  const { favorites, ready } = useFavorites();

  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const loadRecipes = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/recipes?limit=0`,
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const data = (await response.json()) as {
          recipes: Recipe[];
        };

        setRecipes(data.recipes);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadRecipes();

    return () => {
      controller.abort();
    };
  }, []);

  const favoriteRecipes = recipes.filter((recipe) =>
    favorites.includes(recipe.id)
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-12">
      
      <div>
        <p className="font-bold uppercase tracking-widest text-orange-600">
          Your collection
        </p>

        <h1 className="mt-2 text-4xl font-black">
          Favorite recipes
        </h1>

        <p className="mt-3 text-stone-500 dark:text-stone-400">
          Your saved recipes are stored in this browser.
        </p>
      </div>

      
      {!ready || loading ? (
        <p className="mt-10 text-stone-500">
          Loading favorites..
        </p>
      ) : error ? (
        
        <div className="mt-8 rounded-xl bg-red-50 p-5 text-red-700">
          {error}
        </div>
      ) : favoriteRecipes.length === 0 ? (
        
        <div className="mt-8 rounded-2xl bg-white p-14 text-center dark:bg-stone-900">
          <p className="text-5xl">♡</p>

          <h2 className="mt-4 text-2xl font-black">
            No favorites yet
          </h2>

          <p className="mt-2 text-stone-500">
            Save recipes with the heart button and they will appear here.
          </p>
        </div>
      ) : (
        
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favoriteRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
            />
          ))}
        </div>
      )}
    </div>
  );
}
