import { useEffect } from "react";
import Header from "./components/Header.jsx";
import Nav from "./components/Nav.jsx";
import Habilidades from "./components/Habilidades.jsx";
import Proyectos from "./components/Proyectos.jsx";
import Asistente from "./components/Asistente.jsx";
import Contacto from "./components/Contacto.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  // Cada sección aparece con una animación suave al entrar en pantalla.
  useEffect(() => {
    const secciones = document.querySelectorAll("main > section");
    if (!("IntersectionObserver" in window)) return;

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observador.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    secciones.forEach((s) => {
      s.classList.add("reveal");
      observador.observe(s);
    });
    return () => observador.disconnect();
  }, []);

  return (
    <>
      <Header />
      <Nav />

      <main>
        <section id="presentacion">
          <h2>Bienvenido a mi portafolio</h2>
          <p>
            Soy estudiante de ciberseguridad, enfocado en la protección de sistemas informáticos,
            con uso de herramientas para la protección de estos mismos.
          </p>
        </section>

        <section id="sobremi">
          <h2>Sobre mí</h2>
          <p>
            Estudio ciberseguridad y me interesa proteger sistemas y aplicaciones ante amenazas
            reales, cuidando tanto la seguridad técnica como la confianza de quien los usa. Me
            gusta aprender herramientas nuevas y aplicar buenas prácticas desde el análisis de
            vulnerabilidades hasta la implementación de soluciones.
          </p>
        </section>

        <Habilidades />
        <Proyectos />
        <Asistente />
        <Contacto />
      </main>

      <Footer />
    </>
  );
}
