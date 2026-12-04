import { Link } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import { useMovieContext } from "../context/MovieContext";

function Favs() {
  const { favs } = useMovieContext();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b theme-border pb-4 gap-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl border theme-danger-badge flex items-center justify-center">
            <i className="fa-solid fa-heart"></i>
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold theme-text-strong">
              My Favourites
            </h1>
            <p className="text-xs sm:text-sm theme-text-muted">
              The standout movies that hold a special place in your collection.
            </p>
          </div>
        </div>
        <span className="text-xs font-semibold px-3 py-1 rounded-full border theme-surface w-fit shadow-sm">
          {favs.length} movie{favs.length === 1 ? "" : "s"}
        </span>
      </div>

      {favs && favs.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {favs.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center space-y-4 rounded-3xl border glass-panel max-w-xl mx-auto px-6 shadow-md">
          <div className="w-16 h-16 mx-auto rounded-full border theme-danger-badge flex items-center justify-center text-2xl">
            <i className="fa-regular fa-heart"></i>
          </div>
          <h3 className="text-xl font-bold theme-text-strong">
            No favourites yet
          </h3>
          <p className="text-sm leading-relaxed theme-text-muted">
            Click the heart icon on any movie card from Browse or Discover to mark it as a favourite.
          </p>
          <div className="pt-2">
            <Link
              to="/home"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold theme-btn-primary transition"
            >
              <i className="fa-solid fa-compass"></i>
              <span>Browse Movies</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Favs;
