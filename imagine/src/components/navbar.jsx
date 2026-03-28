import { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { useTheme } from "@/components/theme-provider";
import { Sun, Moon, Wand2, LogOut, User, Menu, X } from "lucide-react";
import { useAuth } from "@/context/auth-context";

const Navbar = () => {
  const { user, isLoading, isSignedIn, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  function handleLogout() {
    logout();
    setMobileOpen(false);
    navigate("/auth/login");
  }

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
  ];

  return (
    <nav className="glass-nav sticky top-0 z-50 flex h-14 items-center justify-between px-4 sm:px-8">
      {/* Logo */}
      <NavLink to="/" className="flex shrink-0 items-center gap-2 no-underline">
        <div className="bg-brand-gradient flex h-8 w-8 shrink-0 items-center justify-center rounded-lg shadow-[0_0_16px_rgba(124,58,237,0.5)]">
          <Wand2 size={14} className="text-white" />
        </div>
        <span className="text-brand-gradient text-lg font-extrabold tracking-tighter sm:text-[1.35rem]">
          Imagine
        </span>
      </NavLink>

      {/* Desktop center nav links */}
      <div className="hidden gap-2 sm:flex">
        {navLinks.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `rounded-full px-4 py-1.5 text-sm font-medium no-underline transition-all duration-200 ${isActive
                ? "nav-link-active"
                : "border border-transparent text-zinc-500 hover:text-violet-600 dark:text-zinc-400 dark:hover:text-zinc-200"
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </div>

      {/* Desktop right side */}
      <div className="hidden items-center gap-3 sm:flex">
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          title="Toggle theme"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-violet-500/25 bg-violet-600/10 text-violet-600 transition-all duration-200 hover:border-violet-500/60 hover:bg-violet-600/20 dark:text-violet-400"
        >
          {theme === "light" ? <Moon size={15} /> : <Sun size={15} />}
        </button>

        {/* Loading skeleton */}
        {isLoading && (
          <div className="h-8 w-20 animate-pulse rounded-full bg-violet-600/15" />
        )}

        {/* Signed in */}
        {!isLoading && isSignedIn && (
          <>
            <NavLink
              to="/auth/profile"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-600 text-sm font-bold text-white ring-2 ring-violet-500/40 ring-offset-2 ring-offset-transparent transition-all hover:bg-violet-700 no-underline"
              title="Profile"
            >
              {user?.name?.[0]?.toUpperCase() || <User size={15} />}
            </NavLink>
            <button
              onClick={handleLogout}
              title="Logout"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-red-500/25 bg-red-600/10 text-red-500 transition-all duration-200 hover:border-red-500/60 hover:bg-red-600/20"
            >
              <LogOut size={15} />
            </button>
          </>
        )}

        {/* Signed out */}
        {!isLoading && !isSignedIn && (
          <>
            <NavLink
              to="/auth/login"
              className="rounded-full border border-violet-500/35 bg-violet-600/10 px-4 py-1.5 text-sm font-medium text-violet-700 no-underline transition-all duration-200 hover:bg-violet-600/20 dark:text-violet-300"
            >
              Login
            </NavLink>
            <NavLink
              to="/auth/register"
              className="glow-btn rounded-full px-4 py-1.5 text-sm font-semibold text-white no-underline"
            >
              Register
            </NavLink>
          </>
        )}
      </div>

      {/* Mobile hamburger */}
      <div className="flex items-center gap-2 sm:hidden">
        <button
          onClick={toggleTheme}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-violet-500/25 bg-violet-600/10 text-violet-600 dark:text-violet-400"
        >
          {theme === "light" ? <Moon size={15} /> : <Sun size={15} />}
        </button>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-violet-500/25 bg-violet-600/10 text-violet-600 dark:text-violet-400"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile menu dropdown */}
      {mobileOpen && (
        <div className="glass-card absolute left-2 right-2 top-[3.75rem] flex flex-col gap-1 rounded-2xl p-4 sm:hidden">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-4 py-2.5 text-sm font-medium no-underline transition-all ${isActive
                  ? "nav-link-active"
                  : "text-zinc-600 hover:bg-violet-600/10 dark:text-zinc-300"
                }`
              }
            >
              {label}
            </NavLink>
          ))}

          <div className="my-2 h-px bg-violet-500/15" />

          {!isLoading && isSignedIn && (
            <>
              <NavLink
                to="/auth/profile"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-zinc-600 no-underline hover:bg-violet-600/10 dark:text-zinc-300"
              >
                <User size={15} /> Profile
              </NavLink>
              <button
                onClick={handleLogout}
                className="flex cursor-pointer items-center gap-2 rounded-xl border-none bg-transparent px-4 py-2.5 text-left text-sm font-medium text-red-500 hover:bg-red-600/10"
              >
                <LogOut size={15} /> Logout
              </button>
            </>
          )}

          {!isLoading && !isSignedIn && (
            <>
              <NavLink
                to="/auth/login"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-2.5 text-center text-sm font-medium text-violet-600 no-underline hover:bg-violet-600/10 dark:text-violet-300"
              >
                Login
              </NavLink>
              <NavLink
                to="/auth/register"
                onClick={() => setMobileOpen(false)}
                className="glow-btn mt-1 rounded-xl px-4 py-2.5 text-center text-sm font-semibold text-white no-underline"
              >
                Register
              </NavLink>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
