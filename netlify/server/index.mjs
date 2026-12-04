// Netlify Server (Early Access): solo atiende /api/chat.
// Netlify sirve primero los archivos estáticos de dist/; el servidor recibe todo lo demás.
import express from "express";
import { registrarChat } from "../../server/api.js";

const app = express();
app.set("trust proxy", 1);
registrarChat(app);

app.listen(process.env.PORT || 3000);
