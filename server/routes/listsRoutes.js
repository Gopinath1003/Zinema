const express = require("express");
const verifyToken = require("../middleware/authMiddleware");
const { getLists, toggleList } = require("../controllers/listsController");

const router = express.Router();

router.use(verifyToken);
router.get("/me", getLists);
router.post("/favorites", toggleList("favorites"));
router.post("/watchlist", toggleList("watchlist"));
router.post("/watched", toggleList("watched"));

module.exports = router;
