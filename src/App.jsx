// App.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AddGames from "./pages/AddGames";

function App() {
  return (
    <Router>
      <Routes>
        {/* Ruta principal: lista de juegos */}
        <Route path="/" element={<Home />} />

        {/* Ruta para agregar un juego */}
        <Route path="/add" element={<AddGames />} />
      </Routes>
    </Router>
  );
}

export default App;