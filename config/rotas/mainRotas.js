import express from "express";
import filmes from "./filmesRotas.js";
import reviews from "./reviewRotas.js";

const mainRotas = (app) => {
  app.use(express.json());
  app.use(filmes);
  app.use(reviews);
};

export default mainRotas;
