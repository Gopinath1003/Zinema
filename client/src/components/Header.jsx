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

  /* ─── Nav link class helper ─── */
  const navClass = ({ isActive }) =>
    `px-3 sm:px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
      isActive
        ? "bg-amber-500/15 text-amber-500 border border-amber-500/30 shadow-sm shadow-amber-500/10"
        : isDark
        ? "text-slate-300 hover:text-white hover:bg-slate-800/60"
        : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/70"
    }`;

  /* ─── Reusable inline style objects driven by CSS vars ─── */
  const themeToggleStyle = {
    background: isDark ? "rgba(30,41,59,0.9)" : "rgba(241,245,249,0.9)",
    border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.12)"}`,
    color: isDark ? "#fbbf24" : "#334155",
  };

  const userCapsuleStyle = {
    background: isDark ? "rgba(15,22,36,0.9)" : "rgba(241,245,249,0.95)",
    border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
  };

  const userNameStyle  = { color: isDark ? "#e2e8f0" : "#1e293b" };
  const userEmailStyle = { color: isDark ? "#94a3b8" : "#64748b" };
  const logoutStyle    = { color: isDark ? "#94a3b8" : "#64748b" };

  return (
    <header className="sticky top-0 z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">

        {/* ─── Brand ─────────────────────────────────────────────────────── */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-amber-500 to-amber-700 opacity-60 blur-sm group-hover:opacity-100 transition duration-300" />
            <img className="relative w-10 h-10 object-contain drop-shadow" src={logo} alt="Zinema logo" />
          </div>
          <div>
            <span className="font-poppins text-2xl font-extrabold tracking-tight bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 bg-clip-text text-transparent">
              Zinema
            </span>
            <span
              className="hidden sm:inline-block ml-2 text-[10px] tracking-widest uppercase font-semibold px-1.5 py-0.5 rounded border"
              style={{ color: "#f59e0b", background: "rgba(245,158,11,0.1)", borderColor: "rgba(245,158,11,0.25)" }}
            >
              Cinema Hub
            </span>
          </div>
        </Link>

        {/* ─── Nav Links ─────────────────────────────────────────────────── */}
        <nav className="flex items-center gap-1 sm:gap-2">
          <NavLink to="/" end className={navClass}>
            <i className="fa-solid fa-compass text-xs" />
            <span className="hidden md:inline">Discover</span>
          </NavLink>

          <NavLink to="/home" className={navClass}>
            <i className="fa-solid fa-film text-xs" />
            <span className="hidden sm:inline">Browse</span>
          </NavLink>

          {user && (
            <>
              <NavLink to="/watchlist" className={navClass}>
                <i className="fa-regular fa-bookmark text-xs" />
                <span className="hidden sm:inline">Watchlist</span>
              </NavLink>
              <NavLink to="/watched" className={navClass}>
                <i className="fa-solid fa-check text-xs" />
                <span className="hidden sm:inline">Watched</span>
              </NavLink>
              <NavLink to="/favs" className={navClass}>
                <i className="fa-regular fa-heart text-xs" />
                <span className="hidden sm:inline">Favourites</span>
              </NavLink>
            </>
          )}
        </nav>

        {/* ─── Account & Theme ───────────────────────────────────────────── */}
        <div className="flex items-center gap-2 sm:gap-3">

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            style={themeToggleStyle}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 shadow-sm"
            title={isDark ? "Switch to Light Theme" : "Switch to Dark Theme"}
            aria-label="Toggle theme"
          >
            {isDark ? (
              <i className="fa-solid fa-sun text-sm" style={{ color: "#fbbf24" }} />
            ) : (
              <i className="fa-solid fa-moon text-sm" style={{ color: "#334155" }} />
            )}
          </button>

          {user ? (
            /* User Capsule */
            <div
              className="flex items-center gap-3 rounded-full py-1.5 pl-2 pr-4 shadow-sm"
              style={userCapsuleStyle}
            >
              <img
                className="w-8 h-8 rounded-full ring-2 ring-amber-500/40 object-cover"
                src={userLogo}
                alt={user.name || "User"}
              />
              <div className="hidden lg:flex flex-col text-left">
                <span className="text-xs font-semibold leading-tight" style={userNameStyle}>
                  {user.name || "Member"}
                </span>
                <span className="text-[10px] truncate max-w-[120px]" style={userEmailStyle}>
                  {user.email}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="ml-1 text-xs flex items-center gap-1.5 transition px-2 py-1 rounded-lg hover:bg-red-500/10 hover:!text-red-500"
                style={logoutStyle}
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
                className="text-xs sm:text-sm font-medium px-3 py-2 rounded-xl transition"
                style={{ color: isDark ? "#cbd5e1" : "#475569" }}
                onMouseEnter={e => e.currentTarget.style.color = isDark ? "#fff" : "#0f172a"}
                onMouseLeave={e => e.currentTarget.style.color = isDark ? "#cbd5e1" : "#475569"}
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="text-xs sm:text-sm font-semibold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 px-3.5 py-2 rounded-xl shadow-md shadow-amber-500/20 transition transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Join Free
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
