
import "server-only";

import { ApiError, apiGet } from "./http";

import type {
  Recipe,
  RecipesResponse,
} from "@/app/types/recipe";


export function getRecipes(limit = 12, skip = 0) {
  return apiGet<RecipesResponse>(
    `/recipes?limit=${limit}&skip=${skip}`
  );
}


export function getPopularRecipes(limit = 6) {
  return apiGet<RecipesResponse>(
    `/recipes?limit=${limit}&sortBy=rating&order=desc`
  );
}


export async function getRecipeById(
  id: string
): Promise<Recipe | null> {
  try {
    return await apiGet<Recipe>(
      `/recipes/${encodeURIComponent(id)}`
    );
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null;
    }

    throw error;
  }
}


export function getRecipeTags() {
  return apiGet<string[]>("/recipes/tags");
}
