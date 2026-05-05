import { useState, useEffect } from "react";

type Theme = "light" | "dark";
const THEME_EVENT = "theme-change";
let currentTheme: Theme = "dark";

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "dark";

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyTheme(nextTheme: Theme) {
  if (typeof window === "undefined") return;
  const root = window.document.documentElement;
  root.classList.toggle("dark", nextTheme === "dark");
  localStorage.setItem("theme", nextTheme);
  currentTheme = nextTheme;
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const initial = getInitialTheme();
    currentTheme = initial;
    return initial;
  });

  useEffect(() => {
    applyTheme(currentTheme);
  }, []);

  useEffect(() => {
    const handleThemeEvent = () => {
      setTheme(currentTheme);
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key === "theme") {
        const nextTheme = getInitialTheme();
        applyTheme(nextTheme);
        setTheme(nextTheme);
      }
    };

    window.addEventListener(THEME_EVENT, handleThemeEvent);
    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener(THEME_EVENT, handleThemeEvent);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const toggleTheme = () => {
    const nextTheme: Theme = currentTheme === "light" ? "dark" : "light";
    applyTheme(nextTheme);
    setTheme(nextTheme);
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return { theme, toggleTheme };
}
