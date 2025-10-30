import React, { useState, useEffect } from "react";
import Login from "./components/Login";
import Menu from "./components/Menu";
import "./App.css";

/**
 * Componente principal de la aplicación PROMEDIO.
 * Controla el flujo de inicio de sesión y la visualización del menú según el tipo de usuario.
 */
function App() {
  const [usuario, setUsuario] = useState(null);
  const [fondo, setFondo] = useState("fondo-login");

  useEffect(() => {
    document.body.className = fondo;
  }, [fondo]);

  const manejarLogin = (tipoUsuario) => {
    setUsuario(tipoUsuario);
    setFondo(`fondo-${tipoUsuario}`);
  };

  return (
    <div className="App">
      {!usuario ? (
        <Login onLogin={manejarLogin} />
      ) : (
        <Menu tipoUsuario={usuario} />
      )}
    </div>
  );
}

export default App;
