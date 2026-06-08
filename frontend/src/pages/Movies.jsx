import React, { useEffect, useState } from "react";
import API from "../api/api";

function Movies() {
  const [movies, setMovies] = useState([]);

  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");
  const [rating, setRating] = useState("");
  const [status, setStatus] = useState("To Watch");
  const [review, setReview] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchMovies = async () => {
    try {
      const response = await API.get("/movies");
      setMovies(response.data);
    } catch (error) {
      alert("Gabim gjatë marrjes së filmave.");
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const resetForm = () => {
    setTitle("");
    setGenre("");
    setYear("");
    setRating("");
    setStatus("To Watch");
    setReview("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const movieData = {
      title,
      genre,
      year: Number(year),
      rating: rating === "" ? 0 : Number(rating),
      status,
      review,
    };

    try {
      if (editingId) {
        await API.put(`/movies/${editingId}`, movieData);
        alert("Filmi u përditësua.");
      } else {
        await API.post("/movies", movieData);
        alert("Filmi u shtua.");
      }

      resetForm();
      fetchMovies();
    } catch (error) {
      alert("Gabim gjatë ruajtjes.");
    }
  };

  const handleEdit = (movie) => {
    setEditingId(movie._id);
    setTitle(movie.title);
    setGenre(movie.genre);
    setYear(movie.year);
    setRating(movie.rating);
    setStatus(movie.status);
    setReview(movie.review || "");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Je i sigurt?")) return;

    try {
      await API.delete(`/movies/${id}`);
      fetchMovies();
    } catch (error) {
      alert("Gabim gjatë fshirjes.");
    }
  };

  const totalMovies = movies.length;

  const watchedMovies = movies.filter(
    (movie) => movie.status === "Watched"
  ).length;

  const averageRating =
    watchedMovies > 0
      ? (
          movies
            .filter((movie) => movie.status === "Watched")
            .reduce(
              (sum, movie) => sum + Number(movie.rating || 0),
              0
            ) / watchedMovies
        ).toFixed(2)
      : 0;

  return (
    <div>
      <div className="card">
        <h1>Movie Watchlist</h1>

        <div className="stats">
          <div>
            <h3>{totalMovies}</h3>
            <p>Total Movies</p>
          </div>

          <div>
            <h3>{watchedMovies}</h3>
            <p>Watched</p>
          </div>

          <div>
            <h3>{averageRating}</h3>
            <p>Average Rating</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="form-grid">
          <input
            type="text"
            placeholder="Movie title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Rating"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>To Watch</option>
            <option>Watching</option>
            <option>Watched</option>
          </select>

          <input
            type="text"
            placeholder="Review"
            value={review}
            onChange={(e) => setReview(e.target.value)}
          />

          <button type="submit">
            {editingId ? "Update Movie" : "Add Movie"}
          </button>

          {editingId && (
            <button type="button" onClick={resetForm}>
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="card">
        <h2>Lista e filmave</h2>

        {movies.length === 0 ? (
          <p>Nuk ka filma.</p>
        ) : (
          <div className="movie-grid">
            {movies.map((movie) => (
              <div className="movie-card" key={movie._id}>
                <h3>{movie.title}</h3>

                <p><strong>Genre:</strong> {movie.genre}</p>
                <p><strong>Year:</strong> {movie.year}</p>
                <p><strong>Rating:</strong> {movie.rating}</p>
                <p><strong>Status:</strong> {movie.status}</p>
                <p><strong>Review:</strong> {movie.review || "No review"}</p>

                <div className="actions">
                  <button onClick={() => handleEdit(movie)}>
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(movie._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Movies;
