import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { cidades, type CidadeKey } from "./cidades";

// O script de pré-renderização lê as cidades por aqui
export { cidades };

export function render(cidade?: CidadeKey) {
  return renderToString(
    <React.StrictMode>
      <App cidade={cidade} />
    </React.StrictMode>,
  );
}
