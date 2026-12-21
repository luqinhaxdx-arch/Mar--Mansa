			// ---- Conceito: Seu Chico e Dona Rosa esculpidos (mesmo kit dos bichos: torno, tubos, esferas moldadas, pintura por vértice) ----
			// Frente = +z, cima = y, origem = assento. Medidas na mesma escala do pescador atual.
			function mmFisher2(G0) {
				let q = G0 || {}, rosa = q.crew === 1, cold = !!q.winter, top = q.top || (rosa ? "cardigan" : "jaqueta");
				let SH = [["#ffc632", "#d98410", "#2c5d7c"], ["#f7efdb", "#2462ae", "#d84a3a"], ["#e83a5f", "#a8203e", "#ffd2d9"], ["#33caa5", "#0a7f70", "#f6e7a8"]][q.shirt || 0];
				if (cold) SH = [["#e14d28", "#9c2a14", "#ffe8c8"], ["#1497a6", "#0b5f6a", "#e8fbff"], ["#8245ad", "#4f2470", "#f3e3ff"], SH, SH][q.parka ?? 3];
				let PA = ["#215c76", "#3f72b8", "#c89a62", "#8d4b6f"][q.pants || 0], SC = [["#d74233", "#a3281c"], ["#3fc6dc", "#1478c8"], ["#b98fe6", "#7d4fcc"], ["#ffd84f", "#f08a2a"]][q.scarf || 0];
				let SK = rosa ? "#f1b896" : "#e8a57e", HAIR = rosa ? "#ece8f2" : "#f2efe8", c = (e) => _(e);
				let root = t(), body = t(root), head = t(root, 0, 1.4, .07), eyes = t(head), brows = t(head);
				head.scale.setScalar(1.13), head.rotation.x = .06;
				let sk = c(SK), skD = c(rosa ? "#d98a72" : "#c8765a"), blush = c(rosa ? "#ff8f9a" : "#ef8070"), sh = c(SH[0]), shD = c(SH[1]), shA = c(SH[2]);
				// ---------- tronco ----------
				let bw = rosa ? .43 : .47, quilt = cold ? 1.07 : 1;
				j(body, T([
					[0, .02],
					[bw * .8, .05],
					[bw * .98, .17],
					[bw, .32],
					[bw * .9, .5],
					[bw * .76, .66],
					[bw * .6, .8],
					[bw * .34, .91],
					[0, .94]
				], 40, 26), SH[0], {
					s: [quilt, 1, .86 * quilt],
					paint: (e, p, n, r) => {
						let front = f(.05, .3, r.z);
						if (cold) {
							e.lerp(shD, .28 * (.5 + .5 * Math.cos(r.y * 34)) ** 6);
							e.lerp(shD, .5 * front * (1 - f(.012, .03, Math.abs(r.x))));
						} else if (top === "trico") {
							let band = f(.5, .53, r.y) * (1 - f(.7, .73, r.y)), zig = Math.abs(((Math.atan2(r.x, r.z) * 6 / l) % 1 + 1) % 1 - .5) * 2;
							e.lerp(shA, band * f(.45, .55, Math.abs(r.y - .615) * 8 + zig * .6));
							e.lerp(shD, .35 * (1 - f(.06, .1, r.y)) + .12 * (.5 + .5 * Math.sin(Math.atan2(r.x, r.z) * 40)));
						} else if (top === "capa") {
							e.lerp(shD, .3 * (1 - f(.008, .02, Math.abs(r.x))) * front + .25 * (1 - f(.06, .1, r.y)));
						} else {
							// jaqueta / cardigã: abertura no meio, bolsos, barra
							e.lerp(shD, .55 * front * (1 - f(.015, .035, Math.abs(r.x))));
							if (top === "jaqueta") for (let s of [-1, 1]) {
								let px = Math.abs(r.x - s * .22), py = r.y - .5;
								e.lerp(shD, .45 * front * (1 - f(.1, .12, px)) * (1 - f(.09, .11, Math.abs(py))) * f(-.12, -.1, py));
								e.lerp(shD, .6 * front * (1 - f(.1, .12, px)) * (1 - f(.008, .018, Math.abs(py - .1))));
							}
							e.lerp(shD, .4 * (1 - f(.07, .1, r.y)));
						}
						N(e, r, .015);
					}
				});
				// botões e gola
				if (!cold && top !== "trico") for (let y of [.36, .52, .68]) j(body, O(), top === "capa" ? "#f0f0f0" : rosa ? "#f6e7c8" : "#5a3a22", {
					p: [top === "capa" ? 0 : .045, y, bw * .9 * (y < .6 ? 1 : .93) + .005],
					s: [.028, .028, .016]
				});
				j(body, k([
					[-.26, .9, -.05],
					[-.2, .93, .16],
					[0, .9, .27],
					[.2, .93, .16],
					[.26, .9, -.05],
					[0, .96, -.24],
					[-.26, .9, -.05]
				], () => cold ? .085 : top === "trico" ? .075 : .05, 40, 10, !1, !1), cold ? "#fff6ea" : top === "trico" ? SH[0] : SH[1], { paint: cold ? (e, p, n, r) => N(e, r, .08) : void 0 });
				// ---------- pernas e botas ----------
				for (let s of [-1, 1]) {
					let x = s * .2;
					j(body, k([
						[x, .14, .02],
						[x * 1.05, .14, .34],
						[x * 1.1, .1, .56]
					], (e) => .17 - .02 * e, 18, 12), PA, { paint: (e, p, n, r) => e.lerp(c("#000"), .15 * f(.42, .56, r.z) * f(.1, .16, r.y)) });
					j(body, k([
						[x * 1.1, .1, .58],
						[x * 1.1, -.12, .6],
						[x * 1.1, -.27, .6]
					], (e) => .145 - .01 * e, 14, 12), PA);
					j(body, T([
						[0, -.02],
						[.13, -.02],
						[.15, .07],
						[.15, .19],
						[.12, .22],
						[0, .22]
					], 22, 12), cold ? "#6b3f26" : rosa ? "#7a4b3a" : "#2e5a3a", { p: [x * 1.1, -.47, .6] });
					j(body, O((e) => {
						e.z > 0 && (e.z *= 1.5), e.y < 0 && (e.y *= .55);
					}), cold ? "#6b3f26" : rosa ? "#7a4b3a" : "#2e5a3a", {
						p: [x * 1.1, -.44, .66],
						s: [.15, .12, .17]
					});
					j(body, O(), "#2a2622", {
						p: [x * 1.1, -.5, .68],
						s: [.16, .035, .26]
					});
					cold && j(body, k([[x * 1.1 - .15, -.27, .6], [x * 1.1, -.27, .76], [x * 1.1 + .15, -.27, .6], [x * 1.1, -.27, .45], [x * 1.1 - .15, -.27, .6]], () => .045, 24, 8, !1, !1), "#fff6ea");
				}
				// ---------- braços (segurando a vara na frente do peito) ----------
				let hands = [];
				for (let s of [-1, 1]) {
					let S0 = [s * .33, .76, .0], E = [s * .4, .48, .26], W = [s * .16, .6, .56];
					j(body, O(), SH[0], { p: S0, s: [.14 * quilt, .14 * quilt, .14 * quilt] });
					j(body, k([S0, E, W], (e) => (.145 - .03 * e) * quilt, 22, 14), SH[0], { paint: (e, p, n, r) => {
						cold && e.lerp(shD, .25 * (.5 + .5 * Math.cos(p.y * 40)) ** 6), top === "trico" && e.lerp(shD, .12 * (.5 + .5 * Math.sin(p.x * 60 + p.y * 60)));
					} });
					let cuff = [s * .185, .597, .545];
					j(body, k([[W[0] - s * .05, W[1] - .005, W[2] - .07], cuff], () => .12 * quilt, 6, 14), cold ? "#fff6ea" : SH[1], { paint: cold ? (e, p, n, r) => N(e, r, .08) : void 0 });
					hands.push([s * .12, .6, .64]);
				}
				for (let [x, y, z] of hands) {
					let hnd = t(body, x, y, z);
					hnd.rotation.set(-.3, x > 0 ? -.4 : .4, 0);
					j(hnd, O((e) => {
						e.z > 0 && (e.z *= 1.15), e.y *= .85;
					}), SK, { s: [.1, .1, .12], paint: (e, p, n, r) => e.lerp(skD, .25 * f(.3, 1, -r.y / .1)) });
					j(hnd, k([[x > 0 ? -.07 : .07, .02, -.01], [x > 0 ? -.09 : .09, .07, .06]], () => .035, 6, 8), SK);
				}
				// vara (só para o conceito)
				j(body, k([[.02, .5, .44], [.04, .64, .72], [.1, .95, 1.2], [.18, 1.4, 1.8]], (e) => .028 - .02 * e, 30, 8), "#203a52");
				j(body, k([[.015, .5, .44], [.03, .63, .7]], () => .036, 8, 10), "#c99a6a");
				j(body, O(), "#d0d6dc", { p: [.08, .55, .62], s: [.06, .06, .035], r: [0, .3, 0] });
				// ---------- cabeça ----------
				let HR = .49;
				j(head, O((e) => {
					e.y < 0 && (e.x *= 1 + .1 * -e.y, e.z *= 1 + .06 * -e.y), e.y *= .96;
				}), SK, {
					s: [HR, HR, HR * .97],
					paint: (e, p, n, r) => {
						for (let s of [-1, 1]) e.lerp(blush, .55 * M(r, s * .26 / HR, -.12 / HR, .38 / HR, .15 / HR, .1 / HR, .1 / HR));
						let fz = f(.25, .45, r.z);
						!rosa && (e.lerp(skD, .22 * fz * (.5 + .5 * Math.cos((r.y - .5) * 70)) ** 10 * f(.36, .44, r.y) * (1 - f(.6, .7, r.y))));
						for (let s of [-1, 1]) e.lerp(skD, .2 * f(.2, .3, r.z) * (.5 + .5 * Math.cos(Math.atan2(r.y - .1, r.x - s * .62) * 9)) ** 8 * (1 - f(.0, .12, Math.hypot(r.x - s * .62, r.y - .1) - .08)));
					}
				});
				// orelhas
				for (let s of [-1, 1]) j(head, O((e) => {
					e.x *= .6;
				}), SK, {
					p: [s * .47, .0, -.02],
					s: [.09, .13, .08],
					paint: (e, p, n, r) => e.lerp(skD, .5 * f(.2, .9, r.x * s))
				}), rosa && j(head, O(), "#f2c14e", {
					p: [s * .5, -.13, .02],
					s: [.035, .035, .035]
				});
				// nariz
				j(head, O((e) => {
					e.y < 0 && (e.z *= 1.1);
				}), rosa ? "#f2a888" : "#ee9a7c", {
					p: [0, -.05, .47],
					s: rosa ? [.08, .072, .075] : [.145, .125, .125],
					paint: (e, p, n, r) => e.lerp(blush, .3)
				});
				// olhos (grupo próprio, para piscar)
				for (let s of [-1, 1]) j(eyes, O(), "#21170f", {
					p: [s * .165, .07, .43],
					s: [.042, .058, .03],
					flat: !0
				}), j(eyes, O(), "#ffffff", {
					p: [s * .165 - .012, .093, .455],
					s: [.013, .013, .008],
					flat: !0
				});
				// sobrancelhas
				for (let s of [-1, 1]) j(brows, k([[s * .075, .17, .46], [s * .17, .205, .45], [s * .27, .18, .4]], (e) => rosa ? .018 : .052 - .016 * e, 10, 8), rosa ? "#b9b2bd" : HAIR, { paint: rosa ? void 0 : (e, p, n, r) => N(e, r, .06) });
				// cabelo
				if (rosa) {
					j(head, O((e) => {
						e.y < -.2 && (e.y = -.2 + (e.y + .2) * .3), e.z > .3 && (e.z = .3 + (e.z - .3) * .2);
					}), HAIR, {
						p: [0, .1, -.08],
						s: [.53, .48, .5],
						paint: (e, p, n, r) => (e.lerp(c("#c9c3d2"), .35 * (.5 + .5 * Math.sin(Math.atan2(r.x, r.z) * 18 + r.y * 6)) ** 3), N(e, r, .05))
					});
					for (let a = -3; a <= 3; a++) j(head, O(), HAIR, {
						p: [a * .085, .33 - .02 * a * a, .3 - .012 * a * a],
						s: [.075, .07, .07],
						paint: (e, p, n, r) => N(e, r, .05)
					});
					j(head, O(), HAIR, { p: [0, .42, -.36], s: [.2, .18, .18], paint: (e, p, n, r) => e.lerp(c("#c9c3d2"), .4 * (.5 + .5 * Math.sin(Math.atan2(r.x, r.y) * 10)) ** 3) });
					j(head, O(), "#ff7fa0", { p: [.16, .5, -.3], s: [.06, .06, .04] });
					j(head, O(), "#ffe07a", { p: [.16, .5, -.27], s: [.025, .025, .02] });
					// óculos redondos
					for (let s of [-1, 1]) j(head, k(Array.from({ length: 17 }, (e, n) => [s * .165 + .1 * Math.cos(n / 16 * 2 * l), .07 + .095 * Math.sin(n / 16 * 2 * l), .5]), () => .013, 32, 6, !1, !1), "#6b3a2a"), j(head, k([[s * .265, .08, .49], [s * .4, .09, .32], [s * .47, .06, .1]], () => .011, 8, 5), "#6b3a2a");
					j(head, k([[-.065, .09, .5], [0, .11, .52], [.065, .09, .5]], () => .012, 8, 5), "#6b3a2a");
					// sorriso
					j(head, k([[-.085, -.19, .44], [0, -.225, .465], [.085, -.19, .44]], () => .014, 10, 6), "#b2455a");
				} else {
					// cabelo branco dos lados e atrás
					j(head, O((e) => {
						e.z > .2 && (e.z = .2 + (e.z - .2) * .2), e.y > .25 && (e.y = .25 + (e.y - .25) * .4);
					}), HAIR, { p: [0, -.02, -.07], s: [.51, .44, .48], paint: (e, p, n, r) => N(e, r, .07) });
					// barba
					j(head, O((e) => {
						e.y > .1 && (e.y = .1 + (e.y - .1) * .25), e.y < 0 && (e.x *= 1 - .28 * -e.y, e.y *= 1.2 + .12 * Math.sin(e.x * 14) ** 2);
					}), HAIR, {
						p: [0, -.21, .17],
						s: [.4, .3, .33],
						paint: (e, p, n, r) => (e.lerp(c("#d9d4cb"), .45 * (.5 + .5 * Math.sin(r.x * 40 + Math.sin(r.y * 30))) ** 4), N(e, r, .06))
					});
					// bigode
					j(head, k([[-.22, -.12, .4], [-.12, -.06, .5], [0, -.085, .535], [.12, -.06, .5], [.22, -.12, .4]], (e) => .03 + .045 * Math.sin(e * l), 24, 10), HAIR, { paint: (e, p, n, r) => (e.lerp(c("#d9d4cb"), .3 * (.5 + .5 * Math.sin(r.x * 70)) ** 4), N(e, r, .05)) });
				}
				// ---------- chapéu ----------
				let TH = (e, n, r) => T(e.slice().reverse(), n, r), hatG = t(head, 0, .24, -.02), hk = q.hat || 0, HC = [["#ffc52d", "#ee6616"], ["#c43b42", "#ffd771"], ["#fffce1", "#183959"], ["#e1af71", "#ffeb94"], ["#b061cb", "#61378d"]][hk] || ["#ffc52d", "#ee6616"], h0 = c(HC[0]), h1 = c(HC[1]);
				hatG.rotation.x = -.1;
				if (hk === 0) {
					j(hatG, TH([
						[0, .4],
						[.27, .4],
						[.41, .34],
						[.45, .2],
						[.47, .07],
						[.6, .01],
						[.72, -.06],
						[.71, -.09],
						[.57, -.04],
						[.45, .0],
						[0, .02]
					], 44, 26), HC[0], { paint: (e, p, n, r) => {
						e.lerp(h1, f(.06, .08, r.y) * (1 - f(.15, .17, r.y)) * f(.4, .44, Math.hypot(r.x, r.z)));
						e.lerp(c("#c98a12"), .25 * (.5 + .5 * Math.cos(Math.hypot(r.x, r.z) * 120)) ** 8 * f(.5, .52, Math.hypot(r.x, r.z)));
					} });
					j(hatG, O(), "#1c4f6e", { p: [0, .12, .46], s: [.065, .065, .02] }), j(hatG, O(), "#ffffff", { p: [0, .12, .475], s: [.035, .02, .01] });
				} else if (hk === 1) {
					j(hatG, TH([[0, .5], [.2, .48], [.38, .36], [.47, .16], [.5, 0], [0, 0]], 40, 20), HC[0], { paint: (e, p, n, r) => (e.lerp(h1, f(.4, .6, Math.sin(r.y * 30))), N(e, r, .04)) });
					j(hatG, TH([[0, .09], [.5, .09], [.53, .04], [.52, -.07], [.48, -.08], [0, -.08]], 40, 10), HC[1], { paint: (e, p, n, r) => N(e, r, .05) });
					j(hatG, O((e) => N(e, e, .12)), "#ffffff", { p: [0, .56, 0], s: [.13, .13, .13] });
				} else if (hk === 2) {
					j(hatG, TH([[0, .3], [.44, .3], [.5, .24], [.47, .08], [.46, 0], [0, 0]], 40, 16), HC[0]);
					j(hatG, TH([[0, .1], [.47, .1], [.48, 0], [0, 0]], 40, 6), HC[1]);
					j(hatG, O((e) => {
						e.z < 0 && (e.z *= .2);
					}), "#16202e", { p: [0, .01, .42], s: [.36, .03, .26] });
					j(hatG, O(), "#f2c14e", { p: [0, .2, .47], s: [.06, .05, .02] });
				} else if (hk === 3) {
					j(hatG, TH([[0, .36], [.33, .36], [.38, .1], [.42, .05], [.88, .0], [.9, -.03], [.84, -.04], [.42, .0], [0, .0]], 48, 20), HC[0], { paint: (e, p, n, r) => {
						let a = Math.atan2(r.x, r.z), rr = Math.hypot(r.x, r.z);
						e.lerp(c("#b98447"), .3 * (.5 + .5 * Math.sin(a * 60 + rr * 40)) ** 2), e.lerp(c("#0b7e86"), f(.06, .08, r.y) * (1 - f(.15, .17, r.y)) * f(.3, .36, rr));
					} });
				} else {
					j(hatG, O((e) => {
						e.y < 0 && (e.y *= .4), e.x += .12 * Math.max(0, e.y);
					}), HC[0], { p: [0, .12, 0], s: [.56, .26, .54], paint: (e, p, n, r) => N(e, r, .03) });
					j(hatG, O(), HC[1], { p: [.06, .4, 0], s: [.05, .05, .05] });
				}
				// no frio: o chapéu escolhido continua, com protetor de orelha
				cold && hk !== 1 && (j(head, O((e) => N(e, e, .1)), "#fff6ea", { p: [-.48, 0, 0], s: [.13, .17, .15] }), j(head, O((e) => N(e, e, .1)), "#fff6ea", { p: [.48, 0, 0], s: [.13, .17, .15] }), j(head, k([[-.48, .12, -.02], [0, .5, -.06], [.48, .12, -.02]], () => .03, 20, 8), HC[1]));
				// ---------- cachecol ----------
				let sc = c(SC[1]);
				j(body, k([
					[-.27, .93, -.02],
					[-.2, .97, .2],
					[0, .95, .31],
					[.2, .97, .2],
					[.27, .93, -.02],
					[0, .99, -.26],
					[-.27, .93, -.02]
				], () => .075, 40, 12, !1, !1), SC[0], { paint: (e, p, n, r) => e.lerp(sc, .5 * f(.3, .7, Math.sin(Math.atan2(p.x, p.z) * 9))) });
				j(body, k([[-.2, .95, .26], [-.3, .78, .36], [-.33, .56, .37]], () => .07, 16, 10, !1), SC[0], {
					s: [1, 1, .6],
					paint: (e, p, n, r) => e.lerp(sc, .5 * f(.3, .7, Math.sin(p.y * 30)))
				});
				let w = [
					[0, 1.4, .07, .56],
					[0, .5, 0, .45],
					[0, .1, .4, .2],
					[-.4, .7, .1, .15],
					[.4, .7, .1, .15]
				];
				let E = ae({ id: "fisher2", root, body, head, eyes, brows, top: 2 }, w, .9);
				return root.position.y = 1.004, E;
			}
