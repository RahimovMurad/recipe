
import Link from "next/link";

import type { Recipe } from "@/app/types/recipe";
import FavoriteButton from "@/components/FavoriteButton";

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({
  recipe,
}: RecipeCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-stone-800 dark:bg-stone-900">

     
      <Link
        href={`/recipes/${recipe.id}`}
        className="relative block overflow-hidden"
      >
        
        <img
          src={recipe.image}
          alt={recipe.name}
          loading="lazy"
          className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-orange-700">
          {recipe.cuisine}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">

        
        <div className="flex items-center justify-between gap-3 text-xs text-stone-500 dark:text-stone-400">
          <span>
            {recipe.difficulty}
          </span>

          <span>
            {recipe.rating.toFixed(1)} · {recipe.reviewCount} reviews
          </span>
        </div>

        
        <h2 className="mt-3 text-xl font-extrabold text-stone-900 dark:text-white">
          {recipe.name}
        </h2>

        
        <div className="mt-3 flex flex-wrap gap-3 text-sm text-stone-500 dark:text-stone-400">
          <span>
            {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min
          </span>

          <span>
            {recipe.caloriesPerServing} kcal
          </span>

          <span>
            {recipe.servings} servings
          </span>
        </div>

        
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <Link
            href={`/recipes/${recipe.id}`}
            className="rounded-full bg-orange-600 px-4 py-2 text-sm font-bold text-white hover:bg-orange-700"
          >
            View Details
          </Link>

          <FavoriteButton recipeId={recipe.id} />
        </div>

      </div>
    </article>
  );
}
