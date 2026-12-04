import { useState } from "react";
import { proyectos } from "../data.js";
import TarjetaProyecto from "./TarjetaProyecto.jsx";

const TODOS = "Todos";
const categorias = [TODOS, ...new Set(proyectos.map((p) => p.categoria))];

export default function Proyectos() {
  // Estado: categoría activa. Al cambiarla, React vuelve a renderizar la lista.
  const [categoriaActiva, setCategoriaActiva] = useState(TODOS);

  const visibles =
    categoriaActiva === TODOS
      ? proyectos
      : proyectos.filter((p) => p.categoria === categoriaActiva);

  return (
    <section id="proyectos">
      <h2>Proyectos y experiencia</h2>
      <p>Algunos de los proyectos en los que he trabajado durante mi formación:</p>

      <div className="filtros">
        {categorias.map((categoria) => (
          <button
            key={categoria}
            type="button"
            className={categoria === categoriaActiva ? "activo" : ""}
            onClick={() => setCategoriaActiva(categoria)}
          >
            {categoria}
          </button>
        ))}
      </div>

      <p>
        {visibles.length === 0
          ? "No hay proyectos en esta categoría todavía."
          : `Mostrando ${visibles.length} de ${proyectos.length} proyectos`}
      </p>

      <div className="proyectos">
        {visibles.map((proyecto) => (
          <TarjetaProyecto key={proyecto.titulo} proyecto={proyecto} />
        ))}
      </div>
    </section>
  );
}
