import { Link } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import { useMovieContext } from "../context/MovieContext";
import { useTheme } from "../context/ThemeContext";

function Watchlist() {
  const { watchlist } = useMovieContext();
  const { isDark } = useTheme();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div
        className={`flex flex-col sm:flex-row sm:items-center justify-between border-b pb-4 gap-2 ${
          isDark ? "border-slate-800" : "border-slate-200"
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-500">
            <i className="fa-solid fa-bookmark"></i>
          </div>
          <div>
            <h1
              className={`text-2xl sm:text-3xl font-extrabold ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              My Watchlist
            </h1>
            <p
              className={`text-xs sm:text-sm ${
                isDark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              Films queued up and waiting for your next movie night.
            </p>
          </div>
        </div>
        <span
          className={`text-xs font-semibold px-3 py-1 rounded-full border w-fit ${
            isDark
              ? "bg-slate-900 border-slate-800 text-slate-300"
              : "bg-white border-slate-200 text-slate-700 shadow-sm"
          }`}
        >
          {watchlist.length} movie{watchlist.length === 1 ? "" : "s"} queued
        </span>
      </div>

      {watchlist && watchlist.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {watchlist.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      ) : (
        <div
          className={`py-20 text-center space-y-4 rounded-3xl border max-w-xl mx-auto px-6 ${
            isDark
              ? "glass-panel border-slate-800"
              : "bg-white border-slate-200 shadow-md"
          }`}
        >
          <div className="w-16 h-16 mx-auto rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 text-2xl">
            <i className="fa-regular fa-bookmark"></i>
          </div>
          <h3
            className={`text-xl font-bold ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Your watchlist is clear
          </h3>
          <p
            className={`text-sm leading-relaxed ${
              isDark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            Found an exciting title? Hit the bookmark button on any card to store it for later viewing.
          </p>
          <div className="pt-2">
            <Link
              to="/home"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 transition"
            >
              <i className="fa-solid fa-compass"></i>
              <span>Find Something To Watch</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Watchlist;
