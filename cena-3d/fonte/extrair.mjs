// Tira do jogo atual (index.html) só o que a cena 3D precisa: o Three.js que já vem embutido nele,
// o barco, o pescador e os desenhos do horizonte. Assim a cena usa exatamente as formas e cores de hoje.
// Uso (na raiz do projeto): node --expose-internals cena-3d/fonte/extrair.mjs
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
const acorn = createRequire(import.meta.url)("internal/deps/acorn/acorn/dist/acorn");

const html = readFileSync("index.html", "utf8");
const ini = html.indexOf(">", html.indexOf('<script type="module"')) + 1;
const src = html.slice(ini, html.indexOf("</script>", ini));
const ast = acorn.parse(src, { ecmaVersion: "latest", sourceType: "module" });

// ---------- quais nomes de fora cada trecho usa (respeitando variáveis locais) ----------
function nomes(p, out) {
	if (!p) return;
	if (p.type === "Identifier") out.add(p.name);
	else if (p.type === "ObjectPattern") p.properties.forEach((q) => nomes(q.type === "RestElement" ? q.argument : q.value, out));
	else if (p.type === "ArrayPattern") p.elements.forEach((q) => nomes(q, out));
	else if (p.type === "AssignmentPattern") nomes(p.left, out);
	else if (p.type === "RestElement") nomes(p.argument, out);
}
function varsDe(n, out) { // var sobe até a função
	if (!n || typeof n.type !== "string") return;
	if (/Function/.test(n.type)) return;
	if (n.type === "VariableDeclaration" && n.kind === "var") n.declarations.forEach((d) => nomes(d.id, out));
	for (const k in n) { const v = n[k]; Array.isArray(v) ? v.forEach((x) => x && varsDe(x, out)) : v && typeof v === "object" && varsDe(v, out); }
}
function livres(no) {
	const fora = new Set();
	const tem = (esc, x) => esc.some((s) => s.has(x));
	const bloco = (corpo) => {
		const s = new Set();
		for (const n of corpo) {
			if (n.type === "VariableDeclaration") n.declarations.forEach((d) => nomes(d.id, s));
			else if ((n.type === "FunctionDeclaration" || n.type === "ClassDeclaration") && n.id) s.add(n.id.name);
		}
		return s;
	};
	const anda = (n, esc) => {
		if (!n) return;
		if (Array.isArray(n)) return n.forEach((x) => anda(x, esc));
		if (typeof n.type !== "string") return;
		switch (n.type) {
			case "Identifier": if (!tem(esc, n.name)) fora.add(n.name); return;
			case "MemberExpression": anda(n.object, esc); if (n.computed) anda(n.property, esc); return;
			case "Property": case "MethodDefinition": case "PropertyDefinition": if (n.computed) anda(n.key, esc); anda(n.value, esc); return;
			case "LabeledStatement": anda(n.body, esc); return;
			case "BreakStatement": case "ContinueStatement": case "MetaProperty": return;
			case "FunctionDeclaration": case "FunctionExpression": case "ArrowFunctionExpression": {
				const s = new Set(["arguments"]);
				if (n.id) s.add(n.id.name);
				n.params.forEach((p) => nomes(p, s));
				varsDe(n.body, s);
				anda(n.params, [...esc, s]); anda(n.body, [...esc, s]); return;
			}
			case "ClassExpression": case "ClassDeclaration": {
				const s = new Set(n.id ? [n.id.name] : []);
				anda(n.superClass, [...esc, s]); anda(n.body, [...esc, s]); return;
			}
			case "BlockStatement": case "StaticBlock": { const e = [...esc, bloco(n.body)]; n.body.forEach((x) => anda(x, e)); return; }
			case "SwitchStatement": { anda(n.discriminant, esc); const e = [...esc, bloco(n.cases.flatMap((c) => c.consequent))]; anda(n.cases, e); return; }
			case "ForStatement": case "ForInStatement": case "ForOfStatement": {
				const e = [...esc, bloco([n.init || n.left].filter(Boolean))];
				for (const k of ["init", "left", "right", "test", "update", "body"]) anda(n[k], e); return;
			}
			case "CatchClause": { const s = new Set(); nomes(n.param, s); anda(n.body, [...esc, s]); return; }
		}
		for (const k in n) if (k !== "type" && n[k] && typeof n[k] === "object") anda(n[k], esc);
	};
	anda(no, []);
	return fora;
}

