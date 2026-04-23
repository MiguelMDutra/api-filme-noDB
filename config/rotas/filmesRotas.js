import express from "express";
import Controller from "../controller/controller.js";

const livroRouter = express.Router();

livroRouter.get("/filmes", Controller.listaFilmes);
livroRouter.get("/filmes/:id", Controller.listaFilmesId);
livroRouter.get("/filmes/nome/:nome", Controller.listaFilmesNome);
livroRouter.post("/filmes", Controller.postFilme);
livroRouter.delete("/filmes/:id", Controller.deleteFilme);
livroRouter.put("/filmes/:id", Controller.putFilme);

export default livroRouter;
