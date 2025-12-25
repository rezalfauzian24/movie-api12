require("dotenv").config(); // wajib agar .env terbaca
const express = require("express");
const movieRoutes = require("./routes/movie");

const app = express();
app.use(express.json());

app.use("/api/movies", movieRoutes);

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server berjalan di port ${process.env.PORT || 3000}`);
});
