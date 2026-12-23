import { Moon, Sun } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useTheme } from "../context/themeContext";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const linkClass = ({ isActive }) =>
    `rounded-md px-3 py-2 text-xl font-semibold transition ${
      isActive ? "text-blue-400" : "text-slate-100 hover:text-blue-300"
    }`;

  return (
    <header className="sticky top-0 z-10 border-b border-slate-700 bg-slate-800 shadow-sm dark:border-slate-800 dark:bg-slate-950">
      <nav className="relative mx-auto flex h-16 max-w-7xl items-center justify-center gap-2 px-4" aria-label="Main navigation">
        <NavLink to="/" className={linkClass} end>Home</NavLink>
        <NavLink to="/pastes" className={linkClass}>Paste</NavLink>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          className="absolute right-4 inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-100 transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:hover:bg-slate-800"
        >
          {theme === "light" ? <Moon size={21} aria-hidden="true" /> : <Sun size={21} aria-hidden="true" />}
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
