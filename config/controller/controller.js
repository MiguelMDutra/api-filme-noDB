import fs from "fs";
import Erro404 from "../erros/erro404.js";
import ErroBase from "../erros/errobase.js";
import ReqIncorreta from "../erros/reqIncorreta.js";

let filmes = JSON.parse(fs.readFileSync("./infos/filmes.json", "utf-8"));

class Controller {
  static buscaFilmeId(id) {
    return filmes.findIndex((filme) => filme.id === id);
  }
  static buscaNome(nome) {
    return filmes.filter((filme) => filme.nome == nome);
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
      if (index === -1) {
        return next(new ReqIncorreta("esse Id não existe"));
      } else {
        res.status(200).json(filmes[index]);
      }
    } catch (error) {
      next(error);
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

  static postFilme(req, res, next) {
    const { nome, diretor, ano, nota } = req.body;
    const id = (Math.random() * 10000).toFixed(0);

    const filmeAdicionado = {
      id,
      nome,
      diretor,
      ano,
      nota,
      notaTotal: 0,
      notaMedia: 0,
      numeroDeAvaliacoes: 0,
    };

    if (nome.trim().length > 0 && nota <= 10 && nota >= 0) {
      filmeAdicionado.numeroDeAvaliacoes++;
      filmeAdicionado.notaMedia = filmeAdicionado.nota;
      filmeAdicionado.notaTotal = filmeAdicionado.nota;
      filmes.push(filmeAdicionado);
      fs.writeFileSync("./infos/filmes.json", JSON.stringify(filmes));
      res.status(201).json(filmeAdicionado);
    } else {
      next(
        new ReqIncorreta(
          "algum dado está faltando(nome e nota são obrigatórios).",
        ),
      );
    }
  }

  static deleteFilme(req, res, next) {
    try {
      const id = req.params.id;
      const index = Controller.buscaFilmeId(id);
      if (index !== -1) {
        filmes.splice(index, 1);
        fs.writeFileSync("./infos/filmes.json", JSON.stringify(filmes));
        res.status(204).send();
      } else {
        next(new ErroBase("deu merda"));
      }
    } catch (error) {
      next(error);
    }
  }
  static putFilme(req, res) {
    const id = req.params.id;
    const index = Controller.buscaFilmeId(id);
    if (index !== -1) {
      const { nome, diretor, ano } = req.body;
      filmes.splice(index, 1, { id: Number(id), nome, diretor, ano, nota });
      res.status(200).json({ nome, diretor, ano, nota });
    } else {
      res.status(404).json({ message: "Filme não encontrado" });
    }
  }
}

export default Controller;
