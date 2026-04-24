import ReqIncorreta from "../../erros/reqIncorreta.js";
import reviews from "../../controller/review.js";

function verificaIdReview(req, res, next) {
  const index = reviews.buscaReviewId(req.params.id);

  if (index === -1) {
    return next(new ReqIncorreta("insira um id válido"));
  } else {
    next();
  }
}

export default verificaIdReview;
