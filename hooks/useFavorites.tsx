
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";


const STORAGE_KEY = "recipehub-favorites";


type FavoritesContextValue = {
  favorites: number[];
  toggleFavorite: (id: number) => void;
  ready: boolean;
};


const FavoritesContext =
  createContext<FavoritesContextValue | null>(null);


export function FavoritesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [ready, setReady] = useState(false);

  
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed: unknown = saved ? JSON.parse(saved) : [];

      if (Array.isArray(parsed)) {
        setFavorites(
          parsed.filter(
            (id): id is number => Number.isInteger(id)
          )
        );
      }
    } catch {
      setFavorites([]);
    } finally {
      setReady(true);
    }
  }, []);

 
  useEffect(() => {
    if (ready) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(favorites)
      );
    }
  }, [favorites, ready]);

  
  function toggleFavorite(id: number) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  return (
    <FavoritesContext.Provider
      value={{ favorites, toggleFavorite, ready }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}


export default function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error(
      "useFavorites must be used inside FavoritesProvider"
    );
  }

  return context;
}
