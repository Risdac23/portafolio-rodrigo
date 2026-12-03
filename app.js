/* ==========================================================
   Portafolio de Rodrigo Tamacas - Unidad III (JavaScript)
   HTML estructura - CSS presenta - JavaScript da comportamiento
   ========================================================== */

/* ---------- 1. DATOS (arrays de objetos) ---------- */

// Ajusta el "nivel" (0 a 100) a lo que realmente dominas.
const habilidades = [
  { nombre: "HTML5", categoria: "Desarrollo web", nivel: 80 },
  { nombre: "CSS3", categoria: "Desarrollo web", nivel: 65 },
  { nombre: "Python y aplicaciones de escritorio", categoria: "Programación", nivel: 75 },
  { nombre: "Bases de datos y consultas SQL", categoria: "Bases de datos", nivel: 80 },
  { nombre: "Fundamentos de redes y ciberseguridad", categoria: "Ciberseguridad", nivel: 55 },
  { nombre: "Resolución de problemas y trabajo en equipo", categoria: "Habilidades blandas", nivel: 90 }
];

// "imagen" es opcional: si un proyecto no la tiene, la tarjeta no muestra foto.
const proyectos = [
  {
    titulo: "Tienda de videojuegos retro",
    descripcion: "Sistema para gestionar una tienda de videojuegos retro, desarrollado con Python, Tkinter y MySQL.",
    categoria: "Programación",
    tecnologias: ["Python", "Tkinter", "MySQL"],
    imagen: "imagenes/codigoproyecto.png"
  },
  {
    titulo: "Diseño de red para una clínica y una empresa",
    descripcion: "Diseño de la red de una clínica y de una empresa, aplicando fundamentos de redes.",
    categoria: "Redes",
    tecnologias: ["Redes", "Diseño de topologías"]
  },
  {
    titulo: "Proyectos de bases de datos",
    descripcion: "Modelado y consultas sobre bases de datos relacionales con SQL y MySQL.",
    categoria: "Bases de datos",
    tecnologias: ["SQL", "MySQL"],
    imagen: "imagenes/capsql.png"
  },
  {
    titulo: "Casos prácticos de ciberseguridad",
    descripcion: "Ejercicios de análisis de vulnerabilidades y buenas prácticas de protección de sistemas.",
    categoria: "Ciberseguridad",
    tecnologias: ["Análisis de vulnerabilidades", "Buenas prácticas"]
  }
];

const TODOS = "Todos";
let categoriaActiva = TODOS; // cambia cuando el usuario elige un filtro

/* ---------- 2. FUNCIONES ---------- */

// Recibe un número y DECIDE qué etiqueta y clase CSS le corresponde (condicional).
function obtenerNivel(nivel) {
  if (nivel >= 80) {
    return { texto: "Avanzado", clase: "nivel-avanzado" };
  } else if (nivel >= 60) {
    return { texto: "Intermedio", clase: "nivel-intermedio" };
  } else {
    return { texto: "Básico", clase: "nivel-basico" };
  }
}

// Recibe UNA habilidad y devuelve el <article> ya construido.
function crearTarjetaHabilidad(habilidad) {
  const nivel = obtenerNivel(habilidad.nivel);

  const article = document.createElement("article");
  article.classList.add("tarjeta", nivel.clase);

  const titulo = document.createElement("h3");
  titulo.textContent = habilidad.nombre;

  const categoria = document.createElement("span");
  categoria.classList.add("categoria");
  categoria.textContent = habilidad.categoria;

  const barra = document.createElement("div");
  barra.classList.add("barra");
  const relleno = document.createElement("div");
  relleno.classList.add("barra-relleno");
  relleno.style.width = habilidad.nivel + "%";
  barra.appendChild(relleno);

  const etiquetaNivel = document.createElement("p");
  etiquetaNivel.classList.add("nivel-texto");
  etiquetaNivel.textContent = `${nivel.texto} (${habilidad.nivel}%)`;

  article.append(titulo, categoria, barra, etiquetaNivel);
  return article;
}

// Recibe una lista de habilidades y las dibuja dentro de #lista-habilidades.
function renderHabilidades(lista) {
  const contenedor = document.querySelector("#lista-habilidades");
  contenedor.replaceChildren();

  lista.forEach((habilidad) => {
    contenedor.appendChild(crearTarjetaHabilidad(habilidad));
  });
}

// Recibe UN proyecto y devuelve el <article> ya construido.
function crearTarjetaProyecto(proyecto) {
  const article = document.createElement("article");
  article.classList.add("tarjeta");

  // Condición: solo se agrega la imagen si el proyecto la tiene.
  if (proyecto.imagen) {
    const img = document.createElement("img");
    img.src = proyecto.imagen;
    img.alt = "Captura del proyecto: " + proyecto.titulo;
    article.appendChild(img);
  }

  const titulo = document.createElement("h3");
  titulo.textContent = proyecto.titulo;

  const descripcion = document.createElement("p");
  descripcion.textContent = proyecto.descripcion;

  const etiquetas = document.createElement("ul");
  etiquetas.classList.add("etiquetas");
  proyecto.tecnologias.forEach((tec) => {
    const li = document.createElement("li");
    li.textContent = tec;
    etiquetas.appendChild(li);
  });

  article.append(titulo, descripcion, etiquetas);
  return article;
}

// Recibe la lista completa y una categoría; devuelve solo los que coinciden.
function filtrarProyectos(lista, categoria) {
  if (categoria === TODOS) {
    return lista;
  }
  return lista.filter((proyecto) => proyecto.categoria === categoria);
}

// Dibuja los proyectos recibidos y actualiza el contador.
function renderProyectos(lista) {
  const contenedor = document.querySelector("#contenedor-proyectos");
  const contador = document.getElementById("contador-proyectos");
  contenedor.replaceChildren();

  if (lista.length === 0) {
    contador.textContent = "No hay proyectos en esta categoría todavía.";
    return;
  }

  contador.textContent = `Mostrando ${lista.length} de ${proyectos.length} proyectos`;
  lista.forEach((proyecto) => {
    contenedor.appendChild(crearTarjetaProyecto(proyecto));
  });
}

// Crea los botones de filtro a partir de las categorías que existen en el array.
function renderFiltros() {
  const contenedor = document.querySelector("#filtros-proyectos");
  const categorias = [TODOS, ...new Set(proyectos.map((p) => p.categoria))];

  for (const categoria of categorias) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.textContent = categoria;
    if (categoria === categoriaActiva) {
      boton.classList.add("activo");
    }

    boton.addEventListener("click", () => {
      categoriaActiva = categoria;
      contenedor.querySelectorAll("button").forEach((b) => {
        b.classList.toggle("activo", b === boton);
      });
      renderProyectos(filtrarProyectos(proyectos, categoriaActiva));
    });

    contenedor.appendChild(boton);
  }
}

/* ---------- 3. INICIO ---------- */
renderHabilidades(habilidades);
renderFiltros();
renderProyectos(proyectos);