import { enlaces } from "../data.js";
import ToggleTema from "./ToggleTema.jsx";

export default function Nav() {
  return (
    <nav className="listalink" aria-label="Secciones">
      <ul>
        {enlaces.map((enlace) => (
          <li key={enlace.id}>
            <a href={`#${enlace.id}`}>{enlace.texto}</a>
          </li>
        ))}
        <li>
          <ToggleTema />
        </li>
      </ul>
    </nav>
  );
}
