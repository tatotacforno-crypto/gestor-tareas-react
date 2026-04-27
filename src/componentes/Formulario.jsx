// ============================================
// COMPONENTE: Formulario
// Ruta: src/componentes/Formulario.jsx
// Descripción: Permite al usuario escribir
// una nueva tarea y agregarla a la lista.
// ============================================

import { useState } from "react";

function Formulario({ onAgregarTarea }) {
  const [texto, setTexto] = useState("");

  const manejarEnvio = (e) => {
    e.preventDefault();

    // No agregar tareas vacías
    if (texto.trim() === "") return;

    // Llamar la función que viene del padre (App)
    onAgregarTarea(texto.trim());

    // Limpiar el campo
    setTexto("");
  };

  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <div className="formulario-grupo">
        <input
          type="text"
          className="formulario-input"
          placeholder="¿Qué necesitas hacer hoy? ✨"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          id="input-nueva-tarea"
        />
        <button type="submit" className="formulario-boton" id="boton-agregar">
          ➕ Agregar
        </button>
      </div>
    </form>
  );
}

export default Formulario;
