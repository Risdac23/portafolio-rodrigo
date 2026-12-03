import { useState } from "react";
import { proyectos } from "../data.js";

const TODOS = "Todos";

function TarjetaProyecto({ proyecto }) {
  return (
    <article className="tarjeta">
      {proyecto.imagen && <img src={proyecto.imagen} alt={`Captura del proyecto: ${proyecto.titulo}`} />}
      <h3>{proyecto.titulo}</h3>
      <p>{proyecto.descripcion}</p>
      <ul className="etiquetas">
        {proyecto.tecnologias.map((t) => <li key={t}>{t}</li>)}
      </ul>
    </article>
  );
}

export default function Proyectos() {
  // Estado: la categoría activa. Al cambiar, React vuelve a dibujar la lista.
  const [categoria, setCategoria] = useState(TODOS);
  const categorias = [TODOS, ...new Set(proyectos.map((p) => p.categoria))];
  const visibles = categoria === TODOS ? proyectos : proyectos.filter((p) => p.categoria === categoria);

  return (
    <section id="proyectos">
      <h2>Proyectos y experiencia</h2>
      <p>Algunos de los proyectos en los que he trabajado durante mi formación:</p>
      <div className="filtros">
        {categorias.map((c) => (
          <button key={c} type="button" className={c === categoria ? "activo" : ""} onClick={() => setCategoria(c)}>
            {c}
          </button>
        ))}
      </div>
      <p>{visibles.length === 0 ? "No hay proyectos en esta categoría todavía." : `Mostrando ${visibles.length} de ${proyectos.length} proyectos`}</p>
      <div className="proyectos">
        {visibles.map((p) => <TarjetaProyecto key={p.titulo} proyecto={p} />)}
      </div>
    </section>
  );
}
