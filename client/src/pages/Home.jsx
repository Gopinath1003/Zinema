import { useState, useEffect } from "react";
import { getPopularMovies, searchMovie } from "../services/api";
import MovieCard from "../components/MovieCard";

function Home() {
  const [popularMovies, setPopularMovies] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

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
      <div className="relative rounded-3xl overflow-hidden p-8 sm:p-12 text-center border glass-panel shadow-md transition-colors">
        <div className="absolute top-0 right-1/4 w-72 h-72 theme-accent-glow rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider theme-accent-text">
            Infinite Movie Directory
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight theme-text-strong">
            Discover Your Next Obsession
          </h1>
          <p className="text-sm sm:text-base theme-text-muted">
            Search through millions of films, discover trending masterworks, and add them directly to your personal lists.
          </p>

          {/* Search Box */}
          <div className="pt-4 flex justify-center">
            <div className="relative w-full max-w-lg">
              <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 theme-text-dim text-sm"></i>
              <input
                type="text"
                placeholder="Search movies by title, director, keyword..."
                value={query}
                onChange={handleQueryChange}
                className="w-full pl-11 pr-10 py-3.5 rounded-2xl border theme-input text-sm transition shadow-inner"
              />
              {query && (
                <button
                  onClick={handleClear}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 theme-text-dim theme-accent-hover text-xs p-1"
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Grid section header */}
      <div className="flex items-center justify-between border-b theme-border pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2 theme-text-strong">
            {isSearching ? (
              <>
                <i className="fa-solid fa-magnifying-glass theme-accent-text text-base"></i>
                Results for &ldquo;{query}&rdquo;
              </>
            ) : (
              <>
                <i className="fa-solid fa-fire theme-accent-text text-base"></i>
                Popular On Zinema
              </>
            )}
          </h2>
          <p className="text-xs mt-1 theme-text-muted">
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
              className="aspect-[2/3] rounded-2xl border theme-skeleton animate-pulse"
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
        <div className="py-20 text-center space-y-3 rounded-3xl border glass-panel shadow-sm">
          <div className="w-16 h-16 mx-auto rounded-full border theme-surface theme-text-muted flex items-center justify-center text-2xl">
            <i className="fa-solid fa-film"></i>
          </div>
          <h3 className="text-lg font-bold theme-text-strong">
            No movies found
          </h3>
          <p className="text-sm max-w-md mx-auto theme-text-muted">
            We couldn&apos;t find any movies matching &ldquo;{query}&rdquo;. Try another search term.
          </p>
          <button
            onClick={handleClear}
            className="px-4 py-2 rounded-xl text-xs font-semibold border theme-accent-badge transition hover:opacity-80"
          >
            Clear Search
          </button>
        </div>
      )}
    </div>
  );
}

export default Home;
