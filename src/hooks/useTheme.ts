import { useCallback, useState } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";

// 1️⃣ Read the theme that index.html already applied before React loaded
//    Why? The inline script in index.html is the source of truth at startup (saved choice or OS setting),
//    so React starts in sync with it and nothing flashes
const readCurrentTheme = (): Theme =>
  document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";

export const useTheme = () => {
  // 2️⃣ Pass the function itself (not its result) so it runs only once, on the first render
  const [theme, setTheme] = useState<Theme>(readCurrentTheme);

  const toggleTheme = useCallback(() => {
    const next: Theme = theme === "dark" ? "light" : "dark";

    // 3️⃣ Update the DOM first; the CSS variables react to this attribute immediately
    document.documentElement.setAttribute("data-theme", next);

    // 4️⃣ Save the choice only when the user toggles
    //    Why not on mount? Saving at startup would turn the OS preference into a permanent "manual" choice
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be blocked (private mode); the toggle still works for this session
    }

    setTheme(next);
  }, [theme]);

  return { theme, toggleTheme };
};
