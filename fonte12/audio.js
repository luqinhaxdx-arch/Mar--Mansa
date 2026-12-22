// Maré Mansa · Trilha sonora híbrida (MP3 CC0 por mapa + ambiente vivo + efeitos em código e samples)
// Carrega as trilhas sob demanda (não pesa o index.html) e funciona no iPhone Safari e no PC.
(function () {
	const TRACKS = ["audio/mar-aberto.mp3", "audio/artico.mp3", "audio/amazonia.mp3"];
	const SFX_FILES = {
		gaivota: "audio/gaivota.mp3",
		pirata: "audio/pirata.mp3",
		gato: "audio/gato.mp3",
		cachorro: "audio/cachorro.mp3"
	};
	const PREF_KEY = "mm-audio-vol";

	let ctx = null, master = null, busMusic = null, busAmb = null, busSfx = null;
	let enabled = false, masterVol = 0.45;
	let vol = { music: 0.45, amb: 0.55, sfx: 0.78 };
	try {
		const saved = JSON.parse(localStorage.getItem(PREF_KEY) || "null");
		if (saved && typeof saved === "object") {
			for (const k of ["music", "amb", "sfx"]) {
				if (typeof saved[k] === "number" && saved[k] >= 0 && saved[k] <= 1) vol[k] = saved[k];
			}
		}
	} catch {}

	let world = -1, night = false, rain = 0;
	let musicNodes = {}, buffers = {}, seenKeys = new Set();
	let ambNodes = null, ambTimer = null;
	let coinIdx = 0, boxIdx = 0, lastCoinAt = 0;
	const COIN_POOL = ["c_stardew", "c_classic", "c_aqua"];
	const BOX_POOL = ["stardew", "classic", "metal", "aqua"];

	function savePrefs() {
		try { localStorage.setItem(PREF_KEY, JSON.stringify(vol)); } catch {}
	}

	function ensure() {
		if (!ctx) {
			const AC = window.AudioContext || window.webkitAudioContext;
			if (!AC) return null;
			ctx = new AC();
			master = ctx.createGain();
			busMusic = ctx.createGain();
			busAmb = ctx.createGain();
			busSfx = ctx.createGain();
			busMusic.connect(master);
			busAmb.connect(master);
			busSfx.connect(master);
			master.connect(ctx.destination);
			applyVolumes();
			startAmbientEngine();
		}
		if (enabled && ctx.state !== "running") ctx.resume().catch(() => {});
		return ctx;
	}

	function applyVolumes() {
		if (!ctx) return;
		const t = ctx.currentTime;
		const m = enabled ? Math.max(0.05, Math.min(1, masterVol * 1.45)) : 0;
		master.gain.setTargetAtTime(m, t, 0.06);
		busMusic.gain.setTargetAtTime(vol.music, t, 0.08);
		busAmb.gain.setTargetAtTime(vol.amb, t, 0.08);
		busSfx.gain.setTargetAtTime(vol.sfx, t, 0.05);
	}

	async function loadBuf(key, url) {
		if (buffers[key]) return buffers[key];
		try {
			const res = await fetch(url);
			if (!res.ok) return null;
			const arr = await res.arrayBuffer();
			buffers[key] = await ctx.decodeAudioData(arr);
			return buffers[key];
		} catch {
			return null;
		}
	}

	function setWorld(w) {
		w = w === 1 ? 1 : w === 2 ? 2 : 0;
		if (w === world && musicNodes[w] && !musicNodes[w].el.paused) return;
		world = w;
		if (!enabled) return;
		if (!ensure()) return;
		if (!musicNodes[w]) {
			const el = new Audio(TRACKS[w]);
			el.loop = true;
			el.preload = "auto";
			let g;
			try {
				const src = ctx.createMediaElementSource(el);
				g = ctx.createGain();
				g.gain.value = 0;
				src.connect(g).connect(busMusic);
			} catch {
				g = null;
			}
			musicNodes[w] = { el, g };
		}
		const t = ctx.currentTime;
		for (const [k, n] of Object.entries(musicNodes)) {
			const isCur = +k === w;
			if (isCur) {
				n.el.play().catch(() => {});
				if (n.g) {
					n.g.gain.cancelScheduledValues(t);
					n.g.gain.setValueAtTime(n.g.gain.value, t);
					n.g.gain.linearRampToValueAtTime(1, t + 1.8);
				} else {
					n.el.volume = vol.music * masterVol;
				}
			} else {
				if (n.g) {
					n.g.gain.cancelScheduledValues(t);
					n.g.gain.setValueAtTime(n.g.gain.value, t);
					n.g.gain.linearRampToValueAtTime(0, t + 1.4);
				}
				setTimeout(() => { if (world !== +k) n.el.pause(); }, 1600);
			}
		}
		updateAmbientFilter();
	}

	function startAmbientEngine() {
		const len = ctx.sampleRate * 6;
		const buf = ctx.createBuffer(1, len, ctx.sampleRate);
		const d = buf.getChannelData(0);
		let b0 = 0, b1 = 0, b2 = 0;
		for (let i = 0; i < len; i++) {
			const white = Math.random() * 2 - 1;
			b0 = 0.997 * b0 + white * 0.029;
			b1 = 0.985 * b1 + white * 0.032;
			b2 = 0.950 * b2 + white * 0.048;
			d[i] = (b0 + b1 + b2 + white * 0.015) * 1.4;
		}
		const src = ctx.createBufferSource();
		src.buffer = buf; src.loop = true;
		const flt = ctx.createBiquadFilter();
		flt.type = "lowpass"; flt.frequency.value = 620;
		const g = ctx.createGain();
		g.gain.value = 0.16;
		const lfo = ctx.createOscillator(), lg = ctx.createGain();
		lfo.frequency.value = 0.13; lg.gain.value = 0.055;
		lfo.connect(lg).connect(g.gain);
		src.connect(flt).connect(g).connect(busAmb);
		src.start(); lfo.start();

		const rSrc = ctx.createBufferSource();
		rSrc.buffer = buf; rSrc.loop = true;
		const rFlt = ctx.createBiquadFilter();
		rFlt.type = "bandpass"; rFlt.frequency.value = 2600; rFlt.Q.value = 0.7;
		const rG = ctx.createGain(); rG.gain.value = 0;
		rSrc.connect(rFlt).connect(rG).connect(busAmb);
		rSrc.start();

		ambNodes = { flt, g, lfo, lg, rG };
		updateAmbientFilter();

		ambTimer = setInterval(() => {
			if (!enabled || !ctx || ctx.state !== "running" || document.hidden || vol.amb < 0.05) return;
			if (world === 2) {
				if (night) synthCricket(0.075);
				else synthForestBird(0.1);
			} else if (world === 1 && Math.random() < 0.45) {
				synthIceChime(0.065);
			}
		}, 4800);
	}

	function updateAmbientFilter() {
		if (!ambNodes || !ctx) return;
		const t = ctx.currentTime;
		if (world === 0) {
			ambNodes.flt.type = "lowpass";
			ambNodes.flt.frequency.setTargetAtTime(620, t, 0.4);
			ambNodes.lfo.frequency.setTargetAtTime(0.14, t, 0.4);
			ambNodes.g.gain.setTargetAtTime(0.17, t, 0.4);
		} else if (world === 1) {
			ambNodes.flt.type = "bandpass";
			ambNodes.flt.frequency.setTargetAtTime(920, t, 0.4);
			ambNodes.lfo.frequency.setTargetAtTime(0.08, t, 0.4);
			ambNodes.g.gain.setTargetAtTime(0.15, t, 0.4);
		} else {
			ambNodes.flt.type = "lowpass";
			ambNodes.flt.frequency.setTargetAtTime(1150, t, 0.4);
			ambNodes.lfo.frequency.setTargetAtTime(0.22, t, 0.4);
			ambNodes.g.gain.setTargetAtTime(0.12, t, 0.4);
		}
		ambNodes.rG.gain.setTargetAtTime(rain * 0.22, t, 0.3);
	}

	function playSample(key, rate = 1, gainVal = 0.72) {
		if (!enabled || !ensure() || vol.sfx < 0.02) return;
		loadBuf(key, SFX_FILES[key]).then((buf) => {
			if (!buf || !enabled || ctx.state !== "running") return;
			const s = ctx.createBufferSource();
			s.buffer = buf;
			s.playbackRate.value = rate;
			const g = ctx.createGain();
			g.gain.value = gainVal;
			s.connect(g).connect(busSfx);
			s.start();
		});
	}

	function synthForestBird(v = 0.1) {
		const t = ctx.currentTime, base = 1850 + Math.random() * 900;
		for (let i = 0; i < 2; i++) {
			const o = ctx.createOscillator(), g = ctx.createGain(), st = t + i * 0.13;
			o.type = "sine";
			o.frequency.setValueAtTime(base, st);
			o.frequency.exponentialRampToValueAtTime(base * (1.28 + Math.random() * 0.15), st + 0.06);
			o.frequency.exponentialRampToValueAtTime(base * 0.92, st + 0.11);
			g.gain.setValueAtTime(0.001, st);
			g.gain.linearRampToValueAtTime(v, st + 0.02);
			g.gain.exponentialRampToValueAtTime(0.001, st + 0.12);
			o.connect(g).connect(busAmb);
			o.start(st); o.stop(st + 0.13);
		}
	}

	function synthCricket(v = 0.075) {
		const t = ctx.currentTime;
		for (let i = 0; i < 4; i++) {
			const o = ctx.createOscillator(), g = ctx.createGain(), st = t + i * 0.07;
			o.type = "triangle"; o.frequency.value = 4150 + (i % 2) * 140;
			g.gain.setValueAtTime(0.001, st);
			g.gain.linearRampToValueAtTime(v, st + 0.012);
			g.gain.exponentialRampToValueAtTime(0.001, st + 0.05);
			o.connect(g).connect(busAmb);
			o.start(st); o.stop(st + 0.055);
		}
	}

	function synthIceChime(v = 0.065) {
		const t = ctx.currentTime, notes = [1046, 1318, 1568, 2093];
		const o = ctx.createOscillator(), g = ctx.createGain();
		o.type = "sine"; o.frequency.value = notes[Math.floor(Math.random() * notes.length)];
		g.gain.setValueAtTime(0.001, t);
		g.gain.linearRampToValueAtTime(v, t + 0.02);
		g.gain.exponentialRampToValueAtTime(0.0008, t + 1.4);
		o.connect(g).connect(busAmb);
		o.start(t); o.stop(t + 1.45);
	}

	function coinTone(freq, delay, dur, amp, type = "sine", lp = 3000, fmAmt = 0) {
		const t = ctx.currentTime + delay;
		const flt = ctx.createBiquadFilter();
		flt.type = "lowpass"; flt.frequency.value = lp;
		flt.connect(busSfx);
		const o = ctx.createOscillator(), g = ctx.createGain();
		o.type = type; o.frequency.setValueAtTime(freq, t);
		if (fmAmt > 0) {
			const mod = ctx.createOscillator(), mg = ctx.createGain();
			mod.frequency.value = freq * 2.41;
			mg.gain.setValueAtTime(fmAmt, t);
			mg.gain.exponentialRampToValueAtTime(0.01, t + 0.035);
			mod.connect(mg).connect(o.frequency);
			mod.start(t); mod.stop(t + 0.05);
		}
		g.gain.setValueAtTime(0.0008, t);
		g.gain.linearRampToValueAtTime(amp, t + 0.006);
		g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
		o.connect(g).connect(flt);
		o.start(t); o.stop(t + dur + 0.02);
	}

	function sfxCoinStardew(s = 1) {
		coinTone(784 * s, 0, 0.11, 0.24, "triangle", 2600, 120);
		coinTone(1175 * s, 0.052, 0.22, 0.26, "sine", 3000, 90);
		coinTone(2350 * s, 0.052, 0.09, 0.06, "sine", 3200, 0);
	}
	function sfxCoinClassic(s = 1) {
		coinTone(987.77 * s, 0, 0.1, 0.22, "sine", 2800, 260);
		coinTone(1318.5 * s, 0.068, 0.28, 0.26, "sine", 3000, 200);
		coinTone(659.25 * s, 0.068, 0.18, 0.1, "triangle", 1800, 0);
	}
	function sfxCoinMetal(s = 1) {
		const modos = [[1046, 0.18, 0.18], [1590, 0.12, 0.14], [2420, 0.07, 0.09], [3180, 0.035, 0.06]];
		for (const [f, d, a] of modos) coinTone(f * s, 0, d, a, "sine", 3600, 0);
		for (const [f, d, a] of modos) coinTone(f * s * 1.03, 0.062, d * 1.15, a * 0.72, "sine", 3400, 0);
	}
	function sfxCoinAqua(s = 1) {
		const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
		o.type = "sine";
		o.frequency.setValueAtTime(620 * s, t);
		o.frequency.exponentialRampToValueAtTime(980 * s, t + 0.032);
		o.frequency.exponentialRampToValueAtTime(1180 * s, t + 0.12);
		g.gain.setValueAtTime(0.001, t);
		g.gain.linearRampToValueAtTime(0.26, t + 0.008);
		g.gain.exponentialRampToValueAtTime(0.0008, t + 0.22);
		o.connect(g).connect(busSfx);
		o.start(t); o.stop(t + 0.24);
		coinTone(1480 * s, 0.038, 0.18, 0.11, "sine", 2800, 0);
	}
	function sfxCaixinha(estilo) {
		const t = ctx.currentTime, pop = ctx.createOscillator(), pg = ctx.createGain();
		pop.type = "triangle";
		pop.frequency.setValueAtTime(240, t);
		pop.frequency.exponentialRampToValueAtTime(105, t + 0.065);
		pg.gain.setValueAtTime(0.001, t);
		pg.gain.linearRampToValueAtTime(0.24, t + 0.007);
		pg.gain.exponentialRampToValueAtTime(0.001, t + 0.075);
		pop.connect(pg).connect(busSfx);
		pop.start(t); pop.stop(t + 0.08);
		[0.85, 0.94, 1.0, 1.08, 1.16, 1.26].forEach((sc, i) => {
			setTimeout(() => {
				if (!enabled || !ctx || ctx.state !== "running") return;
				if (estilo === "metal") sfxCoinMetal(sc);
				else if (estilo === "classic") sfxCoinClassic(sc);
				else if (estilo === "aqua") sfxCoinAqua(sc);
				else sfxCoinStardew(sc);
			}, 45 + i * 58);
		});
	}
	function sfxMacaco() {
		const t = ctx.currentTime;
		for (let i = 0; i < 3; i++) {
			const st = t + i * 0.11, o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
			o.type = "sawtooth"; f.type = "bandpass"; f.frequency.value = 1400 + i * 180; f.Q.value = 3.2;
			o.frequency.setValueAtTime(620 + i * 70, st);
			o.frequency.exponentialRampToValueAtTime(1280 + i * 110, st + 0.055);
			o.frequency.exponentialRampToValueAtTime(760, st + 0.095);
			g.gain.setValueAtTime(0.001, st);
			g.gain.linearRampToValueAtTime(0.24, st + 0.015);
			g.gain.exponentialRampToValueAtTime(0.001, st + 0.1);
			o.connect(f).connect(g).connect(busSfx);
			o.start(st); o.stop(st + 0.11);
		}
	}
	function sfxArara() {
		const t = ctx.currentTime;
		for (let i = 0; i < 2; i++) {
			const st = t + i * 0.19, o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
			o.type = "sawtooth"; f.type = "bandpass"; f.frequency.value = 1700; f.Q.value = 2.4;
			o.frequency.setValueAtTime(980, st);
			o.frequency.exponentialRampToValueAtTime(1420, st + 0.06);
			o.frequency.exponentialRampToValueAtTime(680, st + 0.16);
			g.gain.setValueAtTime(0.001, st);
			g.gain.linearRampToValueAtTime(0.2, st + 0.02);
			g.gain.exponentialRampToValueAtTime(0.001, st + 0.17);
			o.connect(f).connect(g).connect(busSfx);
			o.start(st); o.stop(st + 0.18);
		}
	}
	function sfxSplash() {
		const t = ctx.currentTime, len = Math.floor(ctx.sampleRate * 0.32);
		const buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
		for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.085));
		const src = ctx.createBufferSource(); src.buffer = buf;
		const flt = ctx.createBiquadFilter();
		flt.type = "bandpass"; flt.frequency.setValueAtTime(950, t); flt.frequency.exponentialRampToValueAtTime(320, t + 0.28);
		const g = ctx.createGain(); g.gain.value = 0.36;
		src.connect(flt).connect(g).connect(busSfx);
		src.start(t);
	}
	function sfxLenda() {
		const t = ctx.currentTime;
		const notes = world === 1 ? [392, 493.88, 587.33, 783.99, 1174.66]
			: world === 2 ? [293.66, 349.23, 440, 523.25, 659.25]
			: [261.63, 329.63, 392, 493.88, 659.25];
		notes.forEach((n, idx) => {
			const st = t + idx * 0.14, o = ctx.createOscillator(), g = ctx.createGain();
			o.type = "triangle"; o.frequency.value = n;
			g.gain.setValueAtTime(0.001, st);
			g.gain.linearRampToValueAtTime(0.15, st + 0.04);
			g.gain.exponentialRampToValueAtTime(0.0008, st + 1.8);
			o.connect(g).connect(busSfx);
			o.start(st); o.stop(st + 1.85);
		});
	}


	// ---------- Lote 2 (21/12/2026): sons de interface e de pesca, feitos em código (sem arquivo de fora) ----------
	function env(g, t, a, peak, d) {
		g.gain.setValueAtTime(0.0001, t);
		g.gain.linearRampToValueAtTime(peak, t + a);
		g.gain.exponentialRampToValueAtTime(0.0001, t + d);
	}
	function tone(f, t, d, peak, type = "sine", f2 = 0, lp = 0) {
		const o = ctx.createOscillator(), g = ctx.createGain();
		o.type = type; o.frequency.setValueAtTime(f, t);
		f2 && o.frequency.exponentialRampToValueAtTime(f2, t + d);
		env(g, t, Math.min(0.012, d / 4), peak, d);
		let n = o;
		if (lp) { const fl = ctx.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = lp; o.connect(fl); n = fl; }
		n.connect(g).connect(busSfx);
		o.start(t); o.stop(t + d + 0.03);
	}
	let noiseBuf = null;
	function noise(t, d, peak, type, f, f2 = 0, q = 0.8) {
		if (!noiseBuf) {
			noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
			const c = noiseBuf.getChannelData(0);
			for (let i = 0; i < c.length; i++) c[i] = Math.random() * 2 - 1;
		}
		const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
		s.buffer = noiseBuf; fl.type = type; fl.Q.value = q;
		fl.frequency.setValueAtTime(f, t);
		f2 && fl.frequency.exponentialRampToValueAtTime(f2, t + d);
		env(g, t, Math.min(0.03, d / 3), peak, d);
		s.connect(fl).connect(g).connect(busSfx);
		s.start(t, Math.random()); s.stop(t + d + 0.03);
	}
	const NEW_SFX = {
		// toque em botão: "toc" de madeira, bem baixo
		clique: (t) => { tone(820, t, 0.05, 0.07, "triangle", 520, 2400); noise(t, 0.03, 0.03, "bandpass", 1800, 0, 2); },
		// arremesso: assobio da linha passando
		arremesso: (t) => { noise(t, 0.42, 0.11, "bandpass", 700, 2600, 1.6); },
		// boia caindo na água: "ploc"
		boia: (t) => { tone(520, t, 0.12, 0.13, "sine", 180); noise(t + 0.01, 0.16, 0.06, "lowpass", 1200, 300); },
		// mordida: dois toques curtos de sino
		mordida: (t) => { tone(1318, t, 0.16, 0.09); tone(1760, t + 0.09, 0.2, 0.08); },
		// molinete: catraca rápida
		molinete: (t) => { for (let i = 0; i < 9; i++) noise(t + i * 0.055, 0.025, 0.05, "highpass", 3200, 0, 1.2); },
		// peixe escapou: duas notas descendo
		escapou: (t) => { tone(523, t, 0.22, 0.08, "triangle"); tone(392, t + 0.13, 0.32, 0.08, "triangle", 330); },
		// peixe raro ou melhor: brilho subindo
		raro: (t) => { [784, 988, 1175, 1568, 1976].forEach((f, i) => tone(f, t + i * 0.07, 0.6, 0.06, "sine")); noise(t, 0.7, 0.025, "highpass", 6000); },
		// compra na loja: caixa registradora calma
		compra: (t) => { tone(1568, t, 0.25, 0.08); tone(2093, t + 0.08, 0.4, 0.08); noise(t, 0.05, 0.05, "bandpass", 2500, 0, 3); },
		// presente diário: fanfarra curta
		presente: (t) => { [523, 659, 784, 1046].forEach((f, i) => tone(f, t + i * 0.09, 0.5, 0.08, "triangle")); },
		// baú: tampa de madeira + moedinhas (n = toque 1, 2, 3...)
		bau: (t, n = 1) => { tone(140, t, 0.12, 0.16, "triangle", 90, 900); noise(t, 0.08, 0.06, "bandpass", 900, 0, 2); tone(880 + n * 110, t + 0.05, 0.25, 0.06); },
		// trovão: ruído grave rolando (no lugar dos 7 osciladores antigos)
		trovao: (t) => { noise(t, 0.35, 0.22, "lowpass", 900, 200); noise(t + 0.15, 2.8, 0.2, "lowpass", 260, 60); noise(t + 0.6, 1.6, 0.1, "lowpass", 180, 70); }
	};
	let lastClickAt = 0;
	function playNew(name, arg) {
		if (!enabled || document.hidden || vol.sfx < 0.02 || !ensure() || ctx.state !== "running" || !NEW_SFX[name]) return;
		NEW_SFX[name](ctx.currentTime + 0.005, arg);
		globalThis.__mmSfx?.push(name);
	}
	// cliques em botões das janelas e do topo (moedas, boia e "!" já têm som próprio)
	addEventListener("click", (e) => {
		const b = e.target.closest?.("button");
		if (!b || b.disabled || b.closest("#mmCoinHit,#mmHook,#strike,#pirateHit,#huntHit,#mmRodHit")) return;
		const now = performance.now();
		if (now - lastClickAt < 70) return;
		lastClickAt = now, playNew("clique");
	}, true);
	// etapas da pesca, compras e presente: olha o jogo 8 vezes por segundo
	let lastPhase = "", lastCatchRef = null, lastCoins = null, lastDaily = null;
	setInterval(() => {
		const g = globalThis.mmGame, S = globalThis.mmCoins?.S;
		if (!g || !enabled) return;
		const ph = g.phase;
		if (ph !== lastPhase) {
			if (ph === "cast") playNew("arremesso");
			else if (ph === "wait" && lastPhase === "cast") playNew("boia");
			else if (ph === "bite") playNew("mordida");
			else if (ph === "reel") playNew("molinete");
			lastPhase = ph;
		}
		const c = g.lastCatch;
		if (c && c !== lastCatchRef) {
			if (lastCatchRef !== null && !document.hidden) {
				if (c.escaped) playNew("escapou");
				else if ((globalThis.mmSpecies?.[c.id]?.rank ?? 0) >= 4) playNew("raro");
			}
			lastCatchRef = c;
		}
		if (S) {
			if (lastCoins !== null && S.coins < lastCoins) playNew("compra");
			lastCoins = S.coins;
			const d = S.daily?.last || "";
			if (lastDaily !== null && d && d !== lastDaily) playNew("presente");
			lastDaily = d;
		}
	}, 125);

	globalThis.mmAudio = {
		setEnabled(on, v) {
			enabled = !!on;
			if (typeof v === "number") masterVol = v;
			if (!enabled) {
				for (const n of Object.values(musicNodes)) n.el.pause();
				if (ctx && ctx.state === "running") ctx.suspend().catch(() => {});
				return;
			}
			if (!ensure()) return;
			applyVolumes();
			setWorld(globalThis.mmWorldNow || 0);
		},
		sync(w, weather) {
			if (!enabled) return;
			setWorld(w);
			if (weather) {
				const isN = (weather.night || 0) > 0.5;
				const rL = weather.shower || 0;
				if (isN !== night || Math.abs(rL - rain) > 0.04) {
					night = isN; rain = rL;
					updateAmbientFilter();
				}
			}
		},
		setVol(k, v) {
			vol[k] = Math.max(0, Math.min(1, +v));
			savePrefs();
			applyVolumes();
		},
		getVol() { return { ...vol }; },
		// sons antigos do jogo (captura, baú, sino da Chalana, lenda) usam este mesmo motor e o volume de Efeitos
		legacy() { return ensure() ? { ctx, bus: busSfx } : null; },
		play: playNew,
		once(key, fn) {
			if (!enabled || seenKeys.has(key)) return;
			seenKeys.add(key);
			if (seenKeys.size > 120) seenKeys.clear();
			fn();
		},
		sfx(name) {
			if (!enabled || document.hidden || vol.sfx < 0.02 || !ensure()) return;
			if (ctx.state !== "running") return;
			if (name === "moeda") {
				const now = performance.now();
				if (now - lastCoinAt < 90) return;
				lastCoinAt = now;
				const pick = COIN_POOL[coinIdx++ % COIN_POOL.length];
				const sc = 0.97 + Math.random() * 0.06;
				if (pick === "c_stardew") sfxCoinStardew(sc);
				else if (pick === "c_classic") sfxCoinClassic(sc);
				else sfxCoinAqua(sc);
			} else if (name === "caixinha") {
				sfxCaixinha(BOX_POOL[boxIdx++ % BOX_POOL.length]);
			} else if (name === "gaivota") playSample("gaivota", 0.95 + Math.random() * 0.12, 0.6);
			else if (name === "arara") sfxArara();
			else if (name === "pirata") playSample("pirata", 1.05 + Math.random() * 0.1, 0.65);
			else if (name === "macaco") sfxMacaco();
			else if (name === "gato") playSample("gato", 0.98 + Math.random() * 0.08, 0.68);
			else if (name === "cachorro") playSample("cachorro", 0.96 + Math.random() * 0.08, 0.74);
			else if (name === "splash") sfxSplash();
			else if (name === "lenda") sfxLenda();
		}
	};

	// Controles de Música / Ambiente / Efeitos nas Configurações
	const prevSettings = globalThis.mmSettings;
	globalThis.mmSettings = () => (prevSettings ? prevSettings() : "") +
		`<div class="mmPrefs mmAudioPrefs"><b>Trilha sonora</b>` +
		`<div class="option"><label for="mmVolMus">Música</label><input id="mmVolMus" type="range" min="0" max="1" step="0.05" value="${vol.music}" oninput="globalThis.mmAudio?.setVol('music',this.value)"></div>` +
		`<div class="option"><label for="mmVolAmb">Ambiente</label><input id="mmVolAmb" type="range" min="0" max="1" step="0.05" value="${vol.amb}" oninput="globalThis.mmAudio?.setVol('amb',this.value)"></div>` +
		`<div class="option"><label for="mmVolSfx">Efeitos</label><input id="mmVolSfx" type="range" min="0" max="1" step="0.05" value="${vol.sfx}" oninput="globalThis.mmAudio?.setVol('sfx',this.value)"></div></div>`;
})();
