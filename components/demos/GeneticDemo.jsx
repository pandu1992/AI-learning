"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useLang } from "../LanguageProvider";

// Genetic Algorithm (GA) demo on the SAME multimodal 1D landscape used by the
// local-search demo, so students can compare: a POPULATION of candidate
// solutions evolves via selection + crossover + mutation, and the best fitness
// climbs toward the global optimum. Pure canvas 2D, seeded RNG, step/speed
// controls consistent with the hill-climbing / search / CSP demos.

const W = 520, H = 280, PAD = 30;
const X_MIN = 0, X_MAX = 10;

// same landscape as OptimizationDemo (global peak x≈2.37, f≈3.23)
function f(x) {
  return (
    Math.sin(1.2 * x) * 1.0 +
    Math.sin(2.7 * x + 1) * 0.6 +
    Math.sin(0.5 * x) * 0.8 -
    0.05 * (x - 5) * (x - 5) + 2
  );
}
const GLOBAL_X = 2.37;

let F_MIN = Infinity, F_MAX = -Infinity;
for (let i = 0; i <= 400; i++) { const v = f(X_MIN + (X_MAX - X_MIN) * i / 400); if (v < F_MIN) F_MIN = v; if (v > F_MAX) F_MAX = v; }

function rng(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

const POP = 14;      // population size
const GENERATIONS = 40;

export default function GeneticDemo() {
  const { lang } = useLang();
  const canvasRef = useRef(null);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState("normal");
  const [mutRate, setMutRate] = useState(0.15);
  const [info, setInfo] = useState(null); // {gen, best, bestX, avg}
  const genRef = useRef([]);   // array of generations: each = [{x,v}]
  const idxRef = useRef(0);
  const timerRef = useRef(0);
  const seedRef = useRef(7);
  const mutRef = useRef(0.15);
  useEffect(() => { mutRef.current = mutRate; }, [mutRate]);

  const L = {
    id: {
      run: "▶ Jalankan", pause: "⏸ Jeda", step: "⏭ Langkah", reset: "↺ Reset", reseed: "🎲 Populasi baru",
      speed: "Kecepatan", slow: "Lambat", normal: "Sedang", fast: "Cepat",
      mut: "Laju mutasi", gen: "Generasi", best: "Fitness terbaik", at: "pada x", avg: "Rata-rata",
      goal: "GA mengevolusi POPULASI titik (oranye). Hijau = individu terbaik. Tujuan: maksimalkan f(x).",
      note: "Genetic Algorithm: (1) Seleksi — individu lebih bugar lebih mungkin jadi induk; (2) Crossover — gabungkan dua induk; (3) Mutasi — ubah acak kecil. Berbeda dari Hill Climbing yang satu titik, GA menjaga banyak kandidat sehingga lebih tahan terhadap local optimum.",
      formula: "Mutasi: x' = x + N(0, σ). Seleksi turnamen: ambil yang terbaik dari beberapa kandidat acak.",
      tip: "Mutasi terlalu kecil → terjebak; terlalu besar → acak (tak konvergen). Coba 0.05 vs 0.4.",
    },
    en: {
      run: "▶ Run", pause: "⏸ Pause", step: "⏭ Step", reset: "↺ Reset", reseed: "🎲 New population",
      speed: "Speed", slow: "Slow", normal: "Normal", fast: "Fast",
      mut: "Mutation rate", gen: "Generation", best: "Best fitness", at: "at x", avg: "Average",
      goal: "GA evolves a POPULATION of points (amber). Green = the best individual. Goal: maximize f(x).",
      note: "Genetic Algorithm: (1) Selection — fitter individuals more likely to be parents; (2) Crossover — combine two parents; (3) Mutation — small random change. Unlike single-point Hill Climbing, GA keeps many candidates so it's more robust to local optima.",
      formula: "Mutation: x' = x + N(0, σ). Tournament selection: take the best of a few random candidates.",
      tip: "Too little mutation → stuck; too much → random (no convergence). Try 0.05 vs 0.4.",
    },
  }[lang];

  const xToPx = (x) => PAD + ((x - X_MIN) / (X_MAX - X_MIN)) * (W - 2 * PAD);
  const yToPx = (v) => H - PAD - ((v - F_MIN) / (F_MAX - F_MIN)) * (H - 2 * PAD);

  const drawLandscape = useCallback((ctx) => {
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(148,163,184,0.5)"; ctx.lineWidth = 1; ctx.strokeRect(PAD, PAD, W - 2 * PAD, H - 2 * PAD);
    ctx.strokeStyle = "#0ea5e9"; ctx.lineWidth = 2.5; ctx.beginPath();
    for (let i = 0; i <= 400; i++) { const x = X_MIN + (X_MAX - X_MIN) * i / 400; const px = xToPx(x), py = yToPx(f(x)); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.stroke();
    // global peak marker
    const gx = xToPx(GLOBAL_X), gy = yToPx(f(GLOBAL_X));
    ctx.fillStyle = "#16a34a"; ctx.beginPath(); ctx.moveTo(gx, gy - 14); ctx.lineTo(gx - 6, gy - 26); ctx.lineTo(gx + 6, gy - 26); ctx.closePath(); ctx.fill();
  }, []);

  // build all generations up front (pure), then replay
  const buildGenerations = useCallback(() => {
    const rand = rng(seedRef.current);
    const gauss = () => { let u = 0, v = 0; while (!u) u = rand(); while (!v) v = rand(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
    const clamp = (x) => Math.max(X_MIN, Math.min(X_MAX, x));
    let pop = Array.from({ length: POP }, () => { const x = X_MIN + rand() * (X_MAX - X_MIN); return { x, v: f(x) }; });
    const gens = [pop.map((p) => ({ ...p }))];
    const pick = () => { // tournament selection (size 3)
      let b = pop[Math.floor(rand() * POP)];
      for (let k = 0; k < 2; k++) { const c = pop[Math.floor(rand() * POP)]; if (c.v > b.v) b = c; }
      return b;
    };
    for (let g = 0; g < GENERATIONS; g++) {
      const next = [];
      // elitism: keep current best
      const elite = pop.reduce((a, b) => (b.v > a.v ? b : a));
      next.push({ ...elite });
      while (next.length < POP) {
        const p1 = pick(), p2 = pick();
        let cx = (p1.x + p2.x) / 2;                 // crossover (blend)
        cx = clamp(cx + gauss() * mutRef.current);  // mutation
        next.push({ x: cx, v: f(cx) });
      }
      pop = next;
      gens.push(pop.map((p) => ({ ...p })));
    }
    genRef.current = gens;
    idxRef.current = 0;
    return gens;
  }, []);

  const renderAt = useCallback(() => {
    const gens = genRef.current;
    if (!gens.length) return true;
    const i = Math.min(idxRef.current, gens.length - 1);
    const pop = gens[i];
    const ctx = canvasRef.current.getContext("2d");
    drawLandscape(ctx);
    let best = pop[0];
    let sum = 0;
    for (const p of pop) { sum += p.v; if (p.v > best.v) best = p; }
    // individuals (amber)
    for (const p of pop) { ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(xToPx(p.x), yToPx(p.v), 4.5, 0, Math.PI * 2); ctx.fill(); }
    // best (green)
    ctx.fillStyle = "#16a34a"; ctx.beginPath(); ctx.arc(xToPx(best.x), yToPx(best.v), 7, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = "#fff"; ctx.stroke();
    setInfo({ gen: i, best: best.v, bestX: best.x, avg: sum / pop.length });
    return i >= gens.length - 1;
  }, [drawLandscape]);

  const delay = { slow: 420, normal: 180, fast: 60 }[speed];

  const play = useCallback(() => {
    if (running) return;
    if (!genRef.current.length || idxRef.current >= genRef.current.length - 1) buildGenerations();
    setRunning(true);
    const advance = () => { const done = renderAt(); if (done) { setRunning(false); return; } idxRef.current += 1; timerRef.current = setTimeout(advance, delay); };
    advance();
  }, [running, buildGenerations, renderAt, delay]);

  const pause = useCallback(() => { clearTimeout(timerRef.current); setRunning(false); }, []);
  const stepOnce = useCallback(() => { if (running) return; if (!genRef.current.length) buildGenerations(); const done = renderAt(); if (!done) idxRef.current += 1; }, [running, buildGenerations, renderAt]);
  const resetRun = useCallback(() => { clearTimeout(timerRef.current); setRunning(false); genRef.current = []; idxRef.current = 0; setInfo(null); const ctx = canvasRef.current?.getContext("2d"); if (ctx) drawLandscape(ctx); }, [drawLandscape]);

  useEffect(() => { resetRun(); }, [mutRate, resetRun]);
  useEffect(() => () => clearTimeout(timerRef.current), []);
  useEffect(() => { const ctx = canvasRef.current?.getContext("2d"); if (ctx && !running && !genRef.current.length) drawLandscape(ctx); }, [drawLandscape, running]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <canvas ref={canvasRef} width={W} height={H} className="mx-auto block w-full max-w-[520px] rounded-lg border border-slate-200" style={{ aspectRatio: `${W}/${H}` }} />
      <p className="mt-2 text-xs text-slate-400">{L.goal}</p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {!running ? (
          <button onClick={play} className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">{L.run}</button>
        ) : (
          <button onClick={pause} className="rounded-lg border border-amber-400 px-4 py-2 text-sm font-semibold text-amber-700 hover:bg-amber-50">{L.pause}</button>
        )}
        <button onClick={stepOnce} disabled={running} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50">{L.step}</button>
        <button onClick={resetRun} disabled={running} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50">↺</button>
        <button onClick={() => { seedRef.current = Math.floor(Math.random() * 1e9); resetRun(); }} disabled={running} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50">{L.reseed}</button>
        <label className="ml-auto flex items-center gap-2 text-xs font-semibold text-slate-500">
          {L.speed}:
          <select value={speed} onChange={(e) => setSpeed(e.target.value)} className="rounded-md border border-slate-300 px-2 py-1 text-sm">
            <option value="slow">{L.slow}</option><option value="normal">{L.normal}</option><option value="fast">{L.fast}</option>
          </select>
        </label>
      </div>

      <label className="mt-3 block">
        <span className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-500"><span>{L.mut}</span><span className="font-mono text-slate-700">{mutRate.toFixed(2)}</span></span>
        <input type="range" min={0.03} max={0.6} step={0.01} value={mutRate} onChange={(e) => setMutRate(Number(e.target.value))} disabled={running} className="w-full accent-brand-500 disabled:opacity-50" />
      </label>

      <div className="mt-3 grid grid-cols-4 gap-2 text-center">
        <div className="rounded-lg bg-slate-50 p-2"><div className="text-xs text-slate-500">{L.gen}</div><div className="text-lg font-bold text-slate-700">{info ? `${info.gen}/${GENERATIONS}` : "—"}</div></div>
        <div className="rounded-lg bg-slate-50 p-2"><div className="text-xs text-slate-500">{L.best}</div><div className="text-lg font-bold text-green-600">{info ? info.best.toFixed(3) : "—"}</div></div>
        <div className="rounded-lg bg-slate-50 p-2"><div className="text-xs text-slate-500">{L.at}</div><div className="text-lg font-bold text-slate-700">{info ? info.bestX.toFixed(2) : "—"}</div></div>
        <div className="rounded-lg bg-slate-50 p-2"><div className="text-xs text-slate-500">{L.avg}</div><div className="text-lg font-bold text-amber-600">{info ? info.avg.toFixed(2) : "—"}</div></div>
      </div>

      <div className="mt-3 rounded-xl border border-brand-200 bg-brand-50 p-3 text-xs text-brand-800"><span className="font-semibold">💡 </span>{L.note}</div>
      <p className="mt-2 text-xs text-slate-500">{L.formula}</p>
      <p className="mt-1 text-xs text-slate-500">{L.tip}</p>
    </div>
  );
}
