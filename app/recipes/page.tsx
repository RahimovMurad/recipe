
import { getRecipes } from "@/lib/api/recipes";
import RecipeCard from "@/components/RecipeCard";
import Link from "next/link";

type QueryValue = string | string[] | undefined;

interface PageProps {
  searchParams: Promise<{
    cuisine?: QueryValue;
    difficulty?: QueryValue;
    tag?: QueryValue;
  }>;
}

function valueOf(value: QueryValue): string {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default async function RecipesPage({
  searchParams,
}: PageProps) {
  const query = await searchParams;

  const cuisine = valueOf(query.cuisine);
  const difficulty = valueOf(query.difficulty);
  const tag = valueOf(query.tag);

  const data = await getRecipes(0);

  const cuisines = [
    ...new Set(
      data.recipes.map((recipe) => recipe.cuisine)
    ),
  ].sort();

  const recipes = data.recipes.filter((recipe) => {
    const matchesCuisine =
      !cuisine || recipe.cuisine === cuisine;

    const matchesDifficulty =
      !difficulty || recipe.difficulty === difficulty;

    const matchesTag =
      !tag ||
      recipe.tags.some(
        (item) => item.toLowerCase() === tag.toLowerCase()
      );

    return (
      matchesCuisine &&
      matchesDifficulty &&
      matchesTag
    );
  });

  return (
    <div className="mx-auto max-w-7xl px-5 py-12">

      {/* Page Header */}
      <div className="mb-9">
        <p className="font-bold uppercase tracking-widest text-orange-600">
          The collection
        </p>

        <h1 className="mt-2 text-4xl font-black">
          Explore recipes
        </h1>

        <p className="mt-3 text-stone-500 dark:text-stone-400">
          Find something delicious to make today.
        </p>
      </div>

      
      <form
        action="/recipes"
        method="GET"
        className="mb-8 flex flex-wrap gap-3 rounded-2xl bg-white p-4 shadow-sm dark:bg-stone-900"
      >
        <select
          name="cuisine"
          defaultValue={cuisine}
          className="min-w-44 rounded-xl border border-stone-200 bg-transparent p-3 dark:border-stone-700"
        >
          <option value="">All cuisines</option>

          {cuisines.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          name="difficulty"
          defaultValue={difficulty}
          className="min-w-40 rounded-xl border border-stone-200 bg-transparent p-3 dark:border-stone-700"
        >
          <option value="">All levels</option>
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>

        {tag && (
          <input
            type="hidden"
            name="tag"
            value={tag}
          />
        )}

        <button
          type="submit"
          className="rounded-xl bg-orange-600 px-6 py-3 font-bold text-white"
        >
          Apply filters
        </button>

        <Link
          href="/recipes"
          className="rounded-xl border border-stone-200 px-6 py-3 font-semibold dark:border-stone-700"
        >
          Clear
        </Link>
      </form>

      
      <p className="mb-5 text-sm text-stone-500">
        {recipes.length} recipes found
        {tag ? ` for #${tag}` : ""}
      </p>

      
      {recipes.length === 0 ? (
        <div className="rounded-2xl bg-white p-12 text-center dark:bg-stone-900">
          <h2 className="text-2xl font-bold">
            No recipes found
          </h2>

          <p className="mt-2 text-stone-500">
            Try changing your filters.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe) => (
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
