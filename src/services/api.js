const API_URL = "http://127.0.0.1:5000"; 
// Si no funciona, prueba con localhost:
// const API_URL = "http://localhost:5000";

// Obtener mensaje del servidor
export async function getMessage() {
  try {
    const response = await fetch(`${API_URL}/`);
    const data = await response.text();
    return data;
  } catch (error) {
    console.error("Error al conectar con el backend:", error);
    return null;
  }
}

// Obtener todos los juegos
export async function getGames() {
  try {
    const response = await fetch(`${API_URL}/games`);
    return await response.json();
  } catch (error) {
    console.error("Error al obtener juegos:", error);
    return [];
  }
}

// Agregar un juego
export async function addGame(game) {
  try {
    const response = await fetch(`${API_URL}/games`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(game),
    });
    return await response.json();
  } catch (error) {
    console.error("Error al agregar juego:", error);
    return null;
  }
}

// Actualizar un juego
export async function updateGame(id, updates) {
  try {
    const response = await fetch(`${API_URL}/games/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    return await response.json();
  } catch (error) {
    console.error("Error al actualizar juego:", error);
    return null;
  }
}

// Eliminar un juego
export async function deleteGame(id) {
  try {
    const response = await fetch(`${API_URL}/games/${id}`, {
      method: "DELETE",
    });
    return await response.json();
  } catch (error) {
    console.error("Error al eliminar juego:", error);
    return null;
  }
}