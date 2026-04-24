import express from "express";
import reviews from "../controller/review.js";
//
import validaReview from "../validators/reviews/validaReview.js";
import verificaId from "../validators/filmes/verificaIdFilme.js";
import verificaIdReview from "../validators/reviews/validaIdReview.js";
import validaNome from "../validators/filmes/validaNome.js";

const reviewRouter = express.Router();

reviewRouter.get("/reviews", reviews.getReview);

reviewRouter.get("/reviews/nome/:nome", validaNome, reviews.getReviewNome);

reviewRouter.post(
  "/reviews/:id",
  validaReview,
  verificaId,
  reviews.postReviewsId,
);

reviewRouter.put("/reviews/:id", verificaIdReview, reviews.putReview);

reviewRouter.delete("/reviews/:id", verificaIdReview, reviews.deleteReview);

export default reviewRouter;
