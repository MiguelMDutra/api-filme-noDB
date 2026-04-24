import Controller from "../../controller/controller.js";
import Erro404 from "../../erros/erro404.js";

function validaNome(req, res, next) {
  const name = Controller.buscaNome(req.params.nome);
  if (name.length === 0) {
    next(new Erro404("De um nome válido"));
  } else {
    next();
  }
}

export default validaNome;
