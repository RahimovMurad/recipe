
import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";

import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";
import { FavoritesProvider } from "@/hooks/useFavorites";


export const metadata: Metadata = {
  title: "RecipeHub | Discover your next favorite meal",
  description:
    "Discover, search and save delicious recipes from around the world.",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-stone-50 text-stone-900 antialiased dark:bg-stone-950 dark:text-stone-100">
        <ThemeProvider>
          <FavoritesProvider>

            
            <Navbar />

            
            <main className="min-h-[75vh]">
              {children}
            </main>

           
            <footer className="border-t border-stone-200 bg-white px-5 py-10 text-center text-sm text-stone-500 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-400">
              <p className="text-lg font-black text-orange-600">
                RecipeHub.
              </p>

              <p className="mt-2">
                Made for people who love good food.
              </p>

              <p className="mt-1">
                © 2026 RecipeHub. All rights reserved.
              </p>
            </footer>

          </FavoritesProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
