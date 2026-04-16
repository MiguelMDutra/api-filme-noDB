import fs from "fs";
import path from "path";

const filePath = path.resolve("../infos/reviews.json");
let reviewsJson = JSON.parse(fs.readFileSync(filePath, "utf-8"));

const filmePath = path.resolve("../infos/filmes.json");
let filmes = JSON.parse(fs.readFileSync(filmePath, "utf-8"));

class reviews {
    static buscaFilmeId(id) {
        return filmes.findIndex((filme) => filme.id === Number(id));
    }
    static buscaNome(nome) {
        return filmes.filter((filme) => filme.nome == nome);
    }

    static getReview(req, res) {
        res.status(200).json(reviewsJson)
    }

    static postReviwesId(req, res) {
        const id = req.params.id
        const { review, nota } = req.body
        const indexFilme = reviews.buscaFilmeId(id)

        if (reviews.buscaFilmeId(id) !== -1) {
            if (nota > 10 || nota < 0) {
                return res.status(400).json({ message: `${nota} não pode ser aceita no site. Só é aceito numeros de 0 a 10.` })
            }

            const reviewFeita = {
                id: reviewsJson.length + 1,
                idFilme: filmes[indexFilme].id,
                review,
                nota,
                notaTotal: filmes[indexFilme].notaTotal,
                notaMedia: filmes[indexFilme].notaMedia,
                numeroDeAvaliacoes: filmes[indexFilme].numeroDeAvaliacoes
            }

            if (nota !== undefined || review.length > 0) {
                res.status(201).json({ message: `Você postou uma review!` })
                filmes[indexFilme].notaTotal+=review.nota;
                filmes[indexFilme].numeroDeAvaliacoes++
                filmes[indexFilme].notaMedia=filmes[indexFilme].notaTotal/filmes[indexFilme].numeroDeAvaliacoes;
                reviewsJson.push(reviewFeita)
                fs.writeFileSync("../infos/reviews.json", JSON.stringify(reviewsJson));
            }
            else {
                res.status(400).json({ message: `Seu comentário não foi aceito...` })
            }
        } else {
            res.status(400).json({ message: `Filme não encontrado...` })
        }
    }
}