class ErroBase extends Error {
  constructor(mensagem = "Erro na rota", status = 500) {
    super();
    this.mensagem = mensagem;
    this.status = status;
  }

  erroMsg(res) {
    res.status(this.status).send({ mensagem: this.mensagem });
  }
}

export default ErroBase;
