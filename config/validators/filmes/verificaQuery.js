import Controller from "../../controller/controller.js";
import ReqIncorreta from "../../erros/reqIncorreta.js";

function verificaQuery(req, res, next) {
  const { notaMin, notaMax, ano, genero } = req.query;
  if (
    (notaMin === undefined || (notaMin >= 0 && notaMin <= 10)) &&
    (notaMax === undefined || (notaMax >= 0 && notaMax <= 10))
  ) {
    next();
  } else {
    return next(new ReqIncorreta("Nota não é válida"));
  }
  if (ano !== undefined && ano > 0 && ano < 5000) {
    return next();
  } else if (genero !== undefined || genero.trim().length > 0) {
    const generoBuscado = Controller.buscaGenero(genero);
    console.log(generoBuscado);
    if (generoBuscado.length > 0) {
      return next();
    } else {
      return next(new ReqIncorreta("Gênero não encontrado"));
    }
  } else {
    return next(
      new ReqIncorreta("voce precisa usar um parâmetro de busca melhor"),
    );
  }
}

export default verificaQuery;
