
import Link from "next/link";

export default function RecipeNotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      
      <p className="text-7xl">
        
      </p>

      
      <h1 className="mt-6 text-3xl font-black">
        Recipe not found
      </h1>

      <p className="mt-3 text-stone-500">
        We could not find a recipe with that ID.
      </p>

      
      <Link
        href="/recipes"
        className="mt-7 inline-block rounded-full bg-orange-600 px-6 py-3 font-bold text-white"
      >
        Browse recipes
      </Link>
    </div>
  );
}
