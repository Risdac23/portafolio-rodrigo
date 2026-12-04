// Decide etiqueta y clase CSS según el nivel (condicional).
function obtenerNivel(nivel) {
  if (nivel >= 80) return { texto: "Avanzado", clase: "nivel-avanzado" };
  if (nivel >= 60) return { texto: "Intermedio", clase: "nivel-intermedio" };
  return { texto: "Básico", clase: "nivel-basico" };
}

export default function TarjetaHabilidad({ habilidad }) {
  const nivel = obtenerNivel(habilidad.nivel);

  return (
    <article className={`tarjeta ${nivel.clase}`}>
      <h3>{habilidad.nombre}</h3>
      <span className="categoria">{habilidad.categoria}</span>
      <div className="barra">
        <div className="barra-relleno" style={{ width: `${habilidad.nivel}%` }} />
      </div>
      <p className="nivel-texto">
        {nivel.texto} ({habilidad.nivel}%)
      </p>
    </article>
  );
}
