// ============================================
// COMPONENTE: Item
// Ruta: src/componentes/Item.jsx
// Descripción: Representa una tarea individual.
// Permite marcarla como completada o eliminarla.
// ============================================

function Item({ tarea, onToggle, onEliminar }) {
  return (
    <div className={`item ${tarea.completada ? "item-completada" : ""}`}>
      {/* Checkbox circular para completar */}
      <div
        className="item-checkbox"
        onClick={onToggle}
        role="checkbox"
        aria-checked={tarea.completada}
        tabIndex={0}
        id={`checkbox-${tarea.id}`}
      >
        {tarea.completada ? "✓" : ""}
      </div>

      {/* Texto de la tarea */}
      <span className="item-texto">{tarea.texto}</span>

      {/* Botón de eliminar */}
      <button
        className="item-eliminar"
        onClick={onEliminar}
        title="Eliminar tarea"
        id={`eliminar-${tarea.id}`}
      >
        🗑️
      </button>
    </div>
  );
}

export default Item;
