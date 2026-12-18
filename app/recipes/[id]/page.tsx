
import Link from "next/link";
import { notFound } from "next/navigation";

import { getRecipeById } from "@/lib/api/recipes";
import FavoriteButton from "@/components/FavoriteButton";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function RecipeDetailPage({
  params,
}: Props) {
  const { id } = await params;

  const recipe = await getRecipeById(id);

  if (!recipe) {
    notFound();
  }

  const recipeInfo = [
    ["Prep", `${recipe.prepTimeMinutes} min`],
    ["Cook", `${recipe.cookTimeMinutes} min`],
    ["Servings", String(recipe.servings)],
    ["Calories", `${recipe.caloriesPerServing} kcal`],
  ];

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">

      
      <Link
        href="/recipes"
        className="font-semibold text-orange-600 hover:underline"
      >
        Back to recipes
      </Link>

      <div className="mt-7 grid gap-10 lg:grid-cols-2">

        
        <div>
          
          <img
            src={recipe.image}
            alt={recipe.name}
            className="w-full rounded-[2rem] object-cover shadow-lg"
          />

          <div className="mt-5 flex flex-wrap gap-3">
            {recipe.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700 dark:bg-stone-800 dark:text-orange-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        
        <div>
          <p className="font-bold uppercase tracking-widest text-orange-600">
            {recipe.cuisine} · {recipe.difficulty}
          </p>

          <h1 className="mt-3 text-4xl font-black leading-tight">
            {recipe.name}
          </h1>

          
          <p className="mt-4 text-lg text-amber-500">
            ★ {recipe.rating.toFixed(1)}

            <span className="text-sm text-stone-500">
              {" "}({recipe.reviewCount} reviews)
            </span>
          </p>

          
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {recipeInfo.map(([label, value]) => (
              <div
                key={label}
                className="rounded-2xl bg-white p-4 dark:bg-stone-900"
              >
                <p className="text-xs text-stone-500">
                  {label}
                </p>

                <p className="mt-1 font-extrabold">
                  {value}
                </p>
              </div>
            ))}
          </div>

          
          <div className="mt-7">
            <FavoriteButton recipeId={recipe.id} />
          </div>

          
          <section className="mt-9">
            <h2 className="text-2xl font-black">
              Ingredients
            </h2>

            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {recipe.ingredients.map((ingredient) => (
                <li
                  key={ingredient}
                  className="flex gap-3 rounded-xl bg-white p-3 dark:bg-stone-900"
                >
                  <span className="text-orange-600">
                    
                  </span>

                  {ingredient}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-9">
            <h2 className="text-2xl font-black">
              Cooking instructions
            </h2>

            <ol className="mt-4 space-y-3">
              {recipe.instructions.map((instruction, index) => (
                <li
                  key={`${index}-${instruction}`}
                  className="flex gap-4 rounded-xl bg-white p-4 dark:bg-stone-900"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-600 font-bold text-white">
                    {index + 1}
                  </span>

                  <span className="pt-1 leading-7">
                    {instruction}
                  </span>
                </li>
              ))}
            </ol>
          </section>

        </div>
      </div>
    </div>
  );
}
