// ======================================================== HUD e carta náutica, no traço do jogo original
// Os ícones vêm do próprio jogo (extrair.mjs) e o papel é desenhado a partir das ilhas (papel.js). O barco aparece exatamente onde está no mar.
const desenhoDe = (n_) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9">${DESENHOS[n_] || J.icones[n_]}</svg>`;
const DESENHOS = { // os que o jogo original não tem, no mesmo traço
	mochila: "<g stroke='#5b2b23' stroke-width='.9'><path d='M8.6 5.6Q8.4 1.6 12 1.6t3.4 4' fill='none' stroke='#5b2b23' stroke-width='3'/><path d='M8.6 5.6Q8.4 1.6 12 1.6t3.4 4' fill='none' stroke='#d99a49' stroke-width='1.4'/><path d='M2.4 13.6q0-2 2.2-2v8.6q-2.2 0-2.2-2ZM21.6 13.6q0-2-2.2-2v8.6q2.2 0 2.2-2Z' fill='#c6712f'/><path d='M4.4 11.4Q4.4 4.6 12 4.6t7.6 6.8v8.4q0 2.4-2.4 2.4H6.8q-2.4 0-2.4-2.4Z' fill='#e8583a'/><path d='M4.4 11.6Q4.4 4.6 12 4.6t7.6 7q-7.6 3.4-15.2 0Z' fill='#ffcf5a'/><path d='M7.2 15.2h9.6v4.4q0 1-1 1H8.2q-1 0-1-1Z' fill='#ffdb85'/><path d='M10.4 11.4h3.2v5h-3.2Z' fill='#128594'/></g><path d='M6.6 9.4Q7.8 6.6 10.6 6.2' stroke='#fff6cb' stroke-width='1.1'/><path d='M11.2 14.2h1.6' stroke='#fff6cb' stroke-width='1.2'/>",
	neblina: "<path d='M5 7.5h11M3 11.5h17M6 15.5h15M4 19.5h11'/>", poente: "<path d='M7 15a5 5 0 0 1 10 0Z' fill='currentColor'/><path d='M2 15h2m16 0h2M12 4v3M4.9 7.9l1.6 1.6m11-0 1.6-1.6M5 19h14'/>",
	casa: "<path d='M3 11.5 12 4l9 7.5' stroke-width='2.4'/><path d='M5.6 11v9h12.8v-9L12 5.6Z' fill='currentColor' stroke='none'/><path d='M10 20v-5.4h4V20Z' fill='#0b3146' stroke='none'/>"
};
const DESENHO_DO_TEMPO = { "Tempestade": "squall", "Neblina": "neblina", "Mar agitado": "wave", "Noite estrelada": "moon", "Entardecer": "poente", "Amanhecer": "poente", "Céu limpo": "sun" };
const horaDaTela = () => { const m = floor(tempo.hora * 60); return `${String(floor(m / 60)).padStart(2, "0")}:${String(floor(m % 60 / 5) * 5).padStart(2, "0")}`; };

// ---------- onde cada coisa cai no papel
const papel = { r: 0, pronta: false, t: 0, de: 0 }, ondeNoPapel = (i) => noPapel(...NO_MAR[i]);
const PESSOA = `<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="28" fill="#08263c" stroke="#ffde8c" stroke-width="3"/><circle cx="30" cy="30" r="23" fill="#146076" stroke="#86c7ba"/><path d="M19 30h22v6q0 11-11 11T19 36Z" fill="#c98a66"/><path d="M18 35q4-3 12-1 8-2 12 1 0 14-12 14T18 35Z" fill="#fff6e4"/><circle cx="30" cy="34" r="3" fill="#e08a63"/><path d="M10 29q20 7 40 0-3-5-9-6l-2-9q-9-4-18 0l-2 9q-6 1-9 6Z" fill="#ffc648" stroke="#5b2b23" stroke-width="1.5"/><path d="M19.4 22q10.600 4 21.200 0l-.7-3.600q-10 3.600-19.800 0Z" fill="#e8583a"/></svg>`;
function euNoMapa() { // lugar e direção no mapa do mar: do barco quando ele navega, do pescador quando ele anda
	const v = viagem, R = lar.dentro ? REGIOES.find((q) => q.modelo && q.chaoAPe?.porta) : aPe.regiao; if (!aPe.ligado || !R?.modelo) { const [fx, fz] = frente(bordo.g); return { s: v.S + cos(RUMO) * bordo.x - sin(RUMO) * bordo.z, l: v.L + sin(RUMO) * bordo.x + cos(RUMO) * bordo.z, ds: cos(RUMO) * fx - sin(RUMO) * fz, dl: sin(RUMO) * fx + cos(RUMO) * fz }; }
	if (lar.dentro) { const [s, l] = casaNoMar(R); return { s, l, ds: 0, dl: 0 }; } const [s, l] = noMapaDaIlha(R, aPe.x, aPe.z), [a, b] = noMapaDaIlha(R, aPe.x + sin(aPe.giro), aPe.z + cos(aPe.giro)); return { s, l, ds: a - s, dl: b - l };
}
const podeViajar = () => viagem.etapa === "pesca" && !aPe.ligado && !bordo.fase && pescaria.e !== "puxa", porCento = (v, t) => (v / t * 100).toFixed(2) + "%";

