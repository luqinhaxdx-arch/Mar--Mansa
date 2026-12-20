// Maré Mansa · Amazônia: as 7 lendas (dados, condições, pistas e aparições desenhadas em código).
function mmAmzIds() {
	return ["boto", "iara", "mula", "boitata", "onca", "mapinguari", "naia"];
}
function mmAmzIs(e) {
	return mmAmzIds().includes(e);
}
// altura de cada lenda entre o horizonte (0) e a linha do barco (1): bichos da mata ficam na margem, os do rio na água
function mmAmzDy(e) {
	return e === "mula" || e === "onca" || e === "mapinguari" ? .3 : .62;
}
function mmAmzLegDefs() {
	return [
		["boto", "Boto cor-de-rosa", 30, "Ao amanhecer ou entardecer", "No Remanso do Boto, espere o sol nascer ou se pôr e escute os assobios na água.", "Ele saiu da água de chapéu branco, tirou o chapéu num cumprimento e mergulhou de volta, rindo como gente."],
		["iara", "Iara", 32, "Com o rio calmo", "Na Cachoeira do Uirapuru, espere o rio se acalmar e procure entre as pedras.", "Ela cantou meu nome sem nunca ter ouvido. Tapei um ouvido, e a cachoeira levou a voz embora."],
		["mula", "Mula sem cabeça", 28, "À noite", "No Furo do Curupira, olhe a mata da margem quando a noite cair.", "Uma mula de fogo galopou pela margem. Onde devia haver cabeça havia só chama, e ela não fez barulho nenhum ao passar."],
		["boitata", "Boitatá", 34, "Durante o temporal", "No Igarapé dos Vaga-lumes, o temporal às vezes acende uma cobra de fogo sobre a água.", "A cobra de fogo cruzou o igarapé inteira sem se apagar na chuva. Os vaga-lumes só voltaram depois que ela sumiu."],
		["onca", "Onça Lendária", 31, "De madrugada", "Na Praia das Tartarugas, entre 0h e 5h, vigie o barranco enquanto as tartaruguinhas correm para a água.", "A onça desceu até a beira, bebeu do rio e me olhou sem pressa. As pintas brilhavam como moedas ao luar."],
		["mapinguari", "Mapinguari", 26, "Durante a chuva forte", "No Igapó das Raízes, quando a chuva aperta, a mata treme com passos de gigante.", "Era alto como uma samaúma, peludo, com um olho só. Voltou para a mata devagar, sem me dar as costas."],
		["naia", "Vitória-régia", 27, "Noite sem temporal", "No Lago das Vitórias-régias, numa noite limpa, a maior flor do lago se abre para a lua.", "A flor abriu branca e ficou rosa. Por um instante vi uma moça de luz estendendo a mão para a lua."]
	].map(([e, t, n, r, i, a]) => ({
		id: e,
		name: t,
		area: n,
		when: r,
		hint: i,
		story: a,
		amazon: !0
	}));
}
// [raridade, capturas da etapa 2, relíquia, nome, cor 1, cor 2, pista 1, pista 2]
function mmAmzTu() {
	return {
		boto: [1, 5, "hat", "Chapéu branco do boto", 16052198, 15044256, "Um assobio respondeu ao meu, vindo do fundo.", "Um dorso rosado girou perto da proa."],
		iara: [2, 6, "reef", "Pedras da Iara", 3050350, 15911244, "Um canto veio de trás da cortina d'água.", "Cabelos verdes boiaram entre as pedras."],
		mula: [1, 4, "lamp", "Lanterna de brasa", 4857358, 16747050, "Cascos de ferro soaram na mata, longe da água.", "Fagulhas saltaram entre os troncos."],
		boitata: [3, 12, "rod", "Vara do Boitatá", 1912666, 16738846, "Um rastro de fogo correu por baixo da chuva.", "Dois olhos de brasa se abriram no igarapé."],
		onca: [2, 7, "flag", "Bandeira da onça", 15246890, 2759178, "Pegadas enormes marcaram a areia da praia.", "Duas manchas douradas brilharam no barranco."],
		mapinguari: [2, 7, "hull", "Casco do Mapinguari", 4862754, 10779214, "Um rugido grave fez tremer as raízes.", "Um vulto peludo, mais alto que as árvores, cruzou o igapó."],
		naia: [1, 5, "reef", "Flor de Naiá", 16248028, 15764136, "As folhas redondas do lago brilharam sozinhas.", "Um botão branco subiu da água sob a lua."]
	};
}
// rótulo e posição do círculo dourado de cada etapa (em relação ao ponto da pista)
function mmAmzSf() {
	return {
		boto: [["Assobio na água", 0, -6], ["Dorso rosado", 18, -12], ["Chapéu branco", -44, -8]],
		iara: [["Canto entre as pedras", 0, -34], ["Cabelos verdes", 16, -12], ["Cauda dourada", -36, -20]],
		mula: [["Fagulhas na mata", 0, -34], ["Marcas de casco", -30, -2], ["Crina de fogo", 30, -60]],
		boitata: [["Rastro de fogo", -20, 0], ["Olhos de brasa", 40, -8], ["Escamas de fogo", -12, -20]],
		onca: [["Pegadas na areia", -10, -2], ["Olhos no barranco", 30, -30], ["Cauda pintada", -30, -40]],
		mapinguari: [["Raízes tremendo", 0, -4], ["Vulto na mata", 0, -80], ["Olho vermelho", 0, -154]],
		naia: [["Folhas brilhando", -30, -2], ["Botão branco", 0, -18], ["Pétalas rosadas", 0, -26]]
	};
}
// páginas do Diário (folhas montadas por montar_folhas.py: 2×2 por folha)
function mmAmzEf() {
	return {
		boto: { page: "amz-a", col: 0, row: 0, tint: "#ffb3c8", stars: [[310, 22], [182, 168], [372, 196], [350, 30]] },
		iara: { page: "amz-a", col: 1, row: 0, tint: "#ffe07a", stars: [[310, 22], [70, 200], [340, 196], [230, 60]] },
		mula: { page: "amz-a", col: 0, row: 1, tint: "#ff9a3a", stars: [[290, 30], [320, 203], [220, 188], [150, 90]] },
		boitata: { page: "amz-a", col: 1, row: 1, tint: "#6fc4ff", stars: [[320, 48], [170, 98], [390, 168], [250, 140]] },
		onca: { page: "amz-b", col: 0, row: 0, tint: "#ffd36a", stars: [[290, 26], [75, 120], [200, 80], [345, 30]] },
		mapinguari: { page: "amz-b", col: 1, row: 0, tint: "#ff6a5a", stars: [[270, 12], [200, 150], [320, 190], [340, 30]] },
		naia: { page: "amz-b", col: 0, row: 1, tint: "#ffd6ea", stars: [[330, 33], [230, 168], [350, 28], [120, 120]] }
	};
}
// quando cada lenda pode aparecer (o = lugar, s = segundos, n = clima)
function mmAmzJl(o, s, n) {
	return o === 30 && n.dusk > .38 ? Kl("boto", s, 1500, 55, 5113, .72) : o === 32 && n.sea < .38 ? Kl("iara", s, 3300, 58, 6271, .68) : o === 28 && n.night > .65 ? Kl("mula", s, 2600, 40, 3389, .74) : o === 34 && n.storm > .38 && Ul(Math.floor(s / 203), 7717) < .083 ? Gl("boitata", Math.floor(s / 203), n.front - 7, 39) : o === 31 && n.hour < 5 ? Kl("onca", s, 3500, 60, 8123, .68) : o === 26 && n.storm > .38 ? Kl("mapinguari", s, 2800, 55, 9341, .7) : o === 27 && n.night > .65 && n.storm < .38 ? Kl("naia", s, 3e3, 62, 4517, .7) : void 0;
}
function mmAmzUu(e, n) {
	return e === "boto" && n.dusk <= .38 ? "Aguarde o amanhecer ou o entardecer." : e === "iara" && n.sea >= .38 ? "Espere o rio se acalmar." : e === "mula" && n.night <= .65 ? "Aguarde a noite." : e === "boitata" && n.storm <= .38 ? "Aguarde um temporal." : e === "onca" && n.hour >= 5 ? "Volte entre 0h e 5h (hora do rio)." : e === "mapinguari" && n.storm <= .38 ? "Aguarde a chuva forte." : e === "naia" && (n.night <= .65 || n.storm >= .38) ? "Aguarde uma noite sem temporal." : "";
}
// garrafas da Amazônia (Benedita desce o rio atrás da luz)
function mmAmzBottles() {
	return [
		{ t: "O rio que parece mar", place: "Boca do Rio-Mar", amazon: !0, p: ["Uma noite, o fio verde da aurora escorreu do céu para o sul, como tinta num copo d'água. Peguei o barco e fui atrás. Ele terminou na boca de um rio tão largo que o povo daqui chama de Rio-Mar.", "Na primeira tarde, um golfinho cor-de-rosa assobiou ao lado do barco. Dizem que é o Boto, e que ao entardecer ele sai da água de chapéu branco. Riram quando perguntei se era verdade. Ninguém disse que não."] },
		{ t: "O canto da cachoeira", place: "Cachoeira do Uirapuru", amazon: !0, p: ["Na Cachoeira do Uirapuru o rio acalma de repente, e então vem um canto bonito demais para ser de passarinho.", "Um pescador velho me ensinou: quando a Iara canta, tape um ouvido e reme com o outro atento. Ela não quer mal a ninguém, só quer companhia no fundo do rio. Eu remei. Mas confesso que olhei para trás."] },
		{ t: "Cascos na mata", place: "Furo do Curupira", amazon: !0, p: ["No Furo do Curupira a mata fica tão perto que dá para tocar os galhos do barco. À noite, ouvi cascos de ferro galopando onde não existe estrada.", "Vi fagulhas pulando entre os troncos e, no meio delas, uma mula sem cabeça, com fogo no lugar do pescoço. Passou correndo pela margem e nem olhou para mim. Acho que também tinha pressa de chegar em algum lugar."] },
		{ t: "A cobra de fogo", place: "Igarapé dos Vaga-lumes", amazon: !0, p: ["Caiu um temporal no Igarapé dos Vaga-lumes. Os bichinhos de luz se esconderam e, no lugar deles, acendeu uma cobra inteira de fogo azul, comprida como o igarapé.", "É o Boitatá, guardião da mata. Dizem que ele protege a floresta de quem quer queimá-la. Fiquei quietinha, com a lanterna apagada. Ele passou por cima da chuva e não se apagou."] },
		{ t: "Pegadas na praia", place: "Praia das Tartarugas", amazon: !0, p: ["Na Praia das Tartarugas as tartaruguinhas nascem de madrugada e correm para a água. Fui ver. E vi também as pegadas, grandes como pratos, marcadas na areia.", "No barranco estava a onça mais bonita do mundo, com pintas que brilhavam como moedas. Ela só olhou. Não tocou em nenhuma tartaruguinha. Acho que estava fazendo a mesma coisa que eu: cuidando."] },
		{ t: "O gigante da chuva", place: "Igapó das Raízes", amazon: !0, p: ["No Igapó das Raízes a floresta mora dentro do rio. Choveu três dias. No terceiro, as raízes tremeram com um rugido tão grave que senti no peito.", "Entre as árvores apareceu o Mapinguari, alto como uma samaúma, peludo, com um olho só. Os mais velhos dizem que ele espanta quem derruba a mata. Eu só pescava. Ele me deixou em paz."] },
		{ t: "A estrela das águas", place: "Lago das Vitórias-régias", amazon: !0, p: ["Contam que Naiá, uma moça que amava a lua, se debruçou no lago para tocá-la e foi levada pelas águas. Com pena, a lua a transformou numa estrela das águas: a vitória-régia.", "Numa noite limpa, vi a maior flor do lago abrir branca e virar rosa. Entendi o fio de luz que me trouxe até aqui: o farol, a aurora, a lua no lago. Tudo é luz guiando quem está no escuro. Boa pesca, pescador de chapéu amarelo."] }
	];
}
// ---------------------------------------------------------------- desenho
function mmAmzLeg(e, t, n) {
	if (n.step < 4) return mmAmzClue(e, t, n);
	let { Y: i, H: a, w: o, h: s, budget: B } = t, { id: c, age: u, duration: d } = n, f = Math.min(o / 1280, s / 785), p = Math.max(0, Math.min(1, u / d)), w = a + (i - a) * .62, g = a + (i - a) * .3, K = f * 1.3;
	e.save(), e.globalAlpha = n.strength, e.lineCap = "round", e.lineJoin = "round";
	if (c === "boto") nm(e, o * (1.02 - 1.04 * p), w, K, () => mmAmzBoto(e, u, B));
	else if (c === "iara") nm(e, o * .79, w, K, () => mmAmzIara(e, u, B));
	else if (c === "mula") nm(e, o * (-.06 + 1.12 * p), g, K, () => mmAmzMula(e, u, B));
	else if (c === "boitata") nm(e, o * (1.12 - 1.3 * p), w, K, () => mmAmzBoitata(e, u, B, 1));
	else if (c === "onca") nm(e, o * .78, g, K, () => mmAmzOnca(e, u, B, 1));
	else if (c === "mapinguari") nm(e, o * .8, g + 70 * f * (1 - n.strength), f * .82, () => mmAmzMapinguari(e, u, B, 1));
	else if (c === "naia") nm(e, o * .78, w, K, () => mmAmzNaia(e, u, B, Math.min(1, u / 9)));
	e.restore();
}
function mmAmzClue(e, t, n) {
	let { Y: i, H: a, w: o, h: s, budget: B } = t, { id: c, step: l, age: u } = n, f = Math.min(o / 1280, s / 785), w = a + (i - a) * mmAmzDy(c), bk = 0, S = Math.sin;
	e.save(), e.globalAlpha = n.strength, e.lineCap = "round", e.lineJoin = "round", nm(e, .76 * o, w, f, () => {
		let A = e.globalAlpha, ring = (x, y, r, col) => {
			for (let k = 0; k < 3; k++) {
				let q = (u * .55 + k / 3) % 1;
				e.globalAlpha = A * (1 - q) * .8, e.beginPath(), e.ellipse(x, y, r * .3 + r * q, 2 + r * .16 * q, 0, 0, 6.3), e.strokeStyle = col, e.lineWidth = 2, e.stroke();
			}
			e.globalAlpha = A;
		};
		if (c === "boto") {
			ring(0, 2, 50, "#ffd3de");
			for (let k = 0; k < 6; k++) J(e, "#ffe6ee", -6 + k * 3 + 4 * S(u * 3 + k), -2 - (u * 18 + k * 9) % 26, 1.7, 1.7);
			l > 1 && (rm(e, 18, -8, 42, "#ff9fb890"), e.save(), e.translate(18, 2 + 3 * S(u * 1.6)), Z(e, "#d9808f", "M-30 2Q-6 -22 28 2Z"), Z(e, "#f2b5bf", "M-24 -1Q-4 -17 18 -4Q-4 -12 -24 -1Z"), Y(e, "#b55d6c", -4, -15, 4, -20, 10, -12), e.restore());
			l > 2 && (rm(e, -44, -6, 30, "#ffffffa0"), e.save(), e.translate(-44, -2 + 2 * S(u * 1.3)), e.rotate(.08 * S(u)), J(e, "#f4efe6", 0, 0, 17, 4), Z(e, "#fbf8f0", "M-9 -1Q-9 -15 0 -15Q9 -15 9 -1Z"), X(e, "#2a2420", -9, -5, 18, 3), e.restore());
		} else if (c === "iara") {
			l > 1 && (J(e, "#24302a", 8, 4, 46, 9), Z(e, "#3a4a40", "M-30 4Q-20 -14 6 -15Q34 -14 44 4Z"));
			for (let k = 0; k < 4; k++) {
				let q = (u * .22 + k * .25) % 1, x = -12 + k * 10 + 12 * S(u + k * 2), y = -14 - q * 60;
				e.globalAlpha = A * Math.sin(q * Math.PI), J(e, "#ffe07a", x, y, 3.2, 2.4, -.4), Jd(e, "#ffe07a", 1.4, x + 2.8, y, x + 2.8, y - 10), k % 2 && Jd(e, "#ffe07a", 1.4, x + 2.8, y - 10, x + 7, y - 7);
			}
			e.globalAlpha = A, ring(0, 4, 56, "#bff6d8");
			if (l > 1) for (let k = 0; k < 5; k++) e.beginPath(), e.moveTo(10 + k * 3, -13), e.bezierCurveTo(14 + k * 4, -4, 22 + k * 5 + 4 * S(u * 2 + k), 2, 30 + k * 6 + 6 * S(u * 1.5 + k), 6), e.strokeStyle = k % 2 ? "#2f9e7a" : "#1f6e55", e.lineWidth = 2.4, e.stroke();
			l > 2 && (rm(e, -36, -16, 34, "#ffe07a70"), e.save(), e.translate(-30, -10), e.rotate(-.5 + .25 * S(u * 1.8)), Z(e, "#2f9e7a", "M0 0Q-4 -14 -2 -26L4 -26Q4 -12 8 0Z"), Z(e, "#e8c45a", "M-2 -26Q-16 -40 -20 -30Q-10 -30 0 -22Q8 -32 16 -40Q14 -28 4 -24Z"), e.restore());
		} else if (c === "mula") {
			for (let k = 0; k < 14; k++) {
				let q = (u * .35 + k * .071) % 1, x = -40 + (k * 37 % 80) + 6 * S(u * 3 + k);
				e.globalAlpha = A * (1 - q), J(e, k % 3 ? "#ffb84a" : "#ff6a2a", x, bk - 6 - q * 70, 1.8, 1.8);
			}
			e.globalAlpha = A;
			if (l > 1) for (let k = 0; k < 6; k++) rm(e, -70 + k * 16, bk + 1 + (k % 2) * 3, 9, "#ff8a2ab0"), J(e, "#ffcf7a", -70 + k * 16, bk + 1 + (k % 2) * 3, 3.2, 1.6);
			l > 2 && (rm(e, 30, bk - 54, 48, "#ff7a2a90"), mmAmzFlame(e, 30, bk - 40, 34, u, 0));
		} else if (c === "boitata") {
			for (let k = 0; k < 18; k++) {
				let x = -90 + k * 10, y = 2 * S(u * 2 + k * .6), q = .5 + .5 * S(u * 3 - k * .5);
				J(e, "#ff9a3a", x, y, 4 + 2 * q, 1.6), B || rm(e, x, y, 10, "#ff7a2a40");
			}
			l > 1 && (rm(e, 40, -8, 26, "#ffb04ab0"), J(e, "#fff0a0", 34, -8, 3.6, 2.4), J(e, "#fff0a0", 46, -8, 3.6, 2.4), J(e, "#2a0a00", 34, -8, .9, 2.2), J(e, "#2a0a00", 46, -8, .9, 2.2));
			if (l > 2) for (let k = 0; k < 3; k++) {
				let x = -50 + k * 30, h = 14 + 5 * S(u * 2 + k);
				e.beginPath(), e.ellipse(x, 2, 13, h, 0, Math.PI, 2 * Math.PI), e.strokeStyle = "#5ab4ff", e.lineWidth = 6, e.stroke(), e.strokeStyle = "#ffd27a", e.lineWidth = 2, e.stroke();
			}
		} else if (c === "onca") {
			for (let k = 0; k < 5; k++) {
				let x = -50 + k * 22, y = bk + 2 + (k % 2) * 4;
				J(e, "#3a2a1a", x, y, 4.2, 2.4), J(e, "#3a2a1a", x - 4, y - 4, 1.4, 1.1), J(e, "#3a2a1a", x, y - 5, 1.4, 1.1), J(e, "#3a2a1a", x + 4, y - 4, 1.4, 1.1);
			}
			if (l > 1) {
				let b = .2 + .8 * Math.min(1, Math.abs(S(u * .5)) * 5);
				rm(e, 30, bk - 26, 30, "#ffd36a70"), J(e, "#ffe58a", 24, bk - 26, 3.4, 2.4 * b), J(e, "#ffe58a", 36, bk - 26, 3.4, 2.4 * b), J(e, "#1a0e04", 24, bk - 26, 1, 2.2 * b), J(e, "#1a0e04", 36, bk - 26, 1, 2.2 * b);
			}
			if (l > 2) {
				e.save(), e.translate(-30, bk - 4), e.rotate(-.2 + .25 * S(u * 1.4)), e.beginPath(), e.moveTo(0, 0), e.bezierCurveTo(-6, -24, 14, -40, 6, -58), e.strokeStyle = "#e3a63a", e.lineWidth = 7, e.stroke();
				for (let k = 1; k < 5; k++) J(e, "#2a1a0a", -1 + k * 1.5, -k * 12, 3, 2);
				e.restore();
			}
		} else if (c === "mapinguari") {
			ring(0, 2, 60, "#c9d6b0");
			for (let k = 0; k < 8; k++) {
				let q = (u * .3 + k * .125) % 1;
				e.globalAlpha = A * (1 - q), J(e, "#5f8a3a", -60 + k * 17 + 10 * S(u + k), bk - 120 + q * 120, 3, 1.6, u + k);
			}
			e.globalAlpha = A;
			l > 1 && (e.globalAlpha = A * .55, e.save(), e.scale(.8, .8), mmAmzMapinguari(e, u, B, 0, bk), e.restore(), e.globalAlpha = A);
			l > 2 && (rm(e, 0, bk - 154, 34, "#ff3a2ac0"), J(e, "#ffb09a", 0, bk - 154, 6, 4.4), J(e, "#3a0806", 0, bk - 154, 1.6, 4));
		} else if (c === "naia") {
			for (let k = -1; k <= 1; k++) mmAmzPad(e, k * 34, 3 + Math.abs(k) * 3, 22 - Math.abs(k) * 4, !0);
			ring(0, 4, 70, "#e6fff0");
			l > 1 && (rm(e, 0, -14, 34, "#ffffffa0"), Z(e, "#f7f0dc", "M-8 0Q-9 -18 0 -30Q9 -18 8 0Z"), Z(e, "#e2dccb", "M0 0Q-2 -16 0 -30Q5 -18 8 0Z"));
			l > 2 && mmAmzFlower(e, 0, 0, .35 + .1 * Math.sin(u), u);
		}
	}), e.restore();
}
function mmAmzFlame(e, x, y, h, u, k) {
	for (let [c, s] of [["#ff5a1ecc", 1], ["#ffa53acc", .72], ["#fff0a0dd", .42]]) {
		let a = h * s, b = a * .42, o = Math.sin(u * 9 + k) * a * .12, p = Math.sin(u * 13 + k * 2) * a * .1;
		e.fillStyle = c, e.beginPath(), e.moveTo(x - b, y), e.bezierCurveTo(x - b * 1.1, y - a * .45, x - b * .2 + p, y - a * .6, x + o, y - a), e.bezierCurveTo(x + b * .5 + p, y - a * .55, x + b * 1.1, y - a * .4, x + b, y), e.closePath(), e.fill();
	}
}
function mmAmzBoto(e, u, B) {
	let k = u * .42 % 1, air = k < .58, s = k / .58, h = air ? Math.sin(Math.PI * s) * 92 : 0;
	if (air) {
		rm(e, 0, -h - 10, 90, "#ff9fb860"), mmBoto(e, { x: 0, cy: 6 - h, angle: (.5 - s) * 1.15, dir: -1, scale: 1.25, beat: u * 7 });
		for (let j = 0; j < 10; j++) J(e, "#ffe6eecc", 40 - j * 9 + 6 * Math.sin(j * 7), 6 - h + 20 + 12 * Math.sin(j + u * 5), 1.6, 1.6);
	} else {
		let q = (k - .58) / .42;
		for (let j = 0; j < 3; j++) e.beginPath(), e.ellipse(-60 + j * 6, 4, 18 + 60 * q + j * 9, 3 + 6 * q, 0, 0, 6.3), e.strokeStyle = "#ffe3eabb", e.lineWidth = 2.2 - j * .5, e.stroke();
	}
	e.save(), e.translate(120 + 20 * Math.sin(u * .3), 2 + 2 * Math.sin(u * 1.4)), e.rotate(.06 * Math.sin(u)), rm(e, 0, -4, 34, "#ffffff70"), J(e, "#f4efe6", 0, 0, 22, 5), Z(e, "#fbf8f0", "M-12 -1Q-12 -19 0 -19Q12 -19 12 -1Z"), X(e, "#2a2420", -12, -6, 24, 4), e.restore();
}
function mmAmzIara(e, u, B) {
	B || rm(e, -6, -50, 110, "#ffe07a40"), J(e, "#1c2620", 0, 8, 74, 12), Z(e, "#33443a", "M-62 8Q-50 -22 -6 -26Q40 -24 64 8Z"), Z(e, "#4a5e50", "M-50 -2Q-30 -20 -4 -22Q-30 -14 -50 -2Z");
	for (let k = 0; k < 5; k++) J(e, "#3e7a3a", -40 + k * 20, -18 + 4 * Math.abs(k - 2), 9, 4);
	let sw = Math.sin(u * 1.6);
	e.save(), e.translate(8, -20), e.beginPath(), e.moveTo(-14, -6), e.bezierCurveTo(10, -10, 30, 4, 46, -2), e.bezierCurveTo(56, -6, 60, -16, 62, -22), e.lineTo(56, -20), e.bezierCurveTo(50, -8, 34, 10, 8, 8), e.bezierCurveTo(-4, 8, -12, 6, -16, 4), e.closePath(), e.fillStyle = "#2f9e7a", e.fill();
	for (let k = 0; k < 7; k++) J(e, "#7fe0b8", -6 + k * 8, -3 + k * .3 - (k > 4 ? (k - 4) * 4 : 0), 2.2, 1.4, .2);
	e.translate(60, -22), e.rotate(-.3 + .25 * sw), Z(e, "#e8c45a", "M0 0Q-14 -18 -6 -30Q0 -18 4 -6Q10 -20 24 -24Q18 -8 6 2Z"), e.restore();
	e.beginPath(), e.moveTo(-20, -60), e.bezierCurveTo(-40, -50, -44, -30, -36 + 4 * sw, -14), e.bezierCurveTo(-30, -18, -26, -30, -22, -40), e.closePath(), e.fillStyle = "#1d1410", e.fill();
	Z(e, "#c98a5e", "M-14 -22Q-18 -38 -14 -54L-4 -56Q0 -40 -2 -22Z"), Z(e, "#3e9a6a", "M-15 -46Q-9 -42 -3 -46L-3 -42Q-9 -38 -15 -42Z");
	let ah = -.9 + .25 * Math.sin(u * .8);
	Jd(e, "#c98a5e", 4.2, -5, -52, -5 + 22 * Math.cos(ah), -52 + 22 * Math.sin(ah)), J(e, "#c98a5e", -5 + 23 * Math.cos(ah), -52 + 23 * Math.sin(ah), 3, 3);
	J(e, "#c98a5e", -10, -64, 7.4, 8.6), Z(e, "#1d1410", "M-18 -64Q-18 -76 -9 -75Q0 -74 -2 -66Q-8 -72 -14 -66Q-16 -56 -16 -46Q-22 -52 -18 -64Z"), J(e, "#ff8fb0", -15, -72, 3, 3), J(e, "#ffd0e0", -15, -72, 1.2, 1.2), J(e, "#2a1a10", -6, -64, 1, 1.2);
	for (let k = 0; k < 6; k++) {
		let q = (u * .18 + k / 6) % 1, x = 14 + 30 * Math.sin(k * 2.1 + u * .7) + q * 30, y = -70 - q * 90;
		e.save(), e.globalAlpha *= Math.sin(q * Math.PI), J(e, "#ffe07a", x, y, 4, 3, -.4), Jd(e, "#ffe07a", 1.6, x + 3.6, y, x + 3.6, y - 13), k % 2 && Jd(e, "#ffe07a", 1.6, x + 3.6, y - 13, x + 9, y - 9), e.restore();
	}
}
function mmAmzLegs(e, P, g, col, run) {
	for (let [hx, hy, ph] of P) {
		let a = run ? Math.sin(g + ph) * .62 : .06 * Math.sin(g * .3 + ph), kx = hx + Math.sin(a) * 18, ky = hy + Math.cos(a) * 18, b = a - (run ? .35 + .55 * Math.max(0, Math.sin(g + ph + 1.4)) : .05), fx = kx + Math.sin(b) * 20, fy = ky + Math.cos(b) * 20;
		Jd(e, col, 7, hx, hy, kx, ky), Jd(e, col, 5, kx, ky, fx, fy), J(e, "#2a1a10", fx + 1, fy, 4, 2.2);
	}
}
function mmAmzMula(e, u, B) {
	let g = u * 10, y = -4 * Math.abs(Math.sin(g * .5));
	B || rm(e, 0, -60, 120, "#ff7a2a40");
	for (let k = 0; k < 10; k++) {
		let q = (u * 1.2 + k * .1) % 1;
		e.save(), e.globalAlpha *= 1 - q, J(e, k % 2 ? "#ffb84a" : "#ff6a2a", -30 - q * 70 + 8 * Math.sin(k * 3), -4 - q * 30 - 10 * Math.sin(k), 2, 2), e.restore();
	}
	e.save(), e.translate(0, y), mmAmzLegs(e, [[-30, -42, 3.1], [26, -44, 0]], g, "#4a2612", 1);
	mmAmzFlame(e, -46, -50, 38, u, 2), e.save(), e.translate(-46, -50), e.rotate(-1.9), mmAmzFlame(e, 0, 0, 30, u, 5), e.restore();
	Z(e, "#6b3a1e", "M-46 -50Q-44 -64 -20 -64Q10 -66 30 -60Q44 -56 46 -46Q44 -32 20 -30Q-10 -28 -36 -32Q-48 -36 -46 -50Z"), Z(e, "#8a5230", "M-40 -56Q-20 -64 10 -63Q30 -61 40 -54Q14 -58 -40 -52Z");
	Z(e, "#6b3a1e", "M30 -60Q40 -76 50 -92L62 -86Q56 -70 46 -48Z"), Jd(e, "#3a1a0a", 3, 34, -64, 52, -90);
	rm(e, 56, -96, 50, "#ffb04ac0"), mmAmzFlame(e, 56, -86, 46, u, 1), mmAmzLegs(e, [[-24, -40, 1.6], [32, -42, 4.6]], g, "#6b3a1e", 1), e.restore();
}
function mmAmzBoitata(e, u, B, z) {
	let N = 34, pts = [];
	for (let k = 0; k < N; k++) pts.push([k * 9, -16 - 13 * Math.sin(u * 2.6 - k * .34) * (k ? 1 : .6)]);
	if (!B) for (let k = N - 1; k >= 0; k -= 2) J(e, "#ff8a2a30", pts[k][0], 10, 14 * (1 - k / N) + 4, 2.4);
	for (let k = N - 1; k >= 0; k--) {
		let [x, y] = pts[k], r = 10 * (1 - k / (N + 6)) + 2, q = .5 + .5 * Math.sin(u * 6 - k * .9);
		B || rm(e, x, y, r * 2.6, "#3aa0ff38"), J(e, "#2f7dff", x, y, r, r), J(e, k % 3 ? "#7fd0ff" : "#ffb03a", x - r * .2, y - r * .25, r * .55, r * .45 * (.6 + .4 * q));
	}
	let [hx, hy] = pts[0];
	rm(e, hx, hy, 46, "#ffd27a70"), e.save(), e.translate(hx, hy), e.rotate(.18 * Math.sin(u * 2.6)), Z(e, "#2f7dff", "M14 -9Q-6 -14 -24 -6Q-30 0 -24 5Q-6 12 14 8Z"), Z(e, "#8fdcff", "M10 -8Q-6 -12 -20 -5Q-6 -8 10 -4Z"), J(e, "#fff0a0", -8, -5, 3.6, 2.6), J(e, "#2a0a00", -8, -5, 1, 2.2), J(e, "#fff0a0", -16, 6, 2, .8);
	for (let k = 0; k < 4; k++) mmAmzFlame(e, 2 + k * 5, -9, 12 + 4 * Math.sin(u * 5 + k), u, k);
	e.restore();
}
function mmAmzOnca(e, u, B, z, bk = 0) {
	let tl = Math.sin(u * 1.3), look = Math.sin(u * .35);
	B || rm(e, 0, -40 + bk, 110, "#ffd36a40"), e.save(), e.translate(0, bk);
	e.save(), e.translate(42, -42), e.rotate(-.4 + .3 * tl), e.beginPath(), e.moveTo(0, 0), e.bezierCurveTo(18, 6, 30, -6, 30 + 6 * tl, -28), e.strokeStyle = "#d9962e", e.lineWidth = 7, e.stroke();
	for (let k = 1; k < 5; k++) J(e, "#2a1a0a", 6 + k * 6, -k * 5 + 2, 2.8, 2);
	e.restore(), mmAmzLegs(e, [[-32, -34, 1], [30, -36, 2]], u, "#b67a26", 0);
	Z(e, "#e3a63a", "M-46 -42Q-44 -58 -16 -58Q20 -60 40 -52Q52 -46 48 -34Q40 -24 10 -24Q-30 -24 -42 -30Q-48 -34 -46 -42Z"), Z(e, "#f4d38c", "M-40 -30Q-10 -24 30 -27Q42 -29 46 -36Q40 -24 10 -22Q-30 -22 -40 -30Z");
	let sp = [[-30, -48], [-16, -52], [0, -50], [16, -52], [30, -48], [-22, -38], [-6, -40], [10, -40], [26, -38], [40, -42]];
	for (let [x, y] of sp) e.beginPath(), e.arc(x, y, 3.6, 0, 6.3), e.strokeStyle = "#2a1a0a", e.lineWidth = 1.8, e.stroke(), J(e, "#ffe58a", x, y, 1.6, 1.6);
	mmAmzLegs(e, [[-26, -32, 0], [34, -34, 3]], u, "#e3a63a", 0);
	e.save(), e.translate(-46, -46), e.rotate(.12 * look), Z(e, "#e3a63a", "M6 -8Q4 -22 -10 -22Q-24 -22 -26 -10Q-26 2 -12 4Q4 4 6 -8Z"), Y(e, "#e3a63a", -4, -20, 0, -28, 4, -18), Y(e, "#e3a63a", -16, -21, -14, -29, -9, -21), J(e, "#f4d38c", -20, -4, 7, 4.4), J(e, "#2a1a0a", -26, -8, 2.4, 1.8), J(e, "#ffe58a", -14, -13, 2.6, 2), J(e, "#1a0e04", -14, -13, .8, 1.8);
	for (let [x, y] of [[-4, -16], [-2, -8], [-8, -4]]) J(e, "#2a1a0a", x, y, 1.6, 1.4);
	e.restore(), e.restore();
}
function mmAmzMapinguari(e, u, B, z, bk = 0) {
	let sw = Math.sin(u * .7);
	e.save(), e.translate(0, bk), e.rotate(.03 * sw), B || !z || rm(e, 0, -120, 170, "#3a2a1a50");
	Jd(e, "#3e2a1a", 26, -26, -60, -30, 0), Jd(e, "#3e2a1a", 26, 26, -60, 30, 0);
	Z(e, "#4a3322", "M-62 -60Q-76 -132 -58 -160Q-30 -180 0 -176Q30 -180 58 -160Q76 -132 62 -60Q52 -28 0 -26Q-52 -28 -62 -60Z"), Z(e, "#5a4030", "M-50 -150Q-24 -168 0 -166Q24 -168 50 -150Q24 -158 0 -156Q-24 -158 -50 -150Z"), J(e, "#4a3322", 0, -190, 30, 28), J(e, "#6a4a32", 0, -186, 18, 16);
	for (let k = 0; k < 16; k++) {
		let x = -52 + k * 7, y0 = -150 + Math.abs(k - 7.5) * 3;
		Jd(e, k % 2 ? "#5e4430" : "#3a2616", 2, x, y0, x + 3 * Math.sin(u + k), y0 + 50 + (k % 3) * 18);
	}
	for (let k = 0; k < 4; k++) Jd(e, "#3f7a2e", 3, -40 + k * 26, -170 + k * 8, -46 + k * 26 + 6 * Math.sin(u * .9 + k), -120 + k * 10);
	for (let s of [-1, 1]) {
		let a = .12 * Math.sin(u * .9 + s), sx = s * 54, sy = -150;
		e.save(), e.translate(sx, sy), e.rotate(s * (.12 + a)), Jd(e, "#4a3322", 22, 0, 0, s * 6, 90);
		for (let c = -1; c <= 1; c++) e.beginPath(), e.moveTo(s * 6 + c * 6, 96), e.quadraticCurveTo(s * 6 + c * 9 - s * 8, 116, s * 6 + c * 4 - s * 16, 122), e.strokeStyle = "#efe2c0", e.lineWidth = 4, e.stroke();
		e.restore();
	}
	Z(e, "#1a0e08", "M-20 -100Q0 -84 20 -100Q0 -92 -20 -100Z");
	for (let k = -2; k <= 2; k++) Y(e, "#efe2c0", k * 7 - 3, -98 + Math.abs(k), k * 7, -92 + Math.abs(k), k * 7 + 3, -98 + Math.abs(k));
	B || rm(e, 0, -192, 40, "#ff3a2ab0"), J(e, "#ffb09a", 0, -192, 7.4, 5.6), J(e, "#3a0806", 0, -192, 2, 5), J(e, "#2a1a10", 0, -201, 10, 2.4), e.restore();
}
function mmAmzPad(e, x, y, r, g) {
	J(e, "#1f5a2a", x, y, r, r * .32), e.beginPath(), e.ellipse(x, y, r, r * .32, 0, 0, 6.3), e.strokeStyle = g ? "#9fe07a" : "#7fb34a", e.lineWidth = 2, e.stroke(), Jd(e, "#163f1e", 1, x, y, x + r * .9, y - r * .1);
}
function mmAmzFlower(e, x, y, o, u) {
	let N = 14;
	for (let L = 0; L < 2; L++) for (let k = 0; k < N; k++) {
		let a = -Math.PI * (k + .5 * L) / N, ang = a * (.35 + .65 * o) - Math.PI / 2 * (1 - (.35 + .65 * o)), len = L ? 20 : 26, px = x + Math.cos(ang) * len * 1.25, py = y + Math.sin(ang) * len * .7 - (1 - o) * 10;
		e.beginPath(), e.moveTo(x, y), e.quadraticCurveTo(x + Math.cos(ang - .2) * len, y + Math.sin(ang - .2) * len * .6, px, py), e.quadraticCurveTo(x + Math.cos(ang + .2) * len, y + Math.sin(ang + .2) * len * .6, x, y), e.fillStyle = L ? Md("#ffffff", "#f08aa8", o) : "#f7f0dc", e.fill();
	}
	J(e, "#ffe07a", x, y - 4, 6, 3);
}
function mmAmzNaia(e, u, B, o) {
	B || (e.save(), e.globalAlpha *= .5, X(e, qd(e, -260, 0, [0, "#fff6d000"], [1, "#fff6d066"]), -14, -260, 28, 260), e.restore()), B || rm(e, 0, -20, 130, "#ffe6f050");
	for (let [x, y, r] of [[-96, 4, 30], [-54, 12, 34], [62, 10, 36], [108, 2, 26], [-130, -2, 18], [140, -3, 16]]) mmAmzPad(e, x, y, r, !0);
	e.save(), e.scale(1.7, 1.7), mmAmzFlower(e, 0, 0, o, u), e.restore(), rm(e, 0, -12, 70, "#ffffff70");
	let r = Math.max(0, Math.min(1, (u - 8) / 8));
	if (r > 0) {
		e.save(), e.globalAlpha *= .72 * r, e.translate(0, -22 - 30 * r), rm(e, 0, -40, 70, "#ffffff80");
		Z(e, "#fff8f0", "M-10 0Q-14 -30 -8 -50L8 -50Q14 -30 10 0Q0 6 -10 0Z"), J(e, "#fff8f0", 0, -60, 7, 8);
		e.beginPath(), e.moveTo(-6, -64), e.bezierCurveTo(-30, -60, -26 + 6 * Math.sin(u), -20, -40 + 8 * Math.sin(u * .8), 4), e.strokeStyle = "#f0e8ff", e.lineWidth = 4, e.stroke();
		Jd(e, "#fff8f0", 3.6, 6, -48, 24, -76), J(e, "#fff8f0", 25, -78, 2.6, 2.6), e.restore();
	}
	for (let k = 0; k < 10; k++) {
		let q = (u * .15 + k / 10) % 1;
		e.save(), e.globalAlpha *= Math.sin(q * Math.PI) * .9, im(e, -40 + k * 9 + 10 * Math.sin(u + k), -10 - q * 120, 3), e.restore();
	}
}
