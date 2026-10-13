import { Link } from "react-router-dom";
import logo from "../assets/zinema_logo.png";
import { useTheme } from "../context/ThemeContext";

function Footer() {
  const { isDark } = useTheme();

  return (
    <footer
      className={`mt-24 border-t transition-colors duration-300 ${
        isDark ? "border-slate-800/80 bg-[#070a10]" : "border-slate-200 bg-slate-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img className="w-8 h-8 object-contain" src={logo} alt="Zinema" />
              <span className="font-poppins text-xl font-bold bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
                Zinema
              </span>
            </div>
            <p
              className={`text-sm max-w-sm leading-relaxed ${
                isDark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              Your personal cinema haven. Track your watch journey, bookmark upcoming masterpieces, and save your favourite movies — synced securely to the cloud.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-500 dark:text-amber-400 mb-4">
              Explore
            </h4>
            <ul
              className={`space-y-2 text-sm ${
                isDark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              <li>
                <Link to="/home" className="hover:text-amber-500 transition">
                  Browse Popular
                </Link>
              </li>
              <li>
                <Link to="/watchlist" className="hover:text-amber-500 transition">
                  My Watchlist
                </Link>
              </li>
              <li>
                <Link to="/watched" className="hover:text-amber-500 transition">
                  Watched History
                </Link>
              </li>
              <li>
                <Link to="/favs" className="hover:text-amber-500 transition">
                  All-time Favourites
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-500 dark:text-amber-400 mb-4">
              Community
            </h4>
            <div className="flex gap-3">
              <span
                className={`w-9 h-9 rounded-lg border flex items-center justify-center cursor-pointer transition ${
                  isDark
                    ? "bg-slate-900 border-slate-800 text-slate-400 hover:text-amber-400 hover:border-amber-500/40"
                    : "bg-white border-slate-200 text-slate-600 hover:text-amber-600 hover:border-amber-400 shadow-sm"
                }`}
              >
                <i className="fa-brands fa-github"></i>
              </span>
              <span
                className={`w-9 h-9 rounded-lg border flex items-center justify-center cursor-pointer transition ${
                  isDark
                    ? "bg-slate-900 border-slate-800 text-slate-400 hover:text-amber-400 hover:border-amber-500/40"
                    : "bg-white border-slate-200 text-slate-600 hover:text-amber-600 hover:border-amber-400 shadow-sm"
                }`}
              >
                <i className="fa-brands fa-twitter"></i>
              </span>
              <span
                className={`w-9 h-9 rounded-lg border flex items-center justify-center cursor-pointer transition ${
                  isDark
                    ? "bg-slate-900 border-slate-800 text-slate-400 hover:text-amber-400 hover:border-amber-500/40"
                    : "bg-white border-slate-200 text-slate-600 hover:text-amber-600 hover:border-amber-400 shadow-sm"
                }`}
              >
                <i className="fa-brands fa-discord"></i>
              </span>
            </div>
            <p className={`mt-4 text-xs ${isDark ? "text-slate-500" : "text-slate-500"}`}>
              Powered by TMDB API &amp; MongoDB Atlas.
            </p>
          </div>
        </div>

        <div
          className={`pt-8 border-t flex flex-col sm:flex-row justify-between items-center text-xs gap-4 ${
            isDark ? "border-slate-800/60 text-slate-500" : "border-slate-200 text-slate-500"
          }`}
        >
          <p>&copy; {new Date().getFullYear()} Zinema. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-amber-500 cursor-pointer transition">Privacy Policy</span>
            <span className="hover:text-amber-500 cursor-pointer transition">Terms of Service</span>
            <span className="hover:text-amber-500 cursor-pointer transition">API Attribution</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
