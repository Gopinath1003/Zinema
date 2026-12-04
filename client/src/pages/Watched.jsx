import { Link } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import { useMovieContext } from "../context/MovieContext";

function Watched() {
  const { watched } = useMovieContext();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b theme-border pb-4 gap-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl border theme-success-badge flex items-center justify-center">
            <i className="fa-solid fa-check"></i>
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold theme-text-strong">
              Watched Films
            </h1>
            <p className="text-xs sm:text-sm theme-text-muted">
              Your historical diary of films and completed watches.
            </p>
          </div>
        </div>
        <span className="text-xs font-semibold px-3 py-1 rounded-full border theme-surface w-fit shadow-sm">
          {watched.length} watched
        </span>
      </div>

      {watched && watched.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {watched.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center space-y-4 rounded-3xl border glass-panel max-w-xl mx-auto px-6 shadow-md">
          <div className="w-16 h-16 mx-auto rounded-full border theme-success-badge flex items-center justify-center text-2xl">
            <i className="fa-solid fa-list-check"></i>
          </div>
          <h3 className="text-xl font-bold theme-text-strong">
            No watched movies recorded
          </h3>
          <p className="text-sm leading-relaxed theme-text-muted">
            Keep track of your viewing journey by ticking off movies using the checkmark button.
          </p>
          <div className="pt-2">
            <Link
              to="/home"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold theme-btn-primary transition"
            >
              <i className="fa-solid fa-compass"></i>
              <span>Log Your First Movie</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Watched;
