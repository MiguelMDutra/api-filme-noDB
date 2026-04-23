import ErroBase from "./errobase.js";

class ReqIncorreta extends ErroBase {
  constructor(mensagem = "Requisição foi incorreta") {
    super(mensagem, 400);
  }
}

export default ReqIncorreta;
