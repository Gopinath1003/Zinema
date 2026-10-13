import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPopularMovies } from "../services/api";
import MovieCard from "../components/MovieCard";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

function Landing() {
  const [featured, setFeatured] = useState([]);
  const [heroMovie, setHeroMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { isDark } = useTheme();

  useEffect(() => {
    let isMounted = true;
    getPopularMovies()
      .then((movies) => {
        if (!isMounted || !movies || !movies.length) return;
        setHeroMovie(movies[0]);
        setFeatured(movies.slice(1, 9));
      })
      .catch((err) => console.error("Error loading landing movies:", err))
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-6 pb-16 lg:pt-10 lg:pb-24">
        {/* Ambient background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-amber-500/15 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[300px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-semibold tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              Your Ultimate Cinema Logbook
            </div>

            <h1
              className={`text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              Track, Watch &amp; Love Every Film With{" "}
              <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 bg-clip-text text-transparent">
                Zinema
              </span>
            </h1>

            <p
              className={`text-lg max-w-2xl mx-auto leading-relaxed ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Curate your personal watchlist, mark watched classics, and pin your all-time favourites into the cloud — beautifully organized in one serene place.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to={user ? "/home" : "/register"}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-xl shadow-amber-500/25 transition transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
              >
                <span>{user ? "Explore Catalog" : "Start Tracking Free"}</span>
                <i className="fa-solid fa-arrow-right text-xs"></i>
              </Link>
              <Link
                to="/home"
                className={`w-full sm:w-auto px-8 py-3.5 rounded-xl font-medium border transition flex items-center justify-center gap-2 ${
                  isDark
                    ? "text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border-slate-700"
                    : "text-slate-700 bg-white hover:bg-slate-100 border-slate-300 shadow-sm"
                }`}
              >
                <i className="fa-solid fa-compass text-amber-500"></i>
                <span>Explore Trending</span>
              </Link>
            </div>
          </div>

          {/* Hero Movie Spotlight Banner */}
          {heroMovie && (
            <div
              className={`mt-14 relative rounded-3xl overflow-hidden border shadow-2xl group ${
                isDark ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
              }`}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-40"
                style={{
                  backgroundImage: heroMovie.backdrop_path
                    ? `url(https://image.tmdb.org/t/p/original${heroMovie.backdrop_path})`
                    : "none",
                }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent"></div>
              <div className="relative p-6 sm:p-10 lg:p-14 max-w-2xl space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-widest bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/20">
                  <i className="fa-solid fa-fire"></i>
                  #1 Trending Today
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                  {heroMovie.title}
                </h2>
                <div className="flex items-center gap-4 text-xs sm:text-sm text-slate-300">
                  <span className="flex items-center gap-1 font-semibold text-amber-400">
                    <i className="fa-solid fa-star"></i>
                    {heroMovie.vote_average?.toFixed(1)} / 10
                  </span>
                  <span>•</span>
                  <span>{heroMovie.release_date?.slice(0, 4) || "Recent"}</span>
                </div>
                <p className="text-sm text-slate-300 line-clamp-3 leading-relaxed">
                  {heroMovie.overview}
                </p>
                <div className="pt-2">
                  <Link
                    to="/home"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition"
                  >
                    View in Browse Collection
                    <i className="fa-solid fa-chevron-right text-xs"></i>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section
        className={`py-16 border-y ${
          isDark
            ? "border-slate-800/80 bg-slate-950/40"
            : "border-slate-200 bg-slate-100/60"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-500 mb-2">
              Designed For Film Enthusiasts
            </h3>
            <p
              className={`text-2xl sm:text-3xl font-extrabold ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              Everything you need for your movie journal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div
              className={`rounded-2xl p-6 relative overflow-hidden group border transition ${
                isDark
                  ? "glass-panel border-slate-800 hover:border-amber-500/40"
                  : "bg-white border-slate-200 hover:border-amber-500/60 shadow-md"
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 text-xl mb-4 group-hover:scale-110 transition">
                <i className="fa-solid fa-bookmark"></i>
              </div>
              <h4
                className={`text-lg font-bold mb-2 ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                Smart Watchlist
              </h4>
              <p
                className={`text-sm leading-relaxed ${
                  isDark ? "text-slate-400" : "text-slate-600"
                }`}
              >
                Save intriguing titles from any device. Never wonder what movie you should watch next on movie night.
              </p>
            </div>

            <div
              className={`rounded-2xl p-6 relative overflow-hidden group border transition ${
                isDark
                  ? "glass-panel border-slate-800 hover:border-amber-500/40"
                  : "bg-white border-slate-200 hover:border-amber-500/60 shadow-md"
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 text-xl mb-4 group-hover:scale-110 transition">
                <i className="fa-solid fa-circle-check"></i>
              </div>
              <h4
                className={`text-lg font-bold mb-2 ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                Watched Diary
              </h4>
              <p
                className={`text-sm leading-relaxed ${
                  isDark ? "text-slate-400" : "text-slate-600"
                }`}
              >
                Check off movies the moment the credits roll. Keep an aesthetic visual log of your cinema adventures.
              </p>
            </div>

            <div
              className={`rounded-2xl p-6 relative overflow-hidden group border transition ${
                isDark
                  ? "glass-panel border-slate-800 hover:border-amber-500/40"
                  : "bg-white border-slate-200 hover:border-amber-500/60 shadow-md"
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-500 text-xl mb-4 group-hover:scale-110 transition">
                <i className="fa-solid fa-heart"></i>
              </div>
              <h4
                className={`text-lg font-bold mb-2 ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                Favourite Films
              </h4>
              <p
                className={`text-sm leading-relaxed ${
                  isDark ? "text-slate-400" : "text-slate-600"
                }`}
              >
                Heart the masterpieces that defined your tastes. Instantly revisit your favorite comfort films anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Reel Preview */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-500">
              Popular Releases
            </span>
            <h3
              className={`text-2xl sm:text-3xl font-extrabold mt-1 ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              Top Picks Right Now
            </h3>
          </div>
          <Link
            to="/home"
            className="inline-flex items-center gap-2 text-sm font-semibold text-amber-500 hover:text-amber-600 transition"
          >
            Explore all movies
            <i className="fa-solid fa-arrow-right text-xs"></i>
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className={`aspect-[2/3] rounded-2xl border animate-pulse ${
                  isDark ? "bg-slate-900 border-slate-800" : "bg-slate-200 border-slate-300"
                }`}
              ></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {featured.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </section>

      {/* Call to action card */}
      {!user && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div
            className={`relative rounded-3xl overflow-hidden border p-8 sm:p-12 text-center ${
              isDark
                ? "glass-panel border-amber-500/30"
                : "bg-white border-amber-500/30 shadow-xl"
            }`}
          >
            <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="max-w-2xl mx-auto space-y-4 relative z-10">
              <h3
                className={`text-2xl sm:text-4xl font-extrabold ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                Ready to begin your personal movie collection?
              </h3>
              <p
                className={`text-sm sm:text-base ${
                  isDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                Join Zinema in seconds. Create your account and sync your favourites across all your screens.
              </p>
              <div className="pt-2">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-xl shadow-amber-500/30 transition transform hover:-translate-y-0.5"
                >
                  Create Your Free Account
                  <i className="fa-solid fa-arrow-right text-xs"></i>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default Landing;
