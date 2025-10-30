import React, { useState } from "react";

/**
 * Componente de formulario de inicio de sesión.
 * Valida el correo y la contraseña, y define el tipo de usuario.
 */
function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const manejarEnvio = (e) => {
    e.preventDefault();

    if (password !== "1234") {
      alert("Contraseña incorrecta.");
      return;
    }

    let tipoUsuario = "";

    if (email.includes("profesor")) tipoUsuario = "profesor";
    else if (email.includes("estudiante6")) tipoUsuario = "estudiante";
    else if (email.includes("padre")) tipoUsuario = "padre";
    else if (email.includes("estudiante")) {
      alert("Solo estudiantes de 6to grado en adelante pueden ingresar.");
      return;
    } else {
      alert("Correo no autorizado.");
      return;
    }

    alert(`Inicio de sesión exitoso como ${tipoUsuario}`);
    onLogin(tipoUsuario);
  };

  return (
    <section className="login">
      <img src="logo2.JPG" alt="Logo DME Digital" className="logo" />
      <h2>Iniciar Sesión</h2>
      <form onSubmit={manejarEnvio}>
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value.toLowerCase())}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Ingresar</button>
      </form>
    </section>
  );
}

export default Login;