import express from "express";
import Controller from "./controller/controller.js";
import mainRotas from "./rotas/mainRotas.js";
import erroCentralizado from "./middleware/manejandoErros.js";
import erro404 from "./middleware/erro404.js";

const app = express();

app.use(express.json());
mainRotas(app);
app.use(erro404);
app.use(erroCentralizado);

export default app;
