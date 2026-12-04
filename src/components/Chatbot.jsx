import { useState, useRef, useEffect } from "react";

const SALUDO = { role: "assistant", content: "¡Hola! Soy el asistente del portafolio de Rodrigo. Pregúntame por sus habilidades, proyectos o cómo contactarlo." };

export default function Chatbot() {
  const [mensajes, setMensajes] = useState([SALUDO]);
  const [texto, setTexto] = useState("");
  const [cargando, setCargando] = useState(false);
  const fin = useRef(null);

  useEffect(() => { fin.current?.scrollIntoView({ behavior: "smooth" }); }, [mensajes]);

  async function enviar(e) {
    e.preventDefault();
    const pregunta = texto.trim();
    if (!pregunta || cargando) return;

    const historial = [...mensajes, { role: "user", content: pregunta }];
    setMensajes(historial);
    setTexto("");
    setCargando(true);
    try {
      // El navegador solo habla con NUESTRO servidor; la clave de la IA vive allí.
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: historial })
      });
      const datos = await r.json();
      setMensajes([...historial, { role: "assistant", content: datos.reply || datos.error || "Sin respuesta." }]);
    } catch {
      setMensajes([...historial, { role: "assistant", content: "No pude conectar con el servidor." }]);
    } finally {
      setCargando(false);
    }
  }

  return (
    <section id="asistente">
      <h2>Asistente con IA</h2>
      <p>Resuelve dudas sobre mi perfil sin tener que recorrer toda la página.</p>
      <div className="chat" aria-live="polite">
        {mensajes.map((m, i) => <p key={i} className={`burbuja ${m.role}`}>{m.content}</p>)}
        {cargando && <p className="burbuja assistant">Escribiendo…</p>}
        <div ref={fin} />
      </div>
      <form className="chat-form" onSubmit={enviar}>
        <input value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={500} placeholder="Escribe tu pregunta…" aria-label="Pregunta para el asistente" />
        <button type="submit" disabled={cargando}>Enviar</button>
      </form>
    </section>
  );
}
