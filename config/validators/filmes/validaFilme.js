import ReqIncorreta from "../../erros/reqIncorreta.js";

function validaFilme(req, res, next) {
  console.log("TA RODANDOOOOOOOOOOOO");
  const { nome, diretor, ano, nota, genero } = req.body;
  if (!nome || nome.trim().length === 0) {
    return next(new ReqIncorreta("coloque um nome no filme"));
  } else if (nota === undefined || nota > 10 || nota < 0) {
    return next(new ReqIncorreta("coloque a nota entre 0 e 10"));
  } else if (ano === undefined || ano < 0 || ano > 5000) {
    return next(new ReqIncorreta("um ano válido"));
  } else if (!genero || genero.trim().length === 0) {
    return next(new ReqIncorreta("coloque o genero do filme"));
  } else {
    next();
  }
}

export default validaFilme;
