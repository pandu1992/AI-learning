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

// A deterministic multimodal landscape. It has several LOCAL maxima
// (x≈0.73, 2.37, 5.08, 6.93) with the GLOBAL maximum at x≈2.37 (f≈3.23).
// Hill Climbing starts fixed near a local hill (x≈6.0) so it reliably climbs to
// the local peak x≈6.93 and gets STUCK — missing the global peak. Simulated
// Annealing / Random Restart can escape and reach x≈2.37.
function f(x) {
  return (
    Math.sin(1.2 * x) * 1.0 +
    Math.sin(2.7 * x + 1) * 0.6 +
    Math.sin(0.5 * x) * 0.8 -
    0.05 * (x - 5) * (x - 5) + 2
  );
}

// Fixed start so the "trapped in local optimum" behavior is reproducible.
const HC_START = 6.0;      // climbs to local peak x≈6.93 (misses global x≈2.37)
const GLOBAL_X = 2.37;     // for the "global peak" reference marker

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
  const [speed, setSpeed] = useState("normal"); // slow | normal | fast
  const rafRef = useRef(0);
  const timerRef = useRef(0);
  const seedRef = useRef(7);
  // precomputed trajectory + playback cursor (for step/auto playback)
  const trajRef = useRef([]);
  const idxRef = useRef(0);

  const L = {
    id: {
      algo: "Algoritma", run: "▶ Jalankan", reseed: "🎲 Titik awal baru",
      speed: "Kecepatan", slow: "Lambat", normal: "Sedang", fast: "Cepat",
      step: "⏭ Langkah", pause: "⏸ Jeda", global: "Puncak global", stepLbl: "Langkah",
      stuckMsg: "Hill Climbing terjebak di local optimum (tak ada tetangga yang lebih baik).",
      worseMsg: "Simulated Annealing menerima langkah LEBIH BURUK untuk keluar dari bukit lokal.",
      hc: "Hill Climbing", restart: "Hill Climbing + Random Restart", sa: "Simulated Annealing",
      best: "Nilai terbaik", at: "pada x", temp: "Suhu (T)", step: "Langkah",
      goal: "Tujuan: MAKSIMALKAN f(x). Titik = posisi saat ini, garis putus-putus = nilai terbaik sejauh ini.",
      note: "Hill Climbing hanya bergerak bila tetangga LEBIH baik → mudah tersangkut di local optimum. Random Restart mencoba dari banyak titik awal. Simulated Annealing kadang menerima langkah lebih buruk (peluang menurun seiring suhu T turun) sehingga bisa lolos dari local optimum.",
      saFormula: "SA menerima langkah buruk dengan peluang P = exp(Δ/T), Δ<0. T turun perlahan (cooling).",
      peakHint: "Puncak global ada di sekitar x≈7.1. Coba Hill Climbing beberapa kali — sering berhenti di bukit yang salah.",
    },
    en: {
      algo: "Algorithm", run: "▶ Run", reseed: "🎲 New start point",
      speed: "Speed", slow: "Slow", normal: "Normal", fast: "Fast",
      step: "⏭ Step", pause: "⏸ Pause", global: "Global peak", stepLbl: "Step",
      stuckMsg: "Hill Climbing is stuck in a local optimum (no better neighbor).",
      worseMsg: "Simulated Annealing accepted a WORSE move to escape the local hill.",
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
    // global-peak reference marker (so students see the target)
    const gx = xToPx(GLOBAL_X), gy = yToPx(f(GLOBAL_X));
    ctx.fillStyle = "#16a34a";
    ctx.beginPath(); ctx.moveTo(gx, gy - 14); ctx.lineTo(gx - 6, gy - 26); ctx.lineTo(gx + 6, gy - 26); ctx.closePath(); ctx.fill();
    ctx.font = "10px sans-serif"; ctx.fillStyle = "#16a34a"; ctx.textAlign = "center";
    ctx.fillText(L.global, gx, gy - 30); ctx.textAlign = "left";
  }, [L.global]);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx && !running) { drawLandscape(ctx); }
  }, [drawLandscape, running]);

  // Build the full trajectory (pure). HC & SA start at the FIXED HC_START so the
  // local-optimum trap is reproducible; Random Restart samples several starts.
  const buildTrajectory = useCallback(() => {
    const rand = rng(seedRef.current);
    const traj = []; // {x, v, T, best, bestX, note}
    const neighbor = (x, scale) => Math.max(X_MIN, Math.min(X_MAX, x + (rand() - 0.5) * scale));

    if (algo === "hc") {
      let x = HC_START, v = f(x), bestX = x, bestV = v;
      traj.push({ x, v, T: null, best: bestV, bestX });
      for (let i = 0; i < 40; i++) {
        const nx = neighbor(x, 0.5), nv = f(nx);
        const moved = nv > v;
        if (moved) { x = nx; v = nv; }
        if (v > bestV) { bestV = v; bestX = x; }
        traj.push({ x, v, T: null, best: bestV, bestX, stuck: !moved });
      }
    } else if (algo === "restart") {
      let bestX = HC_START, bestV = f(HC_START);
      const starts = [HC_START, 1.0, 4.0, 8.5, 2.0];
      for (const s0 of starts) {
        let x = s0, v = f(x);
        traj.push({ x, v, T: null, best: bestV, bestX, restart: true });
        for (let i = 0; i < 14; i++) {
          const nx = neighbor(x, 0.5), nv = f(nx);
          if (nv > v) { x = nx; v = nv; }
          if (v > bestV) { bestV = v; bestX = x; }
          traj.push({ x, v, T: null, best: bestV, bestX });
        }
      }
    } else {
      let x = HC_START, v = f(x), bestX = x, bestV = v, T = 2.0;
      traj.push({ x, v, T, best: bestV, bestX });
      for (let i = 0; i < 90; i++) {
        const nx = neighbor(x, 1.3), nv = f(nx);
        const d = nv - v;
        const accepted = d > 0 || rand() < Math.exp(d / T);
        if (accepted) { x = nx; v = nv; }
        if (v > bestV) { bestV = v; bestX = x; }
        traj.push({ x, v, T, best: bestV, bestX, worse: accepted && d < 0 });
        T *= 0.955; // cooling
      }
    }
    return traj;
  }, [algo]);

  const renderFrame = useCallback((s) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx || !s) return;
    drawLandscape(ctx);
    // best-so-far dashed line
    ctx.strokeStyle = "rgba(52,211,153,0.9)"; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(PAD, yToPx(s.best)); ctx.lineTo(W - PAD, yToPx(s.best)); ctx.stroke(); ctx.setLineDash([]);
    // best point marker (green)
    ctx.fillStyle = "#16a34a"; ctx.beginPath(); ctx.arc(xToPx(s.bestX), yToPx(s.best), 5, 0, Math.PI * 2); ctx.fill();
    // current point (amber)
    ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(xToPx(s.x), yToPx(s.v), 7, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = "#fff"; ctx.stroke();
  }, [drawLandscape]);

  const showAt = useCallback((i) => {
    const traj = trajRef.current;
    if (!traj.length) return;
    const clamped = Math.max(0, Math.min(i, traj.length - 1));
    idxRef.current = clamped;
    const s = traj[clamped];
    renderFrame(s);
    setCurInfo({ step: clamped + 1, total: traj.length, x: s.x, v: s.v, T: s.T, stuck: s.stuck, worse: s.worse });
    setBest({ v: s.best, x: s.bestX });
  }, [renderFrame]);

  const delay = { slow: 420, normal: 180, fast: 60 }[speed];

  const play = useCallback(() => {
    if (running) return;
    // (re)build if we're at the start or finished
    if (!trajRef.current.length || idxRef.current >= trajRef.current.length - 1) {
      trajRef.current = buildTrajectory();
      idxRef.current = 0;
    }
    setRunning(true);
    const advance = () => {
      showAt(idxRef.current);
      if (idxRef.current >= trajRef.current.length - 1) { setRunning(false); return; }
      idxRef.current += 1;
      timerRef.current = setTimeout(advance, delay);
    };
    advance();
  }, [running, buildTrajectory, showAt, delay]);

  const pause = useCallback(() => { clearTimeout(timerRef.current); setRunning(false); }, []);

  const stepOnce = useCallback(() => {
    if (running) return;
    if (!trajRef.current.length || idxRef.current >= trajRef.current.length - 1) {
      trajRef.current = buildTrajectory();
      idxRef.current = 0;
      showAt(0);
      return;
    }
    idxRef.current += 1;
    showAt(idxRef.current);
  }, [running, buildTrajectory, showAt]);

  // rebuild when algorithm changes
  const resetPlayback = useCallback(() => {
    clearTimeout(timerRef.current);
    setRunning(false);
    trajRef.current = [];
    idxRef.current = 0;
    setCurInfo(null); setBest(null);
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx) drawLandscape(ctx);
  }, [drawLandscape]);

  useEffect(() => { resetPlayback(); }, [algo, resetPlayback]);
  useEffect(() => () => clearTimeout(timerRef.current), []);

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

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {!running ? (
          <button onClick={play} className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">{L.run}</button>
        ) : (
          <button onClick={pause} className="rounded-lg border border-amber-400 px-4 py-2 text-sm font-semibold text-amber-700 hover:bg-amber-50">{L.pause}</button>
        )}
        <button onClick={stepOnce} disabled={running} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50">{L.step}</button>
        <button onClick={resetPlayback} disabled={running} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50">↺</button>
        <label className="ml-auto flex items-center gap-2 text-xs font-semibold text-slate-500">
          {L.speed}:
          <select value={speed} onChange={(e) => setSpeed(e.target.value)} className="rounded-md border border-slate-300 px-2 py-1 text-sm">
            <option value="slow">{L.slow}</option>
            <option value="normal">{L.normal}</option>
            <option value="fast">{L.fast}</option>
          </select>
        </label>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2 text-center">
        <div className="rounded-lg bg-slate-50 p-2"><div className="text-xs text-slate-500">{L.best}</div><div className="text-lg font-bold text-green-600">{best ? best.v.toFixed(3) : "—"}</div></div>
        <div className="rounded-lg bg-slate-50 p-2"><div className="text-xs text-slate-500">{L.at}</div><div className="text-lg font-bold text-slate-700">{best ? best.x.toFixed(2) : "—"}</div></div>
        <div className="rounded-lg bg-slate-50 p-2"><div className="text-xs text-slate-500">{L.stepLbl}</div><div className="text-lg font-bold text-slate-700">{curInfo ? `${curInfo.step}/${curInfo.total}` : "—"}</div></div>
        <div className="rounded-lg bg-slate-50 p-2"><div className="text-xs text-slate-500">{algo === "sa" ? L.temp : "f(x)"}</div><div className="text-lg font-bold text-amber-600">{curInfo ? (algo === "sa" && curInfo.T != null ? curInfo.T.toFixed(2) : curInfo.v.toFixed(2)) : "—"}</div></div>
      </div>

      {curInfo?.stuck && algo === "hc" && (
        <div className="mt-3 rounded-lg bg-amber-50 p-2 text-center text-xs font-semibold text-amber-700">⚠️ {L.stuckMsg}</div>
      )}
      {curInfo?.worse && algo === "sa" && (
        <div className="mt-3 rounded-lg bg-sky-50 p-2 text-center text-xs font-semibold text-sky-700">↕️ {L.worseMsg}</div>
      )}

      <div className="mt-3 rounded-xl border border-brand-200 bg-brand-50 p-3 text-xs text-brand-800"><span className="font-semibold">💡 </span>{L.note}</div>
      {algo === "sa" && <p className="mt-2 text-xs text-slate-500">{L.saFormula}</p>}
      <p className="mt-2 text-xs text-slate-500">{L.peakHint}</p>
    </div>
  );
}
