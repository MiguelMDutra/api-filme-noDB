import express from "express";
import Controller from "../controller/controller.js";
import validaFilme from "../validators/filmes/validaFilme.js";
import verificaIdFilme from "../validators/filmes/verificaIdFilme.js";
import verificaQuery from "../validators/filmes/verificaQuery.js";

const livroRouter = express.Router();

//get normal
livroRouter.get("/filmes", Controller.listaFilmes);
livroRouter.get("/filmes/:id", verificaIdFilme, Controller.listaFilmesId);
livroRouter.get("/filmes/nome/:nome", Controller.listaFilmesNome);
livroRouter.get("/filmes/top/top3", Controller.filmeTop3);
//query
livroRouter.get(
  "/filmes/busca/filtro",
  verificaQuery,
  Controller.listaFilmesFiltroNota,
);
livroRouter.get(
  "/filmes/busca/filmesGenero/recomendacao",
  verificaQuery,
  Controller.filmeRecomendacao,
);
//
livroRouter.post("/filmes", validaFilme, Controller.postFilme);
livroRouter.delete("/filmes/:id", verificaIdFilme, Controller.deleteFilme);
livroRouter.put(
  "/filmes/:id",
  verificaIdFilme,
  validaFilme,
  Controller.putFilme,
);

export default livroRouter;
