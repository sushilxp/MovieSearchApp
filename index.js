import express from "express";
import axios from "axios";
import dotenv from "dotenv";

const app = express();
const port = 3000;
dotenv.config();
const apikey = process.env.API_KEY;

app.set('view engine', 'ejs');

app.use(express.static('public'));

app.get("/", async (req, res) => {
    const query = req.query.query;
      if (!query) {
    return res.render("index", { movies: null, error: null });
  }

try {
    const response = await axios.get(`http://www.omdbapi.com/?apikey=${apikey}&s=${query}`);
    const result = response.data;
    
    if (result.Response === "True") {
      res.render("index", { movies: result.Search, error: null });
    } else {
      res.render("index", { movies: null, error: result.Error });
    }
  } catch (error) {
    console.error("Failed to make request:", error.message);
    res.render("index", { movies: null, error: error.message });
  }
   
});

app.listen(port, () => {
    console.log(`server is running on port ${port}`);
});