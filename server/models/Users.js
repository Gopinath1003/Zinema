const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    title: { type: String, required: true, trim: true },
    poster_path: { type: String, default: null },
    backdrop_path: { type: String, default: null },
    release_date: { type: String, default: "" },
    vote_average: { type: Number, default: 0 },
  },
  { _id: false },
);

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true,
        minlength: 6
    },
    favorites: { type: [movieSchema], default: [] },
    watchlist: { type: [movieSchema], default: [] },
    watched: { type: [movieSchema], default: [] },
},{
    timestamps: true
});

const User = mongoose.model("User", userSchema);

module.exports = User;
