const Movie = require("../models/movie");

exports.searchMovies = async (req, res) => {
    const { title, minRating } = req.query;

    let filter = {};
    if (title) {
        filter.title = { $regex: title, $options: "i" };
    }
    

    const results = await Movie.find(filter).limit(10);
    res.json(results);
};
