"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useLang } from "../LanguageProvider";

// Local-search OPTIMIZATION demo on a bumpy 1D landscape with several local
// maxima and one global maximum. Compare Hill Climbing, Hill Climbing with
// Random Restart, and Simulated Annealing. The goal is to MAXIMIZE f(x).
// Teaching point: plain hill climbing gets stuck in a local optimum; random
// restart and simulated annealing can escape it and find the global optimum.

const W = 520, H = 280;
const PAD = 30;
const X_MIN = 0, X_MAX = 10;

// A deterministic multimodal landscape (several bumps; global peak near x≈7.1).
function f(x) {
  return (
    Math.sin(1.2 * x) * 1.0 +
    Math.sin(2.7 * x + 1) * 0.6 +
    Math.sin(0.5 * x) * 0.8 -
    0.05 * (x - 5) * (x - 5) + 2
  );
}

// precompute landscape bounds for scaling
let F_MIN = Infinity, F_MAX = -Infinity;
for (let i = 0; i <= 400; i++) { const v = f(X_MIN + (X_MAX - X_MIN) * i / 400); if (v < F_MIN) F_MIN = v; if (v > F_MAX) F_MAX = v; }

// mulberry32 seeded RNG for reproducible runs
function rng(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

export default function OptimizationDemo() {
  const { lang } = useLang();
  const canvasRef = useRef(null);
  const [algo, setAlgo] = useState("sa");
  const [running, setRunning] = useState(false);
  const [best, setBest] = useState(null);
  const [curInfo, setCurInfo] = useState(null);
  const rafRef = useRef(0);
  const seedRef = useRef(7);

  const L = {
    id: {
      algo: "Algoritma", run: "▶ Jalankan", reseed: "🎲 Titik awal baru",
      hc: "Hill Climbing", restart: "Hill Climbing + Random Restart", sa: "Simulated Annealing",
      best: "Nilai terbaik", at: "pada x", temp: "Suhu (T)", step: "Langkah",
      goal: "Tujuan: MAKSIMALKAN f(x). Titik = posisi saat ini, garis putus-putus = nilai terbaik sejauh ini.",
      note: "Hill Climbing hanya bergerak bila tetangga LEBIH baik → mudah tersangkut di local optimum. Random Restart mencoba dari banyak titik awal. Simulated Annealing kadang menerima langkah lebih buruk (peluang menurun seiring suhu T turun) sehingga bisa lolos dari local optimum.",
      saFormula: "SA menerima langkah buruk dengan peluang P = exp(Δ/T), Δ<0. T turun perlahan (cooling).",
      peakHint: "Puncak global ada di sekitar x≈7.1. Coba Hill Climbing beberapa kali — sering berhenti di bukit yang salah.",
    },
    en: {
      algo: "Algorithm", run: "▶ Run", reseed: "🎲 New start point",
      hc: "Hill Climbing", restart: "Hill Climbing + Random Restart", sa: "Simulated Annealing",
      best: "Best value", at: "at x", temp: "Temperature (T)", step: "Step",
      goal: "Goal: MAXIMIZE f(x). Dot = current position, dashed line = best value so far.",
      note: "Hill Climbing only moves when a neighbor is BETTER → easily stuck in a local optimum. Random Restart tries many start points. Simulated Annealing sometimes accepts worse moves (probability drops as temperature T cools) so it can escape local optima.",
      saFormula: "SA accepts a worse move with probability P = exp(Δ/T), Δ<0. T decreases slowly (cooling).",
      peakHint: "The global peak is near x≈7.1. Run Hill Climbing a few times — it often stops on the wrong hill.",
    },
  }[lang];

  const xToPx = (x) => PAD + ((x - X_MIN) / (X_MAX - X_MIN)) * (W - 2 * PAD);
  const yToPx = (v) => H - PAD - ((v - F_MIN) / (F_MAX - F_MIN)) * (H - 2 * PAD);

  const drawLandscape = useCallback((ctx) => {
    ctx.clearRect(0, 0, W, H);
    // axes
    ctx.strokeStyle = "rgba(148,163,184,0.5)"; ctx.lineWidth = 1;
    ctx.strokeRect(PAD, PAD, W - 2 * PAD, H - 2 * PAD);
    // curve
    ctx.strokeStyle = "#0ea5e9"; ctx.lineWidth = 2.5; ctx.beginPath();
    for (let i = 0; i <= 400; i++) {
      const x = X_MIN + (X_MAX - X_MIN) * i / 400;
      const px = xToPx(x), py = yToPx(f(x));
      i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.stroke();
  }, []);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx && !running) { drawLandscape(ctx); }
  }, [drawLandscape, running]);

  const run = useCallback(() => {
    if (running) return;
    const ctx = canvasRef.current.getContext("2d");
    const rand = rng(seedRef.current);
    setRunning(true);

    // build the full trajectory first, then animate it
    const traj = []; // {x, v, T, best, bestX}
    const neighbor = (x, scale) => Math.max(X_MIN, Math.min(X_MAX, x + (rand() - 0.5) * scale));

    let bestX = X_MIN + rand() * (X_MAX - X_MIN);
    let bestV = f(bestX);

    if (algo === "hc") {
      let x = bestX, v = bestV;
      for (let i = 0; i < 120; i++) {
        const nx = neighbor(x, 0.6), nv = f(nx);
        if (nv > v) { x = nx; v = nv; }
        if (v > bestV) { bestV = v; bestX = x; }
        traj.push({ x, v, T: null, best: bestV, bestX });
      }
    } else if (algo === "restart") {
      for (let r = 0; r < 6; r++) {
        let x = X_MIN + rand() * (X_MAX - X_MIN), v = f(x);
        for (let i = 0; i < 25; i++) {
          const nx = neighbor(x, 0.6), nv = f(nx);
          if (nv > v) { x = nx; v = nv; }
          if (v > bestV) { bestV = v; bestX = x; }
          traj.push({ x, v, T: null, best: bestV, bestX });
        }
      }
    } else {
      // simulated annealing
      let x = bestX, v = bestV;
      let T = 2.0;
      for (let i = 0; i < 160; i++) {
        const nx = neighbor(x, 1.2), nv = f(nx);
        const d = nv - v;
        if (d > 0 || rand() < Math.exp(d / T)) { x = nx; v = nv; }
        if (v > bestV) { bestV = v; bestX = x; }
        traj.push({ x, v, T, best: bestV, bestX });
        T *= 0.97; // cooling
      }
    }

    let i = 0;
    const tick = () => {
      const s = traj[i];
      drawLandscape(ctx);
      // best-so-far dashed line
      ctx.strokeStyle = "rgba(52,211,153,0.9)"; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(PAD, yToPx(s.best)); ctx.lineTo(W - PAD, yToPx(s.best)); ctx.stroke(); ctx.setLineDash([]);
      // best point marker
      ctx.fillStyle = "#16a34a"; ctx.beginPath(); ctx.arc(xToPx(s.bestX), yToPx(s.best), 5, 0, Math.PI * 2); ctx.fill();
      // current point
      ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(xToPx(s.x), yToPx(s.v), 6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5; ctx.stroke();

      setCurInfo({ step: i + 1, total: traj.length, x: s.x, v: s.v, T: s.T });
      setBest({ v: s.best, x: s.bestX });

      i += 2;
      if (i < traj.length) { rafRef.current = requestAnimationFrame(tick); }
      else setRunning(false);
    };
    tick();
  }, [running, algo, drawLandscape]);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const algos = [["hc", L.hc], ["restart", L.restart], ["sa", L.sa]];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500">{L.algo}:</span>
        {algos.map(([k, label]) => (
          <button key={k} onClick={() => setAlgo(k)} disabled={running}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition disabled:opacity-50 ${algo === k ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
            {label}
          </button>
        ))}
      </div>

      <canvas ref={canvasRef} width={W} height={H}
        className="mx-auto block w-full max-w-[520px] rounded-lg border border-slate-200" style={{ aspectRatio: `${W}/${H}` }} />
      <p className="mt-2 text-xs text-slate-400">{L.goal}</p>

      <div className="mt-3 flex flex-wrap gap-2">
        <button onClick={run} disabled={running} className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-50">{L.run}</button>
        <button onClick={() => { seedRef.current = Math.floor(Math.random() * 1e9); }} disabled={running} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50">{L.reseed}</button>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-lg bg-slate-50 p-2"><div className="text-xs text-slate-500">{L.best}</div><div className="text-lg font-bold text-green-600">{best ? best.v.toFixed(3) : "—"}</div></div>
        <div className="rounded-lg bg-slate-50 p-2"><div className="text-xs text-slate-500">{L.at}</div><div className="text-lg font-bold text-slate-700">{best ? best.x.toFixed(2) : "—"}</div></div>
        <div className="rounded-lg bg-slate-50 p-2"><div className="text-xs text-slate-500">{algo === "sa" ? L.temp : L.step}</div><div className="text-lg font-bold text-amber-600">{curInfo ? (algo === "sa" && curInfo.T != null ? curInfo.T.toFixed(2) : `${curInfo.step}/${curInfo.total}`) : "—"}</div></div>
      </div>

      <div className="mt-3 rounded-xl border border-brand-200 bg-brand-50 p-3 text-xs text-brand-800"><span className="font-semibold">💡 </span>{L.note}</div>
      {algo === "sa" && <p className="mt-2 text-xs text-slate-500">{L.saFormula}</p>}
      <p className="mt-2 text-xs text-slate-500">{L.peakHint}</p>
    </div>
  );
}
