import ReqIncorreta from "../../erros/reqIncorreta.js";
import Controller from "../../controller/controller.js";

function verificaIdFilme(req, res, next) {
  console.log("asdkmi0sajmdioasdm");
  const index = Controller.buscaFilmeId(req.params.id);

  if (index === -1) {
    return next(new ReqIncorreta("insira um id válido"));
  } else {
    next();
  }
}

export default verificaIdFilme;
