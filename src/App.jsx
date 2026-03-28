import { useState, useEffect } from "react";
import "./App.css";

const apiKey = "306fad017e723efb8eb51786e65da207";
const imgUrl = "https://image.tmdb.org/t/p/w500";
const apiUrl = "https://api.themoviedb.org/3";

function App() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("release_date.desc");

  async function fetchMovies() {
    let url;

    if (search !== "") {
      url = `${apiUrl}/search/movie?api_key=${apiKey}&query=${search}&page=${page}`;
    } else {
      url = `${apiUrl}/discover/movie?api_key=${apiKey}&sort_by=${sort}&page=${page}`;
    }

    const response = await fetch(url);
    const data = await response.json();

    setMovies(data.results);
    setTotalPages(data.total_pages);
  }

  useEffect(() => {
    fetchMovies();
  }, [page, search, sort]);

  return (
    <>
      <header>
        <h1>Movie Explorer</h1>
      </header>

      <div className="search">
        <input
          type="text"
          placeholder="Search for a movie..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              setPage(1);
            }
          }}
        />

        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPage(1);
          }}
        >
          <option value="">Sort By</option>
          <option value="release_date.desc">Release Date</option>
          <option value="vote_average.desc">Rating</option>
        </select>
      </div>

      <div id="movieContainer">
        {movies.map((movie) => (
          <div className="movie" key={movie.id}>
            <img src={imgUrl + movie.poster_path} alt={movie.title} />
            <h3>{movie.title}</h3>
            <p>Release Date: {movie.release_date}</p>
            <p>Rating: {movie.vote_average}</p>
          </div>
        ))}
      </div>

      <div className="page">
        <button onClick={() => setPage(page - 1)} disabled={page === 1}>
          Previous
        </button>

        <span>
          Page {page} of {totalPages}
        </span>

        <button onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </>
  );
}

export default App;