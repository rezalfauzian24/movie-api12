const express = require("express");
const axios = require("axios");
const { searchMovieSchema } = require("../validators/movieValidator");

const router = express.Router();

router.get("/search", async (req, res, next) => {
  try {
    // VALIDASI DATA
    const { error } = searchMovieSchema.validate(req.query);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message
      });
    }

    // REQUEST KE TMDB API
    const response = await axios.get(
      "https://api.themoviedb.org/3/search/movie",
      {
        params: {
          api_key: process.env.TMDB_API_KEY,
          query: req.query.query
        }
      }
    );

    res.json({
      success: true,
      data: response.data.results
    });

  } catch (err) {
    next({
      status: err.response?.status || 500,
      message: err.response?.data?.status_message || "Gagal mengambil data film"
    });
  }
});

module.exports = router;
