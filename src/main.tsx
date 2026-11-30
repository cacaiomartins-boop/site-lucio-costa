import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { cidadeDoCaminho, cidades, type CidadeKey } from "./cidades";
import "./index.css";

const root = document.getElementById("root")!;

// Páginas por cidade (/psicologo/brasilia, /psicologo/sorocaba) usam o mesmo site com o topo da cidade.
// Se o HTML já veio pré-renderizado, a cidade vem marcada nele (data-cidade); senão (modo dev) vem da URL.
const marcada = root.dataset.cidade as CidadeKey | undefined;
const cidade: CidadeKey | undefined = root.hasChildNodes()
  ? marcada && marcada in cidades
    ? marcada
    : undefined
  : cidadeDoCaminho(window.location.pathname);

const app = (
  <React.StrictMode>
    <App cidade={cidade} />
  </React.StrictMode>
);

// Em produção o HTML já vem pré-renderizado no build; aqui só "liga" os botões.
if (root.hasChildNodes()) {
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}
