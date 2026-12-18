
import Link from "next/link";

import {
  getPopularRecipes,
  getRecipeTags,
  getRecipes,
} from "@/lib/api/recipes";

import RecipeCard from "@/components/RecipeCard";

export default async function HomePage() {
  
  const [featuredData, popularData, tags] = await Promise.all([
    getRecipes(3, 0),
    getPopularRecipes(3),
    getRecipeTags(),
  ]);

  const featuredRecipe = featuredData.recipes[0];

  return (
    <>
      
      <section className="relative overflow-hidden bg-stone-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(234,88,12,0.35),transparent_35%)]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-2 md:py-28">

          
          <div>
            <span className="rounded-full border border-orange-400/40 bg-orange-500/10 px-4 py-2 text-sm font-semibold text-orange-300">
              FIND YOUR NEXT FAVORITE
            </span>

            <h1 className="mt-7 text-5xl font-black leading-tight md:text-6xl">
              Good food.
              <br />
              <span className="text-orange-500">
                Great moments.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-stone-300">
              Explore recipes from around the world, discover new
              flavors and save the meals you love.
            </p>

            
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/recipes"
                className="rounded-full bg-orange-600 px-7 py-3 font-bold text-white hover:bg-orange-700"
              >
                Explore recipes
              </Link>

              <Link
                href="/search"
                className="rounded-full border border-white/30 px-7 py-3 font-bold hover:bg-white/10"
              >
                Search meals
              </Link>
            </div>
          </div>

          
          <div className="relative">
            
            <img
              src={featuredRecipe?.image}
              alt={featuredRecipe?.name ?? "Featured meal"}
              className="h-80 w-full rounded-[2rem] object-cover shadow-2xl md:h-[26rem]"
            />

            <div className="absolute -bottom-5 -left-3 rounded-2xl bg-white p-4 text-stone-900 shadow-xl md:-left-8">
              <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
                Today's inspiration
              </p>

              <p className="mt-1 max-w-48 font-extrabold">
                {featuredRecipe?.name}
              </p>
            </div>
          </div>

        </div>
      </section>

      
      <div className="mx-auto max-w-7xl space-y-20 px-5 py-16">

        
        <section>
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="font-bold uppercase tracking-widest text-orange-600">
                Hand-picked
              </p>

              <h2 className="mt-2 text-3xl font-black">
                Featured recipes
              </h2>
            </div>

            <Link
              href="/recipes"
              className="font-bold text-orange-600 hover:underline"
            >
              See all
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredData.recipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
              />
            ))}
          </div>
        </section>

        
        <section>
          <div className="mb-7">
            <p className="font-bold uppercase tracking-widest text-orange-600">
              Loved by cooks
            </p>

            <h2 className="mt-2 text-3xl font-black">
              Popular recipes
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {popularData.recipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
              />
            ))}
          </div>
        </section>

        
        <section className="rounded-[2rem] bg-orange-50 p-8 dark:bg-stone-900 md:p-10">
          <p className="font-bold uppercase tracking-widest text-orange-600">
            Explore by taste
          </p>

          <h2 className="mt-2 text-3xl font-black">
            Recipe tags
          </h2>

          <div className="mt-6 flex flex-wrap gap-3">
            {tags.slice(0, 18).map((tag) => (
              <Link
                key={tag}
                href={`/recipes?tag=${encodeURIComponent(tag)}`}
                className="rounded-full border border-orange-200 bg-white px-5 py-2 text-sm font-semibold capitalize text-stone-700 hover:border-orange-500 hover:text-orange-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
              >
                #{tag}
              </Link>
            ))}
          </div>
        </section>

      </div>
    </>
  );
}
