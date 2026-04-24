import fs from "fs";
import Controller from "./controller.js";
import ReqIncorreta from "../erros/reqIncorreta.js";
import Erro404 from "../erros/erro404.js";

let reviewsJson =
  JSON.parse(fs.readFileSync("./infos/reviews.json", "utf-8")) || [];
let filmes = JSON.parse(fs.readFileSync("./infos/filmes.json", "utf-8"));

class reviews extends Controller {
  static buscaReviewId(id) {
    return reviewsJson.findIndex((review) => review.id === id);
  }
  static buscaReviewIdFilme(idFilme) {
    return reviewsJson.filter((review) => review.idFilme === idFilme);
  }

  static getReview(req, res, next) {
    console.log("RODANDO GETREVIEW");

    try {
      console.log(reviewsJson);

      res.status(200).json(reviewsJson);
    } catch (error) {
      next(error);
    }
  }
  static getReviewNome(req, res, next) {
    try {
      const name = Controller.buscaNome(req.params.nome);
      console.log(name);

      const reviewsFilme = reviews.buscaReviewIdFilme(name[0].id);
      res.status(200).json(reviewsFilme);
    } catch (error) {
      next(error);
    }
  }

  static postReviewsId(req, res, next) {
    try {
      const index = Controller.buscaFilmeId(req.params.id);

      let { review, nota } = req.body;
      const reviewFeita = {
        id: (Math.random() * 10000).toFixed(0),
        idFilme: filmes[index].id,
        nomeFilme: filmes[index].nome,
        review: review,
        nota: Number(nota).toFixed(2),
      };
      filmes[index].notaTotal =
        (Number(filmes[index].notaTotal) || 0) + Number(reviewFeita.nota);
      filmes[index].numeroDeAvaliacoes =
        (filmes[index].numeroDeAvaliacoes || 0) + 1;

      filmes[index].notaMedia = (
        filmes[index].notaTotal / filmes[index].numeroDeAvaliacoes
      ).toFixed(2);
      filmes[index].numeroDeReviews = (filmes[index].numeroDeReviews || 0) + 1;

      fs.writeFileSync("./infos/filmes.json", JSON.stringify(filmes, null, 2));

      reviewsJson.push(reviewFeita);
      fs.writeFileSync(
        "./infos/reviews.json",
        JSON.stringify(reviewsJson, null, 2),
      );
      res.status(200).send("feito!");
    } catch (erro) {
      console.log(`erro real ${erro}`);
      next(new ReqIncorreta("erro inesperado"));
    }
  }

  static deleteReview(req, res, next) {
    try {
      const index = reviews.buscaReviewId(req.params.id);
      reviewsJson.splice(index, 1);
      fs.writeFileSync(
        "./infos/reviews.json",
        JSON.stringify(reviewsJson, null, 2),
      );
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
  static putReview(req, res, next) {
    try {
      const index = reviews.buscaReviewId(req.params.id);
      let { review, nota } = req.body;
      ((reviewsJson[index].review = review), (reviewsJson[index].nota = nota));
      res.status(200).send("atualização concluida!");
    } catch (error) {
      next(ErroBase("erro inesperado"));
    }
  }
}

export default reviews;
