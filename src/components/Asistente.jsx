import { useState, useRef, useEffect } from "react";

const SUGERENCIAS = [
  "¿Qué habilidades tiene Rodrigo?",
  "¿En qué proyectos ha trabajado?",
  "¿Cómo puedo contactarlo?",
];

export default function Asistente() {
  const [mensajes, setMensajes] = useState([
    {
      role: "assistant",
      content: "¡Hola! Soy el asistente de IA del portafolio. Pregúntame sobre las habilidades o proyectos de Rodrigo.",
    },
  ]);
  const [entrada, setEntrada] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const chatRef = useRef(null);

  // Desplaza solo el cuadro del chat (no la página) cuando hay mensajes nuevos.
  useEffect(() => {
    const chat = chatRef.current;
    if (chat && mensajes.length > 1) chat.scrollTop = chat.scrollHeight;
  }, [mensajes, cargando]);

  async function enviar(texto) {
    const pregunta = texto.trim();
    if (!pregunta || cargando) return;

    const nuevos = [...mensajes, { role: "user", content: pregunta }];
    setMensajes(nuevos);
    setEntrada("");
    setError("");
    setCargando(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nuevos }),
      });
      const datos = await res.json();
      if (!res.ok) throw new Error(datos.error ?? "Error inesperado.");
      setMensajes([...nuevos, { role: "assistant", content: datos.reply }]);
    } catch (e) {
      setError(e.message);
    } finally {
      setCargando(false);
    }
  }

  function alEnviar(e) {
    e.preventDefault();
    enviar(entrada);
  }

  return (
    <section id="asistente">
      <h2>Asistente con IA</h2>
      <p>Haz una pregunta y el asistente responderá con la información de este portafolio.</p>

      <div className="sugerencias">
        {SUGERENCIAS.map((s) => (
          <button key={s} type="button" onClick={() => enviar(s)} disabled={cargando}>
            {s}
          </button>
        ))}
      </div>

      <div className="chat" aria-live="polite" ref={chatRef}>
        {mensajes.map((m, i) => (
          <p key={i} className={`burbuja ${m.role === "user" ? "usuario" : "asistente"}`}>
            {m.content}
          </p>
        ))}
        {cargando && <p className="burbuja asistente">Escribiendo…</p>}
      </div>

      {error && <p className="error-chat" role="alert">{error}</p>}

      <form className="chat-form" onSubmit={alEnviar}>
        <input
          type="text"
          value={entrada}
          onChange={(e) => setEntrada(e.target.value)}
          placeholder="Escribe tu pregunta…"
          maxLength={500}
          aria-label="Tu pregunta"
        />
        <button type="submit" disabled={cargando || !entrada.trim()}>
          Enviar
        </button>
      </form>
    </section>
  );
}
