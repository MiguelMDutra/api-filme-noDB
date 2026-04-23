import express from "express";
import filmes from "./filmesRotas.js";

const mainRotas = (app) => {
  app.use(express.json());
  app.use(filmes);
};

export default mainRotas;
