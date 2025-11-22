import { useEffect, useState } from "react";
import { getGames, deleteGame } from "../services/api";
import { Link } from "react-router-dom";

function Home() {
  const [games, setGames] = useState([]);

  useEffect(() => {
    loadGames();
  }, []);

  async function loadGames() {
    const data = await getGames();
    setGames(data);
  }

  async function handleDelete(id) {
    await deleteGame(id);
    loadGames(); // Actualizar lista
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>🎮 Lista de Juegos</h1>

      <Link to="/add">
        <button style={{ marginBottom: "20px" }}>➕ Agregar Juego</button>
      </Link>

      {games.length === 0 ? (
        <p>No hay juegos registrados.</p>
      ) : (
        <ul>
          {games.map((game) => (
            <li key={game.id} style={{ marginBottom: "10px" }}>
              <strong>{game.title}</strong> - {game.genre} - ⭐ {game.rating}
              <br />

              <button
                onClick={() => handleDelete(game.id)}
                style={{ marginRight: "10px" }}
              >
                Eliminar
              </button>

              <Link to={`/edit/${game.id}`}>
                <button>Editar</button>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Home; 