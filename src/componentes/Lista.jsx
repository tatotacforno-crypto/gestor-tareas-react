// ============================================
// COMPONENTE: Lista
// Ruta: src/componentes/Lista.jsx
// Descripción: Recorre el arreglo de tareas
// y renderiza un componente Item por cada una.
// Si no hay tareas, muestra un mensaje vacío.
// ============================================

import Item from "./Item";

function Lista({ tareas, onToggleTarea, onEliminarTarea }) {
  // Si no hay tareas, mostrar mensaje
  if (tareas.length === 0) {
    return (
      <div className="lista-vacia">
        <span className="lista-vacia-icono">🎯</span>
        <p>¡No hay tareas todavía!</p>
        <p>Escribe algo arriba para comenzar</p>
      </div>
    );
  }

  return (
    <div className="lista">
      <div className="lista-titulo">
        📌 Mis tareas ({tareas.length})
      </div>
      {tareas.map((tarea) => (
        <Item
          key={tarea.id}
          tarea={tarea}
          onToggle={() => onToggleTarea(tarea.id)}
          onEliminar={() => onEliminarTarea(tarea.id)}
        />
      ))}
    </div>
  );
}

export default Lista;
