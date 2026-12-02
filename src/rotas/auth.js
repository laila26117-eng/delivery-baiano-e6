// src/rotas/auth.js - cadastro, login e "quem sou eu"
import { Router } from "express";
import * as controller from "../controllers/authController.js";
import { autenticar } from "../middlewares/autenticar.js";
const rotas = Router();
rotas.post("/auth/cadastro", controller.cadastro);
rotas.post("/auth/login", controller.login);
rotas.get("/auth/eu", autenticar, controller.eu); // só com token
export default rotas;

const rotas = Router();

rotas.post("/auth/cadastro", controller.cadastro);
rotas.post("/auth/login", controller.login);
rotas.get("/auth/eu", autenticar, controller.eu); // só com token

export default rotas;
