// ============================================
// ARCHIVO PRINCIPAL: App.jsx
// Ruta: src/App.jsx
// Descripción: Componente raíz de la app.
// Aquí se maneja el estado global de las tareas
// y se conectan todos los componentes.
// ============================================

import { useState } from "react";
import "./App.css";

// Importar los 5 componentes
import Encabezado from "./componentes/Encabezado";
import Formulario from "./componentes/Formulario";
import Lista from "./componentes/Lista";
// Item se usa dentro de Lista, no se importa aquí directamente
import PiePagina from "./componentes/PiePagina";

function App() {
  // Estado principal: arreglo de tareas
  const [tareas, setTareas] = useState([]);

  // ---- FUNCIÓN: Agregar una tarea nueva ----
  const agregarTarea = (texto) => {
    const nuevaTarea = {
      id: Date.now(), // ID único basado en timestamp
      texto: texto,
      completada: false,
    };
    setTareas([nuevaTarea, ...tareas]);
  };

  // ---- FUNCIÓN: Marcar/desmarcar tarea como completada ----
  const toggleTarea = (id) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id
          ? { ...tarea, completada: !tarea.completada }
          : tarea
      )
    );
  };

  // ---- FUNCIÓN: Eliminar una tarea ----
  const eliminarTarea = (id) => {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
  };

  // Calcular contadores
  const tareasCompletadas = tareas.filter((t) => t.completada).length;

  return (
    <div className="app">
      {/* 1. Encabezado con título y contadores */}
      <Encabezado
        totalTareas={tareas.length}
        tareasCompletadas={tareasCompletadas}
      />

      {/* Contenido principal */}
      <main className="app-contenido">
        {/* 2. Formulario para agregar tareas */}
        <Formulario onAgregarTarea={agregarTarea} />

        {/* 3. Lista de tareas (contiene los Items) */}
        <Lista
          tareas={tareas}
          onToggleTarea={toggleTarea}
          onEliminarTarea={eliminarTarea}
        />
      </main>

      {/* 4. Pie de página */}
      <PiePagina />
    </div>
  );
}

export default App;
