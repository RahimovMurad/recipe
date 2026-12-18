
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";


type Theme = "light" | "dark";


type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);


export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");

 
  useEffect(() => {
    const saved = localStorage.getItem("recipehub-theme");

    const initial: Theme = saved === "dark" ? "dark" : "light";

    setTheme(initial);

    document.documentElement.classList.toggle(
      "dark",
      initial === "dark"
    );
  }, []);


  function toggleTheme() {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";

      document.documentElement.classList.toggle(
        "dark",
        next === "dark"
      );

      localStorage.setItem("recipehub-theme", next);

      return next;
    });
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}


export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}
