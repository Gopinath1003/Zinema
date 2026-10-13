const express = require("express");

const router = express.Router();
const verifyToken = require(".././middleware/authMiddleware");


const { signup, signin, serializeUser } = require("../controllers/authController");
const User = require("../models/Users");

router.post("/signup", signup);
router.post("/register", signup);

router.post("/signin", signin);
router.post("/login", signin);

router.get("/me", verifyToken, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.status(200).json({ user: serializeUser(user) });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
