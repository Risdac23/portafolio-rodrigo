import { habilidades } from "../data.js";

// Decide etiqueta y clase CSS según el nivel (misma lógica de la Unidad III).
function obtenerNivel(nivel) {
  if (nivel >= 80) return { texto: "Avanzado", clase: "nivel-avanzado" };
  if (nivel >= 60) return { texto: "Intermedio", clase: "nivel-intermedio" };
  return { texto: "Básico", clase: "nivel-basico" };
}

// Componente que recibe UNA habilidad por props.
function TarjetaHabilidad({ habilidad }) {
  const nivel = obtenerNivel(habilidad.nivel);
  return (
    <article className={`tarjeta ${nivel.clase}`}>
      <h3>{habilidad.nombre}</h3>
      <span className="categoria">{habilidad.categoria}</span>
      <div className="barra">
        <div className="barra-relleno" style={{ width: `${habilidad.nivel}%` }} />
      </div>
      <p className="nivel-texto">{nivel.texto} ({habilidad.nivel}%)</p>
    </article>
  );
}

export default function Habilidades() {
  return (
    <section id="habilidades">
      <h2>Habilidades</h2>
      <p>Estas son algunas de las herramientas y áreas en las que tengo experiencia:</p>
      <div className="habilidades-grid">
        {habilidades.map((h) => <TarjetaHabilidad key={h.nombre} habilidad={h} />)}
      </div>
    </section>
  );
}
