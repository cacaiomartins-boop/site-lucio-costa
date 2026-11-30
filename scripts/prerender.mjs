// Roda depois do `vite build`: gera o HTML das páginas com o conteúdo já dentro
// (para buscadores e robôs de IA que não executam JavaScript).
// Gera a página inicial e uma página por cidade (/psicologo/brasilia, /psicologo/sorocaba).
import { build } from "vite";
import { readFile, writeFile, rm, mkdir } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const saidaSsr = path.join(raiz, "dist-ssr");

await build({
  root: raiz,
  logLevel: "warn",
  build: { ssr: "src/entry-server.tsx", outDir: saidaSsr, emptyOutDir: true },
});

const { render, cidades } = await import(pathToFileURL(path.join(saidaSsr, "entry-server.js")).href);

const arquivo = path.join(raiz, "dist", "index.html");
const modelo = await readFile(arquivo, "utf-8");
const marcador = '<div id="root"></div>';
if (!modelo.includes(marcador)) throw new Error("Marcador #root não encontrado em dist/index.html");

const BASE = "https://www.luciocostapsi.com.br";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

// Troca uma tag do <head> e avisa se não achou (para não publicar página sem título da cidade)
function trocar(html, regex, novo, nome) {
  if (!regex.test(html)) throw new Error(`Não achei no index.html: ${nome}`);
  return html.replace(regex, novo);
}

function paginaDaCidade(c) {
  const url = BASE + c.caminho + "/";
  let h = modelo;
  h = trocar(h, /<title>[^<]*<\/title>/, `<title>${esc(c.titulo)}</title>`, "title");
  h = trocar(h, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(c.descricao)}" />`, "description");
  h = trocar(h, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`, "canonical");
  h = trocar(h, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`, "og:url");
  h = trocar(h, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(c.titulo)}" />`, "og:title");
  h = trocar(h, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(c.descricao)}" />`, "og:description");
  h = trocar(h, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(c.titulo)}" />`, "twitter:title");
  h = trocar(h, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(c.descricao)}" />`, "twitter:description");
  return h;
}

// 1) Página inicial
const htmlHome = render();
await writeFile(arquivo, modelo.replace(marcador, `<div id="root">${htmlHome}</div>`));
console.log(`Pré-renderização ok: / (${htmlHome.length} caracteres de HTML).`);

// 2) Uma página por cidade
for (const [chave, c] of Object.entries(cidades)) {
  const html = render(chave);
  const pasta = path.join(raiz, "dist", ...c.caminho.split("/").filter(Boolean));
  await mkdir(pasta, { recursive: true });
  // data-cidade: o navegador usa isso para ligar (hidratar) a mesma versão que veio no HTML
  await writeFile(
    path.join(pasta, "index.html"),
    paginaDaCidade(c).replace(marcador, `<div id="root" data-cidade="${chave}">${html}</div>`),
  );
  console.log(`Pré-renderização ok: ${c.caminho} (${html.length} caracteres de HTML).`);
}

await rm(saidaSsr, { recursive: true, force: true });
