import { useState, useEffect } from "react";
import { getPopularMovies, searchMovie } from "../services/api";
import MovieCard from "../components/MovieCard";
import { useTheme } from "../context/ThemeContext";

function Home() {
  const [popularMovies, setPopularMovies] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const { isDark } = useTheme();

  // Fetch popular movies ONCE
  useEffect(() => {
    let active = true;
    getPopularMovies()
      .then((res) => {
        if (!active) return;
        setPopularMovies(res || []);
      })
      .catch((err) => console.log(err))
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  // Debounced search only when query is active
  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      return;
    }

    const timer = setTimeout(() => {
      setLoading(true);
      searchMovie(trimmed)
        .then((res) => setSearchResults(res || []))
        .catch((err) => console.log(err))
        .finally(() => setLoading(false));
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  const handleQueryChange = (e) => {
    setQuery(e.target.value);
  };

  const handleClear = () => {
    setQuery("");
    setSearchResults([]);
  };

  const isSearching = Boolean(query.trim());
  const displayedMovies = isSearching ? searchResults : popularMovies;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Search Header Banner */}
      <div
        className={`relative rounded-3xl overflow-hidden p-8 sm:p-12 text-center border transition-colors ${
          isDark
            ? "glass-panel border-slate-800"
            : "bg-white/80 backdrop-blur-md border-slate-200 shadow-md"
        }`}
      >
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-500">
            Infinite Movie Directory
          </span>
          <h1
            className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Discover Your Next Obsession
          </h1>
          <p
            className={`text-sm sm:text-base ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            Search through millions of films, discover trending masterworks, and add them directly to your personal lists.
          </p>

          {/* Search Box */}
          <div className="pt-4 flex justify-center">
            <div className="relative w-full max-w-lg">
              <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
              <input
                type="text"
                placeholder="Search movies by title, director, keyword..."
                value={query}
                onChange={handleQueryChange}
                className={`w-full pl-11 pr-10 py-3.5 rounded-2xl border text-sm transition focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 shadow-inner ${
                  isDark
                    ? "bg-slate-950/80 border-slate-700/80 text-white placeholder-slate-400"
                    : "bg-white border-slate-300 text-slate-900 placeholder-slate-400"
                }`}
              />
              {query && (
                <button
                  onClick={handleClear}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-amber-500 text-xs p-1"
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Grid section header */}
      <div
        className={`flex items-center justify-between border-b pb-4 ${
          isDark ? "border-slate-800" : "border-slate-200"
        }`}
      >
        <div>
          <h2
            className={`text-xl sm:text-2xl font-bold flex items-center gap-2 ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            {isSearching ? (
              <>
                <i className="fa-solid fa-magnifying-glass text-amber-500 text-base"></i>
                Results for &ldquo;{query}&rdquo;
              </>
            ) : (
              <>
                <i className="fa-solid fa-fire text-amber-500 text-base"></i>
                Popular On Zinema
              </>
            )}
          </h2>
          <p className={`text-xs mt-1 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
            {displayedMovies.length} title{displayedMovies.length === 1 ? "" : "s"} shown
          </p>
        </div>
      </div>

      {/* Movies Grid */}
      {loading && isSearching ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className={`aspect-[2/3] rounded-2xl border animate-pulse ${
                isDark ? "bg-slate-900 border-slate-800" : "bg-slate-200 border-slate-300"
              }`}
            ></div>
          ))}
        </div>
      ) : displayedMovies.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {displayedMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div
          className={`py-20 text-center space-y-3 rounded-3xl border ${
            isDark ? "glass-panel border-slate-800" : "bg-white border-slate-200 shadow-sm"
          }`}
        >
          <div
            className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center text-2xl ${
              isDark ? "bg-slate-900 text-slate-400" : "bg-slate-100 text-slate-500"
            }`}
          >
            <i className="fa-solid fa-film"></i>
          </div>
          <h3 className={`text-lg font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
            No movies found
          </h3>
          <p
            className={`text-sm max-w-md mx-auto ${
              isDark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            We couldn&apos;t find any movies matching &ldquo;{query}&rdquo;. Try another search term.
          </p>
          <button
            onClick={handleClear}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-amber-500 bg-amber-500/10 hover:bg-amber-500/20 transition"
          >
            Clear Search
          </button>
        </div>
      )}
    </div>
  );
}

export default Home;
