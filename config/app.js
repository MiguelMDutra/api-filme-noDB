import express from "express";
import Controller from "./controller/controller.js";

const app = express();



app.use(express.json());

app.get("/filmes", Controller.listaFilmes);

app.get("/filmes/:id", Controller.listaFilmesId);

app.post("/filmes", Controller.postFilme);

app.delete("/filmes/:id", Controller.deleteFilme);

app.put("/filmes/:id", Controller.putFilme);

export default app;