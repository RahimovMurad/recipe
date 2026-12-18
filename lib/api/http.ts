
import "server-only";


const API_URL = process.env.API_URL;


export class ApiError extends Error {
  constructor(public status: number) {
    super(`API request failed: ${status}`);
    this.name = "ApiError";
  }
}


export async function apiGet<T>(
  endpoint: string
): Promise<T> {
  
  if (!API_URL) {
    throw new Error(
      "API_URL is not configured. Add it to .env.local"
    );
  }

  
  const response = await fetch(`${API_URL}${endpoint}`, {
    cache: "no-store",
    headers: {
      Accept: "application/json",
    },
  });

 
  if (!response.ok) {
    throw new ApiError(response.status);
  }

 
  return response.json() as Promise<T>;
}
