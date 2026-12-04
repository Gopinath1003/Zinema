import { NavLink, Link, useNavigate } from "react-router-dom";
import logo from "../assets/zinema_logo.png";
import userLogo from "../assets/user_logo.png";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

function Header() {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  /* ─── Nav items & floating sidebar link class ─── */
  const navItems = [
    { to: "/", label: "Discover", icon: "fa-solid fa-compass", end: true },
    { to: "/home", label: "Browse", icon: "fa-solid fa-film" },
    ...(user
      ? [
          { to: "/watchlist", label: "Watchlist", icon: "fa-regular fa-bookmark" },
          { to: "/watched", label: "Watched", icon: "fa-solid fa-check" },
          { to: "/favs", label: "Favourites", icon: "fa-regular fa-heart" },
        ]
      : []),
  ];

  const navClass = ({ isActive }) =>
    `w-full px-2.5 py-2.5 group-hover/sidebar:px-3.5 rounded-xl text-sm font-medium transition-all duration-300 flex items-center justify-end gap-0 group-hover/sidebar:gap-3 ${
      isActive
        ? "theme-accent-active border shadow-sm"
        : "theme-nav-item border border-transparent"
    }`;

  return (
    <>
      <header className="sticky top-0 z-50 glass-nav transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">

          {/* ─── Brand ─────────────────────────────────────────────────────── */}
          <Link to="/" className="flex items-center group" aria-label="Zinema Home">
            <div className="relative">
              <div className="absolute -inset-1 rounded-full theme-accent-glow opacity-60 blur-sm group-hover:opacity-100 transition duration-300" />
              <img className="relative w-10 h-10 object-contain drop-shadow" src={logo} alt="Zinema logo" />
            </div>
          </Link>

          {/* ─── Account & Theme ───────────────────────────────────────────── */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border theme-surface-elevated flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 shadow-sm"
              title={isDark ? "Switch to Light Theme" : "Switch to Dark Theme"}
              aria-label="Toggle theme"
            >
              {isDark ? (
                <i className="fa-solid fa-sun text-sm theme-accent-text" />
              ) : (
                <i className="fa-solid fa-moon text-sm theme-text" />
              )}
            </button>

            {user ? (
              /* User Capsule */
              <div className="flex items-center gap-3 rounded-full py-1.5 pl-2 pr-4 border theme-surface-elevated shadow-sm">
                <img
                  className="w-8 h-8 rounded-full ring-2 theme-accent-ring object-cover"
                  src={userLogo}
                  alt={user.name || "User"}
                />
                <div className="hidden lg:flex flex-col text-left">
                  <span className="text-xs font-semibold leading-tight theme-text">
                    {user.name || "Member"}
                  </span>
                  <span className="text-[10px] truncate max-w-[120px] theme-text-muted">
                    {user.email}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="ml-1 text-xs flex items-center gap-1.5 transition px-2 py-1 rounded-lg theme-text-muted theme-danger-hover"
                  title="Sign out"
                >
                  <i className="fa-solid fa-arrow-right-from-bracket" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            ) : (
              /* Sign In / Join Free */
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Link
                  to="/login"
                  className="text-xs sm:text-sm font-medium px-3 py-2 rounded-xl transition theme-btn-ghost"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="text-xs sm:text-sm font-semibold theme-btn-primary px-3.5 py-2 rounded-xl transition transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  Join Free
                </Link>
              </div>
            )}
          </div>
      </div>
    </header>

      {/* ─── Floating Right-Center Sidebar Navigation ────────────────────── */}
      <nav
        aria-label="Primary navigation"
        className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-50 group/sidebar flex flex-col items-end gap-1.5 p-2 rounded-2xl glass-panel shadow-2xl transition-all duration-300"
      >
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.end} className={navClass} title={item.label}>
            <span className="max-w-0 overflow-hidden opacity-0 whitespace-nowrap transition-all duration-300 ease-out group-hover/sidebar:max-w-[120px] group-hover/sidebar:opacity-100">
              {item.label}
            </span>
            <i className={`${item.icon} w-4 text-center text-sm shrink-0`} />
          </NavLink>
        ))}
      </nav>
    </>
  );
}

export default Header;
