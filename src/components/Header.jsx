export default function Header() {
  return (
    <header>
      <div className="avatar" aria-hidden="true">
        RT
      </div>
      <h1>Mi portafolio</h1>
      <h2>Rodrigo Tamacas</h2>
      <p className="rol">Estudiante de ciberseguridad</p>
      <div className="cta">
        <a className="btn primario" href="#proyectos">
          Ver proyectos
        </a>
        <a className="btn secundario" href="#contacto">
          Contáctame
        </a>
      </div>
    </header>
  );
}
