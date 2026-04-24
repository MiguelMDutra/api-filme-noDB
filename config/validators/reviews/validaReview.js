import ReqIncorreta from "../../erros/reqIncorreta.js";

function validaReview(req, res, next) {
  const { review, nota } = req.body;
  if (nota === undefined || nota > 10 || nota < 0) {
    next(new ReqIncorreta("insira uma nota de 0 a 10"));
  } else if (review === undefined || review.trim().length === 0) {
    next(new ReqIncorreta("insira uma review válida!"));
  } else {
    next();
  }
}
export default validaReview;
