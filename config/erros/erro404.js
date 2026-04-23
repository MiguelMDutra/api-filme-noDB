import ErroBase from "./errobase.js";

class Erro404 extends ErroBase {
  constructor(mensagem = "filme ou review não encontrado") {
    super(mensagem, 404);
  }
}

export default Erro404;
