const User = require("../models/Users");

const listNames = ["favorites", "watchlist", "watched"];

const cleanMovie = (movie) => ({
  id: Number(movie.id),
  title: String(movie.title || "Untitled"),
  poster_path: movie.poster_path || null,
  backdrop_path: movie.backdrop_path || null,
  release_date: movie.release_date || "",
  vote_average: Number(movie.vote_average || 0),
});

const getLists = async (req, res) => {
  const user = await User.findById(req.user.id).select("favorites watchlist watched");
  if (!user) return res.status(404).json({ message: "User not found" });
  return res.json({
    favorites: user.favorites,
    watchlist: user.watchlist,
    watched: user.watched,
  });
};

const toggleList = (listName) => async (req, res) => {
  if (!listNames.includes(listName)) return res.status(400).json({ message: "Invalid list" });
  if (!req.body.movie?.id || !req.body.movie?.title) {
    return res.status(400).json({ message: "A movie with an id and title is required." });
  }

  const user = await User.findById(req.user.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  const movie = cleanMovie(req.body.movie);
  const index = user[listName].findIndex((item) => item.id === movie.id);
  const added = index === -1;
  if (added) user[listName].push(movie);
  else user[listName].splice(index, 1);

  await user.save();
  return res.json({ added, lists: {
    favorites: user.favorites,
    watchlist: user.watchlist,
    watched: user.watched,
  } });
};

module.exports = { getLists, toggleList };
