import { habilidades, galeria } from "../data.js";
import TarjetaHabilidad from "./TarjetaHabilidad.jsx";

export default function Habilidades() {
  return (
    <section id="habilidades">
      <h2>Habilidades</h2>
      <p>Estas son algunas de las herramientas y áreas en las que tengo experiencia:</p>

      <div className="habilidades-grid">
        {habilidades.map((habilidad) => (
          <TarjetaHabilidad key={habilidad.nombre} habilidad={habilidad} />
        ))}
      </div>

      <div className="galeria">
        {galeria.map((img) => (
          <img
            key={img.src}
            src={img.src}
            alt={img.alt}
            title={img.titulo}
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
        ))}
      </div>
    </section>
  );
}
