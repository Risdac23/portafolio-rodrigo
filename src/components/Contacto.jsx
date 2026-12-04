import { contacto } from "../data.js";

export default function Contacto() {
  return (
    <section id="contacto">
      <h2>Contacto</h2>
      <p>Si quieres contactarme por una oportunidad o colaboración, aquí me encuentras.</p>
      <div className="botones-contacto">
        {contacto.correos.map((correo) => (
          <a key={correo} href={`mailto:${correo}`}>
            {correo}
          </a>
        ))}
      </div>
    </section>
  );
}