function montaCarta() { // só na primeira vez que abre
	if (papel.pronta) return; papel.pronta = true; const desenho = adiantaPapel(Infinity); desenho.setAttribute("aria-hidden", "true"), $("rota").prepend(desenho); const lar_ = REGIOES.find((R) => R.modelo && R.chaoAPe?.porta), casa_ = papel.casa = lar_ && noPapel(...casaNoMar(lar_));
	$("rota").insertAdjacentHTML("beforeend", `<div class="nomeDoMar" aria-hidden="true" style="left:${porCento(CARTA.titulo[0], 1000)};top:${porCento(CARTA.titulo[1], 560)}"><span>Mar Aberto</span><i>${desenhoDe("wave")}</i></div>`
		+ REGIOES.map((R, i) => { const [x, y] = ondeNoPapel(i); return `<button type="button" class="ponto${i === 8 ? " fundo" : ""}" data-r="${i}" style="left:${porCento(x, 1000)};top:${porCento(y, 560)}" aria-label="${R.nome}">${i === 8 ? J.polvoDaCarta : "<i></i>"}</button>`; }).join("")
		+ (casa_ ? `<div class="lar" id="cartaCasa" style="left:${porCento(casa_[0], 1000)};top:${porCento(casa_[1], 560)}">${desenhoDe("casa")}</div>` : "") + `<div id="barquinho"><b></b><span></span></div><div id="cartaNome"></div>`); $("legVoce").innerHTML = J.barcoDaCarta, $("legCasa").innerHTML = desenhoDe("casa");
	$("rota").onclick = (e) => { const b = e.target.closest("[data-r]"); if (!b) return; const i = +b.dataset.r; if (i === papel.r && !papel.nova && podeViajar()) partePara(i); else escolheRegiao(i); };
	$("rota").onpointerover = (e) => { const b = e.target.closest("[data-r]"); nomeNaCarta(b ? +b.dataset.r : papel.r); }, $("rota").onpointerleave = () => nomeNaCarta(papel.r);
}
function nomeNaCarta(i) { const [x, y] = ondeNoPapel(i), n_ = $("cartaNome"); n_.textContent = REGIOES[i].nome, n_.style.left = porCento(limita3(x, 95, 905), 1000), n_.style.top = porCento(y + 24, 560); }
const limita3 = (v, a, b) => max(a, min(b, v));
function abreCarta() { montaCarta(), escolheRegiao(viagem.etapa === "pesca" ? regiaoAgora.id : viagem.alvo), papel.nova = true, papel.chave = "", mexeCarta(); }
function escolheRegiao(i) { // mostra a região no painel do lado; viajar é outro passo
	papel.r = i, papel.nova = false; const R = REGIOES[i], L = CARDUME[i], tem = L.filter((p) => mochila.peixes.has(p.nome)).length;
	for (const b of $("rota").querySelectorAll("[data-r]")) b.setAttribute("aria-pressed", +b.dataset.r === i); nomeNaCarta(i);
	$("ctNome").textContent = R.nome, $("ctDica").textContent = R.dica, $("ctConta").textContent = `${tem} de ${L.length}`;
	$("ctPeixes").innerHTML = [...L].sort((a, b) => a.raro - b.raro).map((p) => `<li class="${mochila.peixes.has(p.nome) ? "tem" : ""}" style="--cor:${COR_RARO[p.raro]}"><i></i><b>${p.nome}</b><small>${RARO[p.raro]}</small></li>`).join(""); papel.chave = "", mexeCarta();
}
function partePara(i) { if (!viaja(i)) return; abre(); mando.solta = true; }
function andaNaCarta(dx, dy) { // setinhas: o ponto mais próximo naquela direção
	const [x, y] = ondeNoPapel(papel.r); let bom = -1, md = 1e9; NO_MAR.forEach((_, i) => { if (i === papel.r) return; const [u, v] = ondeNoPapel(i), a = u - x, b = v - y, vai = a * dx + b * dy, lado = abs(a * dy) + abs(b * dx); if (vai < 12) return; const d = vai + lado * 1.4; if (d < md) md = d, bom = i; }); if (bom >= 0) escolheRegiao(bom);
}
function mexeCarta() { // o barco anda no papel enquanto a carta está aberta
	if (!papel.pronta || $("mapa").hidden) return; const v = viagem, eu = euNoMapa(), [x, y] = noPapel(eu.s, eu.l), b = $("barquinho"), indo = v.etapa === "navega" || v.etapa === "recolhe", emCasa = lar.dentro; b.style.left = porCento(x, 1000), b.style.top = porCento(y, 560);
	b.firstChild.hidden = emCasa, b.firstChild.style.transform = `rotate(${Math.atan2(eu.dl, eu.ds).toFixed(2)}rad)`; if (papel.casa) $("cartaCasa").classList.toggle("some", Math.hypot(x - papel.casa[0], y - papel.casa[1]) < 24);
	const longe = !aPe.ligado && longeDeTudo(), aqui = indo || longe ? -1 : regiaoAgora.id, pode = podeViajar() && !noMeio(papel.r), chave = [aqui, indo, v.alvo, pode, aPe.ligado, emCasa, bordo.fase, tempo.nome, horaDaTela(), papel.r, regiaoAgora.id].join(); if (chave === papel.chave) return; papel.chave = chave;
	b.lastChild.innerHTML = aPe.ligado ? PESSOA : J.barcoDaCarta;
	$("rota").classList.toggle("apeado", aPe.ligado); for (const q of $("rota").querySelectorAll("[data-r]")) { const i = +q.dataset.r; q.toggleAttribute("aria-current", i === aqui), q.classList.toggle("nova", !feitos.regioes.has(i)), q.classList.toggle("destino", indo && i === v.alvo); }
	$("ctTempo").hidden = emCasa, $("ctTempo").innerHTML = emCasa ? "" : `${desenhoDe(DESENHO_DO_TEMPO[tempo.nome] || "sun")}<span>${tempo.nome}</span><b>${horaDaTela()}</b>`;
	$("ctOnde").innerHTML = aPe.ligado ? `<small>Você</small><strong>${emCasa ? "Em casa" : "Na ilha"} · ${regiaoAgora.nome}</strong>` : `<small>Seu barco</small><strong>${indo ? "Rumo a " + REGIOES[v.alvo].nome : longe ? "Mar aberto, perto de " + regiaoAgora.nome : "Em " + regiaoAgora.nome}</strong>`;
	$("ctEstado").textContent = papel.r === aqui ? "Você está aqui" : feitos.regioes.has(papel.r) ? "Você já navegou por aqui" : "Você ainda não conhece", $("ctEstado").className = papel.r === aqui ? "aqui" : "";
	$("ctVai").disabled = !pode, $("ctVai").lastElementChild.textContent = !aPe.ligado && !indo && noMeio(papel.r) ? "Você está aqui" : "Navegar até aqui"; $("avisoMapa").textContent = emCasa ? "Saia de casa e entre no barco para viajar." : aPe.ligado ? "Entre no barco para viajar." : indo ? "O barco está a caminho. Mexa no leme para assumir." : pescaria.e === "puxa" ? "Termine de puxar o peixe." : !pode ? "" : "O barco vai sozinho até lá.";
}

// ---------- o letreiro de baixo. Dentro de casa ele só diz o cômodo: hora e clima ficam para a televisão
let placa = "";
function letreiro() {
	const indo = viagem.etapa !== "pesca", casa = lar.dentro, solto = !aPe.ligado && !indo && longeDeTudo(), nome = solto ? "Mar Aberto" : casa ? lar.planta.comodos[lar.comodo].nome : indo ? "Rumo a " + REGIOES[viagem.alvo].nome : regiaoAgora.nome, chave = [nome, casa || horaDaTela() + tempo.nome, aPe.ligado, bordo.fase].join("|");
	$("bPe").hidden = !aPe.ligado || casa, $("bAuto").hidden = aPe.ligado, mexeCarta(), segueAcao(); if (chave === placa) return; placa = chave;
	$("lugar").textContent = nome, $("ceu").innerHTML = desenhoDe(casa ? "casa" : DESENHO_DO_TEMPO[tempo.nome] || "sun"), $("quando").innerHTML = casa ? `<span>${lar.aqui.nome}</span>` : `<time>${horaDaTela()}</time><em></em><span>${tempo.nome}</span>`;
}
