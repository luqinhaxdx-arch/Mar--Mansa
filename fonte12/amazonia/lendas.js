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
	let mmX = { boto: o * (1.02 - 1.04 * p), iara: o * .79, mula: o * (-.06 + 1.12 * p), boitata: o * (1.12 - 1.3 * p), onca: o * .78, mapinguari: o * .8, naia: o * .78 }[c], mmY = { mula: g, onca: g, mapinguari: g }[c] || w;
	mmArtLeg(e, t, n, c, mmX, mmY, f * .9);
}
function mmAmzClue(e, t, n) {
	let { Y: i, H: a, w: o, h: s, budget: B } = t, { id: c, step: l, age: u } = n, f = Math.min(o / 1280, s / 785), w = a + (i - a) * mmAmzDy(c), bk = 0, S = Math.sin;
	// vulto da lenda aparecendo e sumindo na neblina antes da aparição
	let gh = (l > 2 ? .3 : c === "mapinguari" && l > 1 ? .14 : 0) * (.55 + .45 * S(u * .7));
	gh > 0 && mmArtLeg(e, t, n, c, .76 * o, w, f * .9, gh);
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
		} else if (c === "mapinguari") {
			ring(0, 2, 60, "#c9d6b0");
			for (let k = 0; k < 8; k++) {
				let q = (u * .3 + k * .125) % 1;
				e.globalAlpha = A * (1 - q), J(e, "#5f8a3a", -60 + k * 17 + 10 * S(u + k), bk - 120 + q * 120, 3, 1.6, u + k);
			}
			e.globalAlpha = A;
			l > 2 && (rm(e, 0, bk - 154, 34, "#ff3a2ac0"), J(e, "#ffb09a", 0, bk - 154, 6, 4.4), J(e, "#3a0806", 0, bk - 154, 1.6, 4));
		} else if (c === "naia") {
			for (let k = -1; k <= 1; k++) mmAmzPad(e, k * 34, 3 + Math.abs(k) * 3, 22 - Math.abs(k) * 4, !0);
			ring(0, 4, 70, "#e6fff0");
			l > 1 && (rm(e, 0, -14, 34, "#ffffffa0"), Z(e, "#f7f0dc", "M-8 0Q-9 -18 0 -30Q9 -18 8 0Z"), Z(e, "#e2dccb", "M0 0Q-2 -16 0 -30Q5 -18 8 0Z"));
		}
	}), e.restore();
}
function mmAmzFlame(e, x, y, h, u, k) {
	for (let [c, s] of [["#ff5a1ecc", 1], ["#ffa53acc", .72], ["#fff0a0dd", .42]]) {
		let a = h * s, b = a * .42, o = Math.sin(u * 9 + k) * a * .12, p = Math.sin(u * 13 + k * 2) * a * .1;
		e.fillStyle = c, e.beginPath(), e.moveTo(x - b, y), e.bezierCurveTo(x - b * 1.1, y - a * .45, x - b * .2 + p, y - a * .6, x + o, y - a), e.bezierCurveTo(x + b * .5 + p, y - a * .55, x + b * 1.1, y - a * .4, x + b, y), e.closePath(), e.fill();
	}
}
function mmAmzPad(e, x, y, r, g) {
	J(e, "#1f5a2a", x, y, r, r * .32), e.beginPath(), e.ellipse(x, y, r, r * .32, 0, 0, 6.3), e.strokeStyle = g ? "#9fe07a" : "#7fb34a", e.lineWidth = 2, e.stroke(), Jd(e, "#163f1e", 1, x, y, x + r * .9, y - r * .1);
}
