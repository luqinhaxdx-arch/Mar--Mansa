// Junta tudo num arquivo só, que abre com dois cliques: node cena-3d/fonte/montar.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { acertaGuia } from "./proporcao.mjs";
const le = (a) => readFileSync(a, "utf8"), b64 = (a) => readFileSync(a).toString("base64");
let jogo = le("cena-3d/gerado/jogo-atual.js"), cena = ["comum", "qualidade", "luz", "texturas", "clima", "ceu", "mar", "ilhas", "arvores", "chuva", "capricho", "plantas", "costa", "deperto", "laguinho", "enseada", "tronco", "floravelas", "velaria", "enseadavelas", "regioes", "raso", "caminho", "barco", "vida", "particulas", "molhado", "rosto", "corpo", "sentar", "vara", "embarque", "tripula", "leme", "vaga", "pescaria", "pescada", "manchas", "controle", "ape", "filtro", "casa", "moveis", "larvivo", "gato", "gatoanda", "gatopose", "carinho", "gatofora", "gatomolha", "marcas", "bicho", "peixeforma", "peixes", "tubaroes", "coelho", "gaivotas", "caranguejo", "borboletas", "pombinha", "fauna", "vasos", "rotina", "cafe", "sono", "porao", "moveisporao", "aquario", "salao", "icones", "papel", "carta", "moedas", "baus", "limpeza", "frota", "computador", "trofeus", "chama", "guarda", "cena"].map((a) => le(`cena-3d/fonte/${a}.js`)).join("\n");
jogo = acertaGuia(jogo);
// os dois arquivos viram um: o do jogo fica fechado numa função e devolve só o que exporta
const saidas = [];
jogo = jogo.replace(/^export \{([^}]*)\};?$/gm, (_, l) => (saidas.push(...l.split(",").map((x) => { const [a, b] = x.trim().split(" as "); return `${b || a}: ${a}`; })), ""));
const codigo = `const J = (() => {\n${jogo}\nreturn { ${saidas.join(", ")} };\n})();\n${cena}`.replace(/<\/script/gi, "<\\/script");
const trocas = { PAYTONE: b64("fonte11/lib/paytone.woff2"), NUNITO: b64("fonte11/lib/nunito.woff2"), FRAUNCES: b64("fonte11/lib/fraunces.woff2"), LOGO: le("cena-3d/gerado/logo.txt"), CODIGO: codigo };
const html = le("cena-3d/fonte/modelo.html").replace(/\{\{(\w+)\}\}/g, (_, k) => trocas[k]);
writeFileSync("cena-3d/ABRIR-CENA-3D.html", html);
console.log("cena-3d/ABRIR-CENA-3D.html", Math.round(html.length / 1024), "KB");
