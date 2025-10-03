import LightOnModel from "../Model/LightOnModel.js";
import LightOnController from "../Controller/LightOnController.js";

const szuloDiv = document.querySelector(".jatekter");
const modell = new LightOnModel(9);
const controller = new LightOnController(modell, szuloDiv);
