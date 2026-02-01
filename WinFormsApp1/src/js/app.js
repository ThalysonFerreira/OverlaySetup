import { AppConfig } from "../js/config.js";
import { initListener } from "./listener.js";
async function initApp() {
    console.log("Iniciando aplicação...");

    await AppConfig.load();   // 🔒 BLOQUEIA até carregar config

    console.log("Config carregada:", AppConfig.data);

     console.log("Iniciando Listener...");
     initListener()
     console.log("Rodando...");
}

document.addEventListener("DOMContentLoaded", initApp);