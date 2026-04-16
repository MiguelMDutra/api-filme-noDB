import fs from "fs";
import path from "path";

const filePath = path.resolve("../infos/filmes.json");

let filmes = JSON.parse(fs.readFileSync(filePath, "utf-8"));

class Controller {
   static buscaFilmeId(id) {
  return filmes.findIndex((filme) => filme.id === Number(id));
} 
  static buscaNome(nome){
    return filmes.filter((filme)=>filme.nome==nome);
  }

  static listaFilmes(req, res) {
    res.status(200).json(filmes);
  }

  static listaFilmesId(req, res) {
    const id = req.params.id;
    const index = Controller.buscaFilmeId(id);
    res.status(200).json(filmes[index]);
}

  static listaFilmesNome(req, res){
    const nome = req.params.nome;
    const filmeNomeEncontrado = Controller.buscaNome(nome)
        //sempre vem em array
    if(!filmeNomeEncontrado.length === 0){
      res.status(404).send("Esse nome não existe no nosso arsenal.")
    } else{
      res.status(200).send(`Esse nome está no arsenal: ${filmes[filmeNomeEncontrado]}`)
    }
  }

  static postFilme(req, res) {

    const { nome, diretor, ano, nota } = req.body;
    const id=Math.random().toFixed(0)*10000000+1;

    const filmeAdicionado={
      id, 
      nome, 
      diretor, 
      ano, 
      nota, 
      notaTotal:0, 
      notaMedia:0,
      numeroDeAvaliacoes:0
    }

    if(nota!==undefined&& (nota>0&&nota<=10)){
      filmeAdicionado.numeroDeAvaliacoes++
      filmeAdicionado.notaTotal+=nota
    } else {
      filmeAdicionado.numeroDeAvaliacoes+=0
      filmeAdicionado.notaTotal+=0
    }
    if(filmeAdicionado.numeroDeAvaliacoes===0){
      filmeAdicionado.notaMedia= 0;
    } else{
      filmeAdicionado.notaMedia= filmeAdicionado.notaTotal/filmeAdicionado.numeroDeAvaliacoes;
    }
    
    if(id===Controller.buscaFilmeId(id)){
        id=Math.random().toFixed(0)*10000000+1;
    }

    filmes.push(filmeAdicionado);
    fs.writeFileSync("./filmes.json", JSON.stringify(filmes));
    res.status(201).json(filmeAdicionado);
  }
  
  static deleteFilme(req, res) {
    const id = req.params.id;
    const index = Controller.buscaFilmeId(id); //controller é a classe, por isso o nome dela(this da ruim por causa do static)
    if (index !== -1) {
      filmes.splice(index, 1);
      res.status(204).send();
    } else {
      res.status(404).json({ message: "Filme não encontrado" });
    }
  }
  static putFilme(req, res) {
    const id = req.params.id;
    const index = Controller.buscaFilmeId(id);
    if (index !== -1) {
      const { nome, diretor, ano } = req.body;
      filmes.splice(index, 1, { id: Number(id), nome, diretor, ano, nota });
        res.status(200).json({ nome, diretor, ano, nota });
    } else{
        res.status(404).json({ message: "Filme não encontrado" });
    }
  }
}

export default Controller;
