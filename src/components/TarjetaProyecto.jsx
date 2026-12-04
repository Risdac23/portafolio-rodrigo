export default function TarjetaProyecto({ proyecto }) {
  return (
    <article className="tarjeta">
      {proyecto.imagen && (
        <img
          src={proyecto.imagen}
          alt={`Captura del proyecto: ${proyecto.titulo}`}
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
      )}
      <h3>{proyecto.titulo}</h3>
      <p>{proyecto.descripcion}</p>
      <ul className="etiquetas">
        {proyecto.tecnologias.map((tec) => (
          <li key={tec}>{tec}</li>
        ))}
      </ul>
    </article>
  );
}
