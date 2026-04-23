import Erro404 from "../erros/erro404.js";
import ErroBase from "../erros/errobase.js";
import ReqIncorreta from "../erros/reqIncorreta.js";

function erroCentralizado(erro, req, res, next) {
  if (
    erro instanceof Erro404 ||
    erro instanceof ReqIncorreta ||
    erro instanceof ErroBase
  ) {
    erro.erroMsg(res);
  } else {
    new ErroBase("algum erro no servidor").erroMsg(res);
  }
}

export default erroCentralizado;
