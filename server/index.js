import "dotenv/config";
import express from "express";
import helmet from "helmet";
import https from "node:https";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { registrarChat } from "./api.js";

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(raiz, "dist");
const produccion = process.env.NODE_ENV === "production";

// ---------- HTTPS (SSL/TLS) ----------
// Local: certificado autofirmado en certs/. Nube: la plataforma pone el HTTPS y nos habla por HTTP.
const rutaKey = process.env.SSL_KEY ?? path.join(raiz, "certs", "key.pem");
const rutaCert = process.env.SSL_CERT ?? path.join(raiz, "certs", "cert.pem");
const conCertificado = fs.existsSync(rutaKey) && fs.existsSync(rutaCert);

const app = express();
app.set("trust proxy", 1); // necesario detrás del proxy de Render/Railway/etc.

// En producción, cualquier petición HTTP se redirige a HTTPS.
app.use((req, res, next) => {
  if (produccion && req.headers["x-forwarded-proto"] === "http") {
    return res.redirect(301, `https://${req.headers.host}${req.url}`);
  }
  next();
});

// Cabeceras de seguridad (HSTS, CSP, etc.)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:"],
        connectSrc: ["'self'"],
        upgradeInsecureRequests: conCertificado || produccion ? [] : null,
      },
    },
  })
);

// ---------- Inteligencia Artificial: asistente del portafolio (ver server/api.js) ----------
registrarChat(app);

// ---------- Sitio estático (build de React) ----------
app.use(express.static(dist));

if (conCertificado) {
  const puerto = process.env.PORT ?? 3443;
  https
    .createServer({ key: fs.readFileSync(rutaKey), cert: fs.readFileSync(rutaCert) }, app)
    .listen(puerto, () => console.log(`HTTPS listo: https://localhost:${puerto}`));
} else {
  const puerto = process.env.PORT ?? 3000;
  app.listen(puerto, () =>
    console.log(`HTTP en puerto ${puerto} (en la nube el HTTPS lo pone la plataforma)`)
  );
}
