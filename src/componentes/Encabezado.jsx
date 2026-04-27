// ============================================
// COMPONENTE: Encabezado
// Ruta: src/componentes/Encabezado.jsx
// Descripción: Muestra el título de la app,
// una descripción y el contador de tareas.
// ============================================

function Encabezado({ totalTareas, tareasCompletadas }) {
  return (
    <header className="encabezado">
      <span className="encabezado-icono">📋</span>
      <h1>Gestor de Tareas</h1>
      <p>Organiza tu día de forma simple y efectiva</p>

      <div className="encabezado-contador">
        <div className="contador-item">
          📝 Total: <span className="contador-numero">{totalTareas}</span>
        </div>
        <div className="contador-item">
          ✅ Hechas: <span className="contador-numero">{tareasCompletadas}</span>
        </div>
        <div className="contador-item">
          ⏳ Pendientes:{" "}
          <span className="contador-numero">
            {totalTareas - tareasCompletadas}
          </span>
        </div>
      </div>
    </header>
  );
}

export default Encabezado;
