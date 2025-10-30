import React from "react";

/**
 * Muestra las opciones del menú según el tipo de usuario.
 */
function Menu({ tipoUsuario }) {
  const opciones = {
    profesor: ["Ver notas de estudiantes", "Subir trabajos", "Chat con estudiantes"],
    estudiante: ["Ver mis notas", "Subir mis trabajos", "Chat con profesores"],
    padre: ["Ver notas del hijo/a", "Chat con profesores"],
  };

  return (
    <section className="menu">
      <h2>Menú Principal</h2>
      <p>Bienvenido(a) {tipoUsuario}</p>
      <ul>
        {opciones[tipoUsuario].map((opcion, index) => (
          <li key={index}>
            <button onClick={() => alert(`La opción "${opcion}" está en mantenimiento.`)}>
              {opcion}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Menu;