const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
  movie_id: { type: Number, required: true, unique: true, index: true },
  title: { type: String, required: true },
  lead_actor: String,
  director: String,
  rating: Number   // ⭐ ADD THIS
}, { timestamps: true });

module.exports = mongoose.model("Movie", movieSchema);
