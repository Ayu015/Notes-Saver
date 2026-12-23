import { NavLink } from "react-router-dom";

const Navbar = () => {
  const linkClass = ({ isActive }) =>
    `rounded-md px-3 py-2 text-base font-semibold transition ${
      isActive ? "text-blue-500" : "text-slate-100 hover:text-blue-400"
    }`;

  return (
    <header className="sticky top-0 z-10 border-b border-slate-700 bg-slate-800 shadow-sm">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-center gap-2 px-4" aria-label="Main navigation">
        <NavLink to="/" className={linkClass} end>Home</NavLink>
        <NavLink to="/pastes" className={linkClass}>Paste</NavLink>
      </nav>
    </header>
  );
};

export default Navbar;
