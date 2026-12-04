# Portafolio de Rodrigo Tamacas (HTML + CSS + JavaScript + React)

Versión final del proyecto integrador. Evolución por unidades:

- **Unidad I-II:** estructura HTML5 semántica y estilos CSS (grid, flex, responsive).
- **Unidad III:** JavaScript (arrays de objetos, funciones, condicionales, eventos, DOM).
- **Unidad IV:** migración a **React + Vite** (componentes, props, `useState`, renderizado de listas).

## Cómo ejecutarlo

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # genera la carpeta dist para publicar
```

## Estructura

```
src/
  data.js                  # arrays de habilidades, proyectos, galería, enlaces
  App.jsx                  # composición de la página
  components/
    Header, Nav, Footer, Contacto
    Habilidades + TarjetaHabilidad
    Proyectos  + TarjetaProyecto   # filtro con useState
  styles.css               # CSS de las unidades anteriores
public/imagenes/           # coloca aquí tus imágenes (mismos nombres que antes)
```

## Qué cambió respecto a la Unidad III

| Antes (JS puro)                         | Ahora (React)                          |
| --------------------------------------- | -------------------------------------- |
| `document.createElement` + `append`     | JSX dentro de componentes              |
| `categoriaActiva` + `renderProyectos()` | `useState` y re-render automático      |
| `forEach` + `appendChild`               | `map` con `key`                        |
| Una función por tarjeta                 | Un componente por tarjeta (props)      |

## Unidad V: publicación, HTTPS e IA

**IA:** sección "Asistente con IA". El navegador llama a `/api/chat` (servidor Node), que consulta la API gratuita de Google Gemini con el contexto del portafolio (también admite Claude). La clave vive solo en el servidor (`GEMINI_API_KEY`), con límite de 10 preguntas por minuto y validación de entrada.

**Seguridad:** `helmet` (HSTS, CSP, nosniff), redirección HTTP a HTTPS en producción y HTTPS local con certificado SSL/TLS.

### Servidor local con HTTPS

```bash
cp .env.example .env     # pega tu GEMINI_API_KEY (gratis en aistudio.google.com/apikey)
npm install
npm run build
npm run cert             # crea certs/key.pem y certs/cert.pem (autofirmado)
npm start                # https://localhost:3443
```

El navegador avisará que el certificado es autofirmado; es normal en pruebas locales.

### Nube (HTTPS automático con Let's Encrypt)

1. Sube el proyecto a GitHub (`.env` y `certs/` ya están en `.gitignore`).
2. En Render: New > Blueprint, elige el repo (usa `render.yaml`) y agrega la variable `GEMINI_API_KEY`.
3. Render entrega una URL `https://...onrender.com` con certificado válido.

### Desarrollo

```bash
npm start          # terminal 1: API (HTTP en :3000 si no hay certs/)
npm run dev        # terminal 2: React con recarga en caliente
```

### Alternativa: Netlify (Netlify Server, Early Access)

Archivos usados: `netlify.toml` (compilación y cabeceras) y `netlify/server/index.mjs` (atiende solo `/api/chat`, reutilizando `server/api.js`). Netlify sirve primero `dist/` y manda al servidor todo lo demás.

1. Sube el proyecto a GitHub.
2. En netlify.com: Add new project > Import from Git, elige el repositorio.
3. Comprueba que use `npm run build` y publique `dist` (ya están en `netlify.toml`).
4. En Project configuration > Environment variables agrega `GEMINI_API_KEY`.
5. Despliega y abre la URL `https://....netlify.app` (HTTPS automático).
