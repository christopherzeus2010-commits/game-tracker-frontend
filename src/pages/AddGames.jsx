import { useState } from "react";
import { addGame } from "../services/api";

function AddGames() {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [rating, setRating] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const newGame = {
      title,
      genre,
      rating: Number(rating),
    };

    await addGame(newGame);
    alert("Juego agregado con éxito!");

    window.location.href = "/"; // Volver al Home
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>➕ Agregar Juego</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Título:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Género:</label>
          <input
            type="text"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Rating (1 a 5):</label>
          <input
            type="number"
            min="1"
            max="5"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            required
          />
        </div>

        <button type="submit" style={{ marginTop: "20px" }}>
          Guardar Juego
        </button>
      </form>
    </div>
  );
}

export default addGame;