// ---------- peças do topo do arquivo ----------
const pecas = [], dono = new Map();
const txt = (n) => src.slice(n.start, n.end);
for (const n of ast.body) {
	if (n.type === "VariableDeclaration") for (const d of n.declarations) {
		const ids = new Set(); nomes(d.id, ids);
		pecas.push({ n: d, ids, code: `${n.kind === "const" ? "const" : "var"} ${txt(d)};`, dec: true });
	}
	else if (n.type === "FunctionDeclaration" || n.type === "ClassDeclaration") pecas.push({ n, ids: new Set([n.id.name]), code: txt(n), dec: true });
	else if (n.type === "ExpressionStatement") pecas.push({ n, ids: new Set(), code: txt(n) });
}
pecas.forEach((p) => p.dec && p.ids.forEach((i) => dono.set(i, p)));
const raizDe = (e) => {
	while (e) {
		if (e.type === "Identifier") return e.name;
		e = e.type === "AssignmentExpression" ? e.left : e.type === "MemberExpression" ? e.object : e.type === "CallExpression" ? e.callee : null;
	}
};

const classe = (marca) => {
	const p = pecas.find((p) => p.dec && p.code.includes(marca) && /^(var [\w$]+ = )?class|^class/.test(p.code));
	if (!p) throw Error("não achei a classe " + marca);
	return [...p.ids][0];
};
const saida = {
	WebGLRenderer: classe("isWebGLRenderer = !0"), Scene: classe("isScene = !0"), Group: classe("isGroup = !0"), Mesh: classe("isMesh = !0"),
	PerspectiveCamera: classe("isPerspectiveCamera = !0"), OrthographicCamera: classe("isOrthographicCamera = !0"),
	ShaderMaterial: classe("isShaderMaterial = !0"), WebGLRenderTarget: classe("isWebGLRenderTarget = !0"),
	Texture: classe("isTexture = !0"), PlaneGeometry: classe('"PlaneGeometry"'), Color: classe("isColor = !0"),
	Vector3: "z", Matrix4: "vn", BufferGeometry: "Ar", Float32BufferAttribute: "Sr", SphereGeometry: "La", Matrix3: "pt",
	criarBarco: "V_", materialBase: "ol", contornoDoBarco: "P_", grupo: "al", bola: "G", cilindro: "fl", capsula: "pl", aro: "ml", tubo: "hl", triangulos: "gl",
	nuvemRisco: "$d", nuvemFofa: "ef", ilha: "tf", montanhas: "nf", veleiro: "rf", sorteio: "Kd", climaDoJogo: "P",
	// carta náutica e ícones do HUD
	icones: "vm", pinheiroDaCarta: "uh", casaDaCarta: "dh", farolDaCarta: "fh", arcoDaCarta: "ph", rosaDaCarta: "hh", enfeitesDaCarta: "_h", barcoDaCarta: "xh", polvoDaCarta: "Th"
};
const TROCADAS = new Set(["yl"]); // yl = "pintura" antiga, com a luz fixa; a cena usa a de pintura.js
const usa = new Set(), fila = Object.values(saida);
const poe = (p) => { if (!usa.has(p)) { usa.add(p); livres(p.n).forEach((i) => fila.push(i)); if (p.n.type === "ClassDeclaration") return; } };
const vistos = new Set(), soltos = pecas.filter((p) => !p.dec);
for (let mudou = true; mudou;) {
	mudou = false;
	while (fila.length) {
		const i = fila.pop();
		if (vistos.has(i)) continue;
		vistos.add(i);
		if (TROCADAS.has(i)) continue;
		const p = dono.get(i);
		if (p) poe(p), mudou = true;
	}
	for (const p of soltos) {
		if (usa.has(p)) continue;
		const x = p.n.expression, partes = x.type === "SequenceExpression" ? x.expressions : [x];
		if (partes.map(raizDe).some((r) => r && r !== "globalThis" && vistos.has(r) && dono.has(r))) poe(p), mudou = true;
	}
}
const code = pecas.filter((p) => usa.has(p)).map((p) => p.code).join("\n");
const faltam = [...vistos].filter((i) => !dono.has(i) && !(i in globalThis)).sort();
const pintura = readFileSync("cena-3d/fonte/pintura.js", "utf8");
const versao = /data-release="([^"]+)"/.exec(html)[1];
writeFileSync("cena-3d/gerado/jogo-atual.js", `// GERADO por fonte/extrair.mjs a partir do jogo atual (versão ${versao}). Não editar à mão.
// Inclui Three.js r175 (licença MIT, © three.js authors), o mesmo que já vem dentro do jogo.
${code}
${pintura}
export { ${Object.entries(saida).map(([a, b]) => `${b} as ${a}`).join(", ")} };
`);
writeFileSync("cena-3d/gerado/logo.txt", /<h1><img src="([^"]+)"/.exec(html)[1]); // o letreiro do jogo
console.log("peças:", usa.size, "de", pecas.length, "| tamanho:", Math.round(code.length / 1024), "KB | de fora:", faltam.join(" "));
console.log("globais do jogo citados:", [...new Set(code.match(/globalThis\.mm\w+/g))].join(" "));
