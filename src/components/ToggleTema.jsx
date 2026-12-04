import { useState, useEffect } from "react";

function temaInicial() {
  try {
    const guardado = localStorage.getItem("tema");
    if (guardado === "dark" || guardado === "light") return guardado;
  } catch {
    /* el almacenamiento puede no estar disponible */
  }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function ToggleTema() {
  const [tema, setTema] = useState(temaInicial);

  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    try {
      localStorage.setItem("tema", tema);
    } catch {
      /* se ignora */
    }
  }, [tema]);

  const oscuro = tema === "dark";

  return (
    <button
      type="button"
      className="tema-btn"
      onClick={() => setTema(oscuro ? "light" : "dark")}
      aria-label={oscuro ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
      title={oscuro ? "Tema claro" : "Tema oscuro"}
    >
      {oscuro ? "☀️" : "🌙"}
    </button>
  );
}
