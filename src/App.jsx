import Habilidades from "./components/Habilidades.jsx";
import Proyectos from "./components/Proyectos.jsx";
import Chatbot from "./components/Chatbot.jsx";

export default function App() {
  return (
    <>
      <header>
        <h1>Mi portafolio</h1>
        <h2>Rodrigo Tamacas</h2>
        <p>Estudiante de ciberseguridad</p>
      </header>

      <nav className="listalink">
        <ul>
          <li><a href="#presentacion">Presentación</a></li>
          <li><a href="#sobremi">Sobre mí</a></li>
          <li><a href="#habilidades">Habilidades</a></li>
          <li><a href="#proyectos">Proyectos</a></li>
          <li><a href="#asistente">Asistente IA</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>
      </nav>

      <main>
        <section id="presentacion">
          <h2>Bienvenido a mi portafolio</h2>
          <p>Soy estudiante de ciberseguridad, enfocado en la protección de sistemas informáticos, con uso de herramientas para la protección de estos mismos.</p>
        </section>

        <section id="sobremi">
          <h2>Sobre mí</h2>
          <p>Estudio ciberseguridad y me interesa proteger sistemas y aplicaciones ante amenazas reales, cuidando tanto la seguridad técnica como la confianza de quien los usa. Me gusta aprender herramientas nuevas y aplicar buenas prácticas desde el análisis de vulnerabilidades hasta la implementación de soluciones.</p>
        </section>

        <Habilidades />
        <Proyectos />
        <Chatbot />

        <section id="contacto">
          <h2>Contacto</h2>
          <p>Si quieres contactarme por una oportunidad o colaboración, aquí me encuentras.</p>
        </section>
      </main>

      <footer className="informacionfin">
        <p>Correo: rodrigotamacas@gmail.com | rjtamacas@esintec.ed.sv</p>
      </footer>
    </>
  );
}
