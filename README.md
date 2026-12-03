# Portafolio de Rodrigo Tamacas — Proyecto integrador (Unidad IV)

Evolución del mismo sitio: **HTML** (estructura) → **CSS** (diseño responsive) → **JavaScript** (arrays, eventos, DOM) → **React + Vite + Git + despliegue + HTTPS + IA**.

## Estructura
- `src/components/` — componentes React (`Habilidades`, `Proyectos`, `Chatbot`) con props y estado.
- `src/data.js` — arrays de habilidades y proyectos (la lógica de la Unidad III).
- `server.js` — servidor Express: sirve el sitio, redirige a HTTPS y expone `/api/chat`.
- La **clave de IA vive solo en el servidor** (variable de entorno); el navegador nunca la ve.

## Ejecutar en local
```bash
npm install
cp .env.example .env        # y pon tu ANTHROPIC_API_KEY
npm run api                 # terminal 1: servidor en :3001 (carga .env con: node --env-file=.env server.js)
npm run dev                 # terminal 2: Vite en :5173 (proxy hacia /api)
```
Con Node 20+: `node --env-file=.env server.js`.

## Producción / HTTPS local
```bash
npm run build && node --env-file=.env server.js
```
HTTPS local con certificado (mkcert):
```bash
mkcert -install && mkdir certs && mkcert -key-file certs/localhost-key.pem -cert-file certs/localhost.pem localhost
SSL_KEY=certs/localhost-key.pem SSL_CERT=certs/localhost.pem node --env-file=.env server.js
```

## Despliegue en la nube (Render, con HTTPS automático)
1. Sube el repo a GitHub. 2. En Render: *New → Web Service* → conecta el repo.
3. Build: `npm install && npm run build` · Start: `npm start`.
4. Variables: `ANTHROPIC_API_KEY` y `NODE_ENV=production`.
5. Render emite el certificado TLS (Let's Encrypt) y redirige HTTP → HTTPS.

## Imágenes
Copia tu carpeta original `imagenes/` dentro de `public/imagenes/`.
