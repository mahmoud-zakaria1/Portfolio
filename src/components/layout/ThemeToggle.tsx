import { LuMoon, LuSun } from "react-icons/lu";
import { useTheme } from "../../hooks/useTheme";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      // 1️⃣ The label describes the action, not the current state
      //    Why? Screen readers announce "Switch to light theme", which says what the button will do
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="inline-flex size-10 items-center justify-center rounded-md border border-border text-fg-muted transition-colors hover:border-fg-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {/* 2️⃣ Show the icon of the theme you will switch to */}
      {isDark ? (
        <LuSun size={18} aria-hidden="true" />
      ) : (
        <LuMoon size={18} aria-hidden="true" />
      )}
    </button>
  );
};

export default ThemeToggle;
