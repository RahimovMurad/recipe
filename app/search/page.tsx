
"use client";

import { useState } from "react";

import useDebounce from "@/hooks/useDebounce";
import useRecipes from "@/hooks/useRecipes";

import RecipeCard from "@/components/RecipeCard";
import RecipeSkeleton from "@/components/RecipeSkeleton";

const PAGE_SIZE = 8;

export default function SearchPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(search, 500);

  const {
    data,
    error,
    isLoading,
    isValidating,
    mutate,
  } = useRecipes(debouncedSearch, page, PAGE_SIZE);

  const totalPages = Math.ceil(
    (data?.total ?? 0) / PAGE_SIZE
  );

  const searchPending = search !== debouncedSearch;

  
  function handleSearch(value: string) {
    setSearch(value);
    setPage(1);
  }

  
  function handleRefresh() {
    void mutate().catch(() => {});
  }

  
  function handleRetry() {
    void mutate().catch(() => {});
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-12">

      {/* Page Header */}
      <div className="mb-9">
        <p className="font-bold uppercase tracking-widest text-orange-600">
          Find your flavor
        </p>

        <h1 className="mt-2 text-4xl font-black">
          Live recipe search
        </h1>

        <p className="mt-3 text-stone-500 dark:text-stone-400">
          Start typing. Results update automatically after 500ms.
        </p>
      </div>

      
      <div className="flex flex-wrap gap-3">
        <input
          value={search}
          onChange={(event) => handleSearch(event.target.value)}
          placeholder="Search recipes..."
          className="min-w-0 flex-1 rounded-2xl border border-stone-200 bg-white px-5 py-4 outline-none focus:border-orange-500 dark:border-stone-700 dark:bg-stone-900"
        />

        <button
          onClick={handleRefresh}
          disabled={isValidating}
          className="rounded-2xl bg-orange-600 px-6 py-4 font-bold text-white disabled:opacity-50"
        >
          {isValidating ? "Refreshing..." : "↻ Refresh"}
        </button>
      </div>

      
      <div className="my-6 flex items-center justify-between text-sm text-stone-500">
        <span>
          {data?.total ?? 0} recipes found
        </span>

        {(searchPending || isValidating) && (
          <span className="text-orange-600">
            Updating results..
          </span>
        )}
      </div>

      
      {error && (
        <div className="mb-6 rounded-2xl border border-red-300 bg-red-50 p-5 text-red-700">
          <p>{error.message}</p>

          <button
            onClick={handleRetry}
            className="mt-3 font-bold underline"
          >
            Try again
          </button>
        </div>
      )}

      
      {isLoading && !data && !error ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: PAGE_SIZE }, (_, index) => (
            <RecipeSkeleton key={index} />
          ))}
        </div>
      ) : (
        data && (
          <>
            
            {data.recipes.length === 0 ? (
              <div className="rounded-2xl bg-white p-14 text-center dark:bg-stone-900">
                <p className="text-5xl">🔎</p>

                <h2 className="mt-4 text-2xl font-black">
                  No recipes found
                </h2>

                <p className="mt-2 text-stone-500">
                  Try another name or ingredient.
                </p>
              </div>
            ) : (
              
              <div
                className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-4 ${
                  isValidating ? "opacity-70" : ""
                }`}
              >
                {data.recipes.map((recipe) => (
                  <RecipeCard
                    key={recipe.id}
                    recipe={recipe}
                  />
                ))}
              </div>
            )}
          </>
        )
      )}

      
      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-5">
          <button
            onClick={() =>
              setPage((current) => Math.max(1, current - 1))
            }
            disabled={
              page === 1 ||
              isValidating ||
              searchPending
            }
            className="rounded-full bg-stone-200 px-5 py-3 font-bold disabled:opacity-40 dark:bg-stone-800"
          >
            Previous
          </button>

          <span className="font-semibold">
            Page {page} of {totalPages}
          </span>

          <button
            onClick={() => setPage((current) => current + 1)}
            disabled={
              page >= totalPages ||
              isValidating ||
              searchPending
            }
            className="rounded-full bg-stone-200 px-5 py-3 font-bold disabled:opacity-40 dark:bg-stone-800"
          >
            Next
          </button>
        </div>
      )}

    </div>
  );
}
