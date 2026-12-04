// Datos del portafolio (los mismos arrays de la Unidad III, ahora usados por componentes React).

export const habilidades = [
  { nombre: "HTML5", categoria: "Desarrollo web", nivel: 80 },
  { nombre: "CSS3", categoria: "Desarrollo web", nivel: 65 },
  { nombre: "Python y aplicaciones de escritorio", categoria: "Programación", nivel: 75 },
  { nombre: "Bases de datos y consultas SQL", categoria: "Bases de datos", nivel: 80 },
  { nombre: "Fundamentos de redes y ciberseguridad", categoria: "Ciberseguridad", nivel: 55 },
  { nombre: "Resolución de problemas y trabajo en equipo", categoria: "Habilidades blandas", nivel: 90 },
];

// "imagen" es opcional: si un proyecto no la tiene, la tarjeta no muestra foto.
export const proyectos = [
  {
    titulo: "Tienda de videojuegos retro",
    descripcion:
      "Sistema para gestionar una tienda de videojuegos retro, desarrollado con Python, Tkinter y MySQL.",
    categoria: "Programación",
    tecnologias: ["Python", "Tkinter", "MySQL"],
    imagen: "imagenes/codigoproyecto.png",
  },
  {
    titulo: "Diseño de red para una clínica y una empresa",
    descripcion:
      "Diseño de la red de una clínica y de una empresa, aplicando fundamentos de redes.",
    categoria: "Redes",
    tecnologias: ["Redes", "Diseño de topologías"],
  },
  {
    titulo: "Proyectos de bases de datos",
    descripcion: "Modelado y consultas sobre bases de datos relacionales con SQL y MySQL.",
    categoria: "Bases de datos",
    tecnologias: ["SQL", "MySQL"],
    imagen: "imagenes/capsql.png",
  },
  {
    titulo: "Casos prácticos de ciberseguridad",
    descripcion:
      "Ejercicios de análisis de vulnerabilidades y buenas prácticas de protección de sistemas.",
    categoria: "Ciberseguridad",
    tecnologias: ["Análisis de vulnerabilidades", "Buenas prácticas"],
  },
];

export const galeria = [
  { src: "imagenes/html-5--v1.jpg", alt: "Lenguaje de programacion HTML", titulo: "HTML5" },
  { src: "imagenes/pythoniamge.png", alt: "Lenguaje de programacion Python", titulo: "Python" },
  { src: "imagenes/css3.png", alt: "Lenguaje de programacion CSS", titulo: "CSS" },
];

export const enlaces = [
  { id: "presentacion", texto: "Presentación" },
  { id: "sobremi", texto: "Sobre mí" },
  { id: "habilidades", texto: "Habilidades" },
  { id: "proyectos", texto: "Proyectos" },
  { id: "asistente", texto: "Asistente IA" },
  { id: "contacto", texto: "Contacto" },
];

export const contacto = {
  correos: ["rodrigotamacas@gmail.com", "rjtamacas@esintec.ed.sv"],
};
