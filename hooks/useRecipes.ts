
"use client";

import useSWR from "swr";

import type { RecipesResponse } from "@/app/types/recipe";
import { fetcher } from "@/lib/api/client-fetcher";


const API_URL = process.env.NEXT_PUBLIC_API_URL;


export default function useRecipes(
  search: string,
  page: number,
  limit = 8
) {

  const skip = (page - 1) * limit;

  
  const params = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
  });

 
  const query = search.trim();

  const endpoint = query ? "/recipes/search" : "/recipes";

  if (query) {
    params.set("q", query);
  }

  
  const key = API_URL
    ? `${API_URL}${endpoint}?${params.toString()}`
    : null;

  
  return useSWR<RecipesResponse, Error>(
    key,
    fetcher<RecipesResponse>,
    {
      keepPreviousData: true,
      revalidateOnFocus: true,
      revalidateOnReconnect: true,
      dedupingInterval: 2000,
      errorRetryCount: 2,
    }
  );
}
