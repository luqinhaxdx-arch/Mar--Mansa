// ======================================================== guardar: a cena lembra a mochila, a hora, o clima, o barco e o lugar
// Fica só neste navegador, com um nome próprio: o save do jogo de hoje não é lido nem tocado.
// Com qualquer coisa no endereço (?h=21, ?ape...) nada é lido nem gravado, para os testes e as fotos saírem sempre iguais; ?salvar=nome usa um guardado à parte.
const GUARDA = { nome: "mare-mansa-3d" + (pedido.get("salvar") ? "-" + pedido.get("salvar") : ""), liga: location.search.length < 2 || pedido.has("salvar"), cada: 10, volta: 24, falta: 10, lugar: null };
const levados = new Map(); // conchas já pegas: "região:número" -> hora do jogo em que ele pegou
const horaTotal = () => tempo.dia * 24 + tempo.hora;
// a concha volta para a areia um dia do jogo depois de pega
function voltaAchados(R) { (R.chaoAPe.achados || []).forEach((A, i) => { const ch = R.id + ":" + i, q = levados.get(ch), falta_ = q !== undefined && horaTotal() - q < GUARDA.volta; if (!falta_) levados.delete(ch); if (A.g) falta_ ? (A.foi = true, A.g.visible = false) : poeNaAreia(A); }); }
const levouAchado = (A) => { const R = aPe.regiao, i = R.chaoAPe.achados.indexOf(A); if (i >= 0) levados.set(R.id + ":" + i, horaTotal()); guarda(); };
function ondeEsta() { // só anota o lugar quando ele está firme: nem no meio do pulo, nem atracando
	if (trocando || bordo.fase || bordo.rota || viagem.etapa !== "pesca" && viagem.etapa !== "navega") return; const S = aPe.senta, o = GUARDA.lugar = { mapa: 2, S: viagem.S, L: viagem.L, g: bordo.g, onde: lar.porao ? "porao" : lar.dentro ? "casa" : aPe.ligado ? "ilha" : "barco" }; if (aPe.ligado) o.x = S?.fx ?? aPe.x, o.z = S?.fz ?? aPe.z, o.giro = aPe.giro, o.cima = noAltoDaLoja();
}
function guarda() {
	if (!GUARDA.liga || GUARDA.apagou) return; ondeEsta(); GUARDA.falta = GUARDA.cada; const m = mochila;
	try { localStorage.setItem(GUARDA.nome, JSON.stringify({ v: 1, oficial: !VERSAO_DE_TESTE, hora: tempo.hora, dia: tempo.dia, seg: tempo.seg, barco: qual, lugar: GUARDA.lugar, peixes: [...m.peixes.values()], conchas: m.conchas, total: m.total, perfeitas: m.perfeitas, maior: m.maior && { ...m.maior, foto: undefined }, levados: [...levados], rotina: rotinaSalva(), bolsa: bolsaSalva(), bau: bau.coisas, feitos: feitosSalvos(), tesouros: tesourosSalvos(), viveiro: viveiro.map(peixeSalvo), gato: gatoSalvo(), plantas: vasosSalvos(), aquario: { nivel: aquario.nivel, sujo: aquario.sujo, peixes: aquario.peixes.map((p) => peixeSalvo(p.info)) } })); } catch { }
}
// a foto fica à parte: só é gravada quando muda
function guardaFoto(f) { if (!GUARDA.liga || GUARDA.apagou) return; try { f ? localStorage.setItem(GUARDA.nome + "-foto", f) : localStorage.removeItem(GUARDA.nome + "-foto"); } catch { } }
const guardaDeVez = (dt) => { if ((GUARDA.falta -= dt) <= 0) guarda(); };
function lembra() { // lê e confere: guardado estragado é ignorado, sem travar a abertura
	if (!GUARDA.liga) return null; try {
		const g = JSON.parse(localStorage.getItem(GUARDA.nome)?.replaceAll("Sardinha-laje", "Sardinha") ?? null), num_ = (v, a, b, p) => Number.isFinite(v) ? min(b, max(a, v)) : p; if (!g || g.v !== 1 || !VERSAO_DE_TESTE && !g.oficial) return null;
		tempo.hora = num_(g.hora, 0, 23.999, tempo.hora), tempo.dia = floor(num_(g.dia, 0, 1e6, 0)), tempo.seg = num_(g.seg, 0, 1e9, 0); mochila.total = floor(num_(g.total, 0, 1e9, 0)), mochila.perfeitas = floor(num_(g.perfeitas, 0, 1e9, 0));
		for (const c in mochila.conchas) mochila.conchas[c] = floor(num_(g.conchas?.[c], 0, 1e9, 0)); for (const p of g.peixes || []) if (typeof p?.nome === "string" && PEIXES_CONHECIDOS.has(p.nome)) mochila.peixes.set(p.nome, { ...PEIXES_CONHECIDOS.get(p.nome), kg: num_(p.kg, 0, 1e5, 0), n: floor(num_(p.n, 1, 1e9, 1)) }); for (const l of g.levados || []) if (Array.isArray(l) && Number.isFinite(l[1])) levados.set(String(l[0]), l[1]);
		{ let M = null; for (const p of mochila.peixes.values()) if (!M || p.kg > M.kg) M = { nome: p.nome, kg: p.kg, raro: p.raro, dia: 0, foto: null }; const q = g.maior; if (M && q?.nome === M.nome && abs(q.kg - M.kg) < 1e-6) { M.dia = floor(num_(q.dia, 0, 1e6, 0)); const f = localStorage.getItem(GUARDA.nome + "-foto"); if (f?.startsWith("data:image/jpeg;base64,")) M.foto = f; } mochila.maior = M; }
		lembraRotina(g.rotina), lembraBolsa(g.bolsa), lembraBau(g.bau), lembraAquario(g), lembraFeitos(g.feitos), lembraTesouros(g.tesouros), lembraGato(g.gato), lembraVasos(g.plantas); const l = g.lugar, bom = l && [l.S, l.L, l.g].every(Number.isFinite); return { barco: floor(num_(g.barco, 0, BARCOS.length - 1, 0)), lugar: bom ? l : null };
	} catch { return null; }
}
const PEIXES_CONHECIDOS = new Map(CARDUME.flat().map((p) => [p.nome, p]));
function voltaAoLugar(l) { // depois que a cena está de pé
	if (l.mapa !== 2) { const q = roda(l.S, 6240), i = Math.round(q / 520), R = REGIOES[i % 12]; l.S = R.mx + q - i * 520, l.L += R.mz; } // guardado antigo, de quando o mar era uma volta só
	viagem.S = max(-MAR.x, min(MAR.x, l.S)), viagem.L = max(-MAR.z, min(MAR.z, l.L)), bordo.g = l.g, quer.az = cam.az = bordo.g - RUMO_PESCA; if (l.onde === "barco") return; mexeRegioes(12), cena.updateMatrixWorld(true); if (!regiaoAgora.chaoAPe || ![l.x, l.z, l.giro].every(Number.isFinite)) return;
	if ((l.onde === "casa" || l.onde === "porao") && regiaoAgora.chaoAPe.porta) { desce(); l.onde === "casa" ? entraNoLar(l.x, l.z, l.giro) : (entraNoLar(), entraNoPorao(l.x, l.z, l.giro)); } else desce(l.x, l.z, l.giro, l.cima === true);
}
addEventListener("pagehide", guarda), document.addEventListener("visibilitychange", () => document.hidden && guarda());
{ let certeza = 0; const b = document.getElementById("bZera"); b.hidden = !GUARDA.liga; b.onclick = () => { if (Date.now() - certeza > 5000) { certeza = Date.now(), b.textContent = "Apagar tudo mesmo?"; setTimeout(() => { b.textContent = "Começar do zero"; }, 5000); return; } GUARDA.apagou = true; try { localStorage.removeItem(GUARDA.nome), localStorage.removeItem(GUARDA.nome + "-foto"); } catch { } location.reload(); }; }
