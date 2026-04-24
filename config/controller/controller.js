import fs from "fs";
import Erro404 from "../erros/erro404.js";
import ErroBase from "../erros/errobase.js";
import ReqIncorreta from "../erros/reqIncorreta.js";
let reviewsJson =
  JSON.parse(fs.readFileSync("./infos/reviews.json", "utf-8")) || [];

let filmes = JSON.parse(fs.readFileSync("./infos/filmes.json", "utf-8"));

class Controller {
  //preguiça de mudar p index
  static buscaFilmeId(id) {
    return filmes.findIndex((filme) => filme.id == id);
  }
  static buscaNome(nome) {
    return filmes.filter((filme) => filme.nome == nome);
  }
  static buscaGenero(genero) {
    return filmes.filter((filme) => filme.genero == genero);
  }

  static listaFilmes(req, res, next) {
    try {
      res.status(200).json(filmes);
    } catch (error) {
      next(erro);
    }
  }

  static listaFilmesId(req, res, next) {
    try {
      const id = req.params.id;
      const index = Controller.buscaFilmeId(id);
      res.status(200).send(filmes[index]);
    } catch (error) {
      next(new Erro404("não achado"));
    }
  }

  static listaFilmesNome(req, res, next) {
    try {
      const nome = req.params.nome;
      const filmeNomeEncontrado = Controller.buscaNome(nome);
      console.log(filmeNomeEncontrado);

      if (filmeNomeEncontrado.length === 0) {
        res.status(404).send("Esse nome não existe no nosso arsenal.");
      } else {
        res.status(200).send(filmeNomeEncontrado);
      }
    } catch (error) {
      next(error);
    }
  }

  static listaFilmesFiltroNota(req, res, next) {
    try {
      const { notaMin, notaMax, ano } = req.query;
      let resultado = filmes;
      if (notaMin) {
        resultado = resultado.filter(
          (filme) => Number(filme.notaMedia) >= Number(notaMin),
        );
        res.status(200).send(resultado);
      } else if (notaMax) {
        resultado = resultado.filter(
          (filme) => Number(filme.notaMedia) <= Number(notaMax),
        );
        res.status(200).send(resultado);
      } else if (ano) {
        resultado = resultado.filter((filme) => filme.ano == ano);
        res.status(200).send(resultado);
      }
    } catch (error) {
      console.log(`erro ${error}`);
      next(error);
    }
  }
  static filmeTop3(req, res, next) {
    try {
      const top3 = filmes.sort((a, b) => a.notaMedia - b.notaMedia).slice(0, 3);
      res.status(200).send(top3);
    } catch (error) {
      console.log(error);
      next(Erro404("Página não encontrada"));
    }
  }

  static filmeRecomendacao(req, res, next) {
    try {
      const { genero } = req.query;
      const resultadoRecomendacao = Controller.buscaGenero(genero);
      res.status(200).send(resultadoRecomendacao);
    } catch (error) {
      next(Erro404("Página não encontrada"));
    }
  }

  static postFilme(req, res, next) {
    try {
      const { nome, diretor, ano, MednotaMedia, genero } = req.body;
      const id = (Math.random() * 10000).toFixed(0);

      const filmeAdicionado = {
        id,
        nome,
        diretor,
        ano,
        nota,
        genero,
        notaTotal: nota.toFixed(2),
        notaMedia: nota.toFixed(2),
        numeroDeAvaliacoes: 1,
        numeroDeReviews: 0,
      };
      const existe = Controller.buscaGenero(nome);
      if (existe.length > 0) {
        next(new ReqIncorreta("filme ja existe"));
      }
      filmes.push(filmeAdicionado);
      fs.writeFileSync("./infos/filmes.json", JSON.stringify(filmes));
      res.status(201).json(filmeAdicionado);
    } catch (erro) {
      next(erro);
    }
  }

  static deleteFilme(req, res, next) {
    try {
      const idFilme = req.params.id;
      const index = Controller.buscaFilmeId(idFilme);
      //sacada do chat esse filter(tava usando for antes mas tava meio...)
      reviewsJson = reviewsJson.filter((review) => review.idFilme !== idFilme);
      fs.writeFileSync(
        "./infos/reviews.json",
        JSON.stringify(reviewsJson, null, 2),
      );
      filmes.splice(index, 1);
      fs.writeFileSync("./infos/filmes.json", JSON.stringify(filmes));

      res.status(204).send();
    } catch (error) {
      console.log(`erro${error}`);

      next(error);
    }
  }
  static putFilme(req, res) {
    const index = Controller.buscaFilmeId(req.params.id);
    const id = filmes[index].id;
    const { nome, nota, diretor, ano } = req.body;
    filmes.splice(index, 1, { id, nome, nota, diretor, ano });
    res.status(200).json({ id, nome, nota, diretor, ano });
  }
}

export default Controller;
