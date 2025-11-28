const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const csv = require("csvtojson");
const Movie = require("./models/movie");
const connectDB = require("./config/db");

dotenv.config();

// Path to your cleaned CSV file
const CSV_PATH = path.join(__dirname, "data", "clean_tmdb_credits.csv");

async function seedData() {
  try {
    await connectDB();
    console.log("✅ Connected to MongoDB");
    console.log("⏳ Reading CSV:", CSV_PATH);

    // Convert CSV → JSON
    const jsonArray = await csv().fromFile(CSV_PATH);

    let count = 0;

    // Upsert every movie (no duplicates)
    for (const item of jsonArray) {
      const movieDoc = {
        movie_id: Number(item.movie_id),
        title: item.title,
        lead_actor: item.lead_actor || null,
        director: item.director || null,
        rating: item.rating ? Number(item.rating) : null   // ⭐ ADD THIS
      };


      await Movie.updateOne(
        { movie_id: movieDoc.movie_id }, // match by movie_id
        { $set: movieDoc },              // update fields
        { upsert: true }                 // insert if missing
      );

      count++;
    }

    console.log(`🎉 Done! Upserted ${count} movies into the database.`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed error:", err);
    process.exit(1);
  }
}

seedData();