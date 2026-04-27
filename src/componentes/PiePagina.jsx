// ============================================
// COMPONENTE: PiePagina
// Ruta: src/componentes/PiePagina.jsx
// Descripción: Muestra información del pie
// de página: autor, año y tecnologías usadas.
// ============================================

function PiePagina() {
  const anioActual = new Date().getFullYear();

  return (
    <footer className="pie-pagina">
      <p>
        Hecho con ❤️ por{" "}
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Dicson Tapias
        </a>{" "}
        — {anioActual}
      </p>
      <div className="pie-pagina-tech">
        <span>⚛️ React</span>
        <span>⚡ Vite</span>
        <span>🎨 CSS</span>
      </div>
    </footer>
  );
}

export default PiePagina;
