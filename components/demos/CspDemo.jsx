"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useLang } from "../LanguageProvider";

// Constraint Satisfaction Problem (CSP) demo: MAP COLORING. Color the regions so
// that no two adjacent regions share a color (the constraint). Solved with
// backtracking search; optionally with forward-checking (constraint propagation)
// so students see how propagation prunes bad choices earlier.
// Variables = regions, Domain = {colors}, Constraints = adjacent != adjacent.

// A small original "island map" of 7 regions laid out on a canvas, with an
// adjacency list. Regions are drawn as circles connected by edges (a planar
// graph) — the classic map-coloring abstraction.
const REGIONS = [
  { id: 0, name: "A", x: 110, y: 70 },
  { id: 1, name: "B", x: 250, y: 55 },
  { id: 2, name: "C", x: 390, y: 80 },
  { id: 3, name: "D", x: 170, y: 170 },
  { id: 4, name: "E", x: 320, y: 175 },
  { id: 5, name: "F", x: 90, y: 250 },
  { id: 6, name: "G", x: 400, y: 250 },
];
const EDGES = [
  [0, 1], [1, 2], [0, 3], [1, 3], [1, 4], [2, 4],
  [3, 4], [3, 5], [0, 5], [4, 6], [2, 6], [5, 3],
];
const COLORS = ["#ef4444", "#38bdf8", "#34d399", "#fbbf24"]; // red, blue, green, amber
const W = 500, H = 320;

function adjacencyOf() {
  const adj = REGIONS.map(() => []);
  for (const [a, b] of EDGES) { adj[a].push(b); adj[b].push(a); }
  return adj;
}

export default function CspDemo() {
  const { lang } = useLang();
  const canvasRef = useRef(null);
  const [numColors, setNumColors] = useState(3);
  const [forwardCheck, setForwardCheck] = useState(true);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState(null); // 'solved' | 'failed' | null
  const [steps, setSteps] = useState(0);
  const framesRef = useRef([]); // array of color-assignment snapshots to animate
  const rafRef = useRef(0);
  const adj = useRef(adjacencyOf()).current;

  const L = {
    id: {
      colors: "Jumlah warna", fc: "Forward checking (propagasi)", run: "▶ Selesaikan (backtracking)", reset: "↺ Reset",
      solved: "✅ Terpecahkan", failed: "❌ Tidak ada solusi dengan jumlah warna ini", steps: "Langkah backtracking",
      intro: "CSP: beri warna tiap wilayah agar TIDAK ada dua wilayah bertetangga berwarna sama.",
      note: "Variabel = wilayah, Domain = warna, Constraint = wilayah bertetangga harus beda warna. Backtracking mencoba warna satu per satu & mundur saat buntu. Forward checking membuang warna yang melanggar dari tetangga lebih awal → lebih sedikit langkah.",
      tip: "Coba 2 warna → sering gagal (graf butuh ≥3). Nyalakan/matikan forward checking & bandingkan jumlah langkah.",
    },
    en: {
      colors: "Number of colors", fc: "Forward checking (propagation)", run: "▶ Solve (backtracking)", reset: "↺ Reset",
      solved: "✅ Solved", failed: "❌ No solution with this many colors", steps: "Backtracking steps",
      intro: "CSP: color each region so that NO two adjacent regions share the same color.",
      note: "Variables = regions, Domain = colors, Constraint = adjacent regions must differ. Backtracking tries colors one by one & backtracks on dead ends. Forward checking prunes conflicting colors from neighbors early → fewer steps.",
      tip: "Try 2 colors → often fails (this graph needs ≥3). Toggle forward checking & compare the step count.",
    },
  }[lang];

  const draw = useCallback((assign) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);
    // edges
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
    for (const [a, b] of EDGES) {
      ctx.beginPath(); ctx.moveTo(REGIONS[a].x, REGIONS[a].y); ctx.lineTo(REGIONS[b].x, REGIONS[b].y); ctx.stroke();
    }
    // nodes
    for (const r of REGIONS) {
      const c = assign?.[r.id];
      ctx.beginPath(); ctx.arc(r.x, r.y, 24, 0, Math.PI * 2);
      ctx.fillStyle = c != null ? COLORS[c] : "#e2e8f0";
      ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = "#1e293b"; ctx.stroke();
      ctx.fillStyle = c != null ? "#0b1220" : "#64748b";
      ctx.font = "bold 15px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(r.name, r.x, r.y);
    }
    ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
  }, []);

  useEffect(() => { if (!running) draw(null); }, [draw, running, numColors]);

  const solve = useCallback(() => {
    if (running) return;
    setRunning(true);
    setResult(null);
    const frames = [];
    const assign = new Array(REGIONS.length).fill(null);
    let stepCount = 0;

    const ok = (region, color) => adj[region].every((nb) => assign[nb] !== color);

    // backtracking (optionally with forward checking)
    const bt = (idx) => {
      if (idx === REGIONS.length) return true;
      for (let c = 0; c < numColors; c++) {
        if (!ok(idx, c)) continue;
        assign[idx] = c;
        stepCount++;
        frames.push(assign.slice());
        // forward checking: ensure every uncolored neighbor still has a legal color
        let viable = true;
        if (forwardCheck) {
          for (const nb of adj[idx]) {
            if (assign[nb] != null) continue;
            let has = false;
            for (let cc = 0; cc < numColors; cc++) { if (ok(nb, cc)) { has = true; break; } }
            if (!has) { viable = false; break; }
          }
        }
        if (viable && bt(idx + 1)) return true;
        assign[idx] = null; // backtrack
        frames.push(assign.slice());
      }
      return false;
    };

    const solved = bt(0);
    framesRef.current = frames;
    setSteps(stepCount);

    // animate frames
    let i = 0;
    const tick = () => {
      draw(framesRef.current[i]);
      i += 1;
      if (i < framesRef.current.length) rafRef.current = requestAnimationFrame(tick);
      else { draw(solved ? framesRef.current[framesRef.current.length - 1] : null); setResult(solved ? "solved" : "failed"); setRunning(false); }
    };
    if (frames.length) tick(); else { setResult(solved ? "solved" : "failed"); setRunning(false); }
  }, [running, numColors, forwardCheck, draw, adj]);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="mb-3 text-sm text-slate-600">{L.intro}</p>

      <div className="mb-3 flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-xs font-semibold text-slate-600">
          {L.colors}:
          <select value={numColors} onChange={(e) => setNumColors(Number(e.target.value))} disabled={running} className="rounded-md border border-slate-300 px-2 py-1 text-sm disabled:opacity-50">
            {[2, 3, 4].map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
        <label className="flex items-center gap-2 text-xs font-semibold text-slate-600">
          <input type="checkbox" checked={forwardCheck} onChange={(e) => setForwardCheck(e.target.checked)} disabled={running} className="accent-brand-600" />
          {L.fc}
        </label>
        {/* color legend */}
        <div className="ml-auto flex gap-1.5">
          {COLORS.slice(0, numColors).map((c, i) => <span key={i} className="h-4 w-4 rounded-full border border-slate-300" style={{ background: c }} />)}
        </div>
      </div>

      <canvas ref={canvasRef} width={W} height={H}
        className="mx-auto block w-full max-w-[500px] rounded-lg border border-slate-200" style={{ aspectRatio: `${W}/${H}` }} />

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button onClick={solve} disabled={running} className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-50">{L.run}</button>
        <button onClick={() => { draw(null); setResult(null); setSteps(0); }} disabled={running} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50">{L.reset}</button>
        <span className="ml-auto text-sm font-semibold text-slate-600">{L.steps}: <span className="text-brand-600">{steps}</span></span>
      </div>

      {result && (
        <div className={`mt-3 rounded-lg p-3 text-sm font-semibold ${result === "solved" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
          {result === "solved" ? L.solved : L.failed}
        </div>
      )}

      <div className="mt-3 rounded-xl border border-brand-200 bg-brand-50 p-3 text-xs text-brand-800"><span className="font-semibold">💡 </span>{L.note}</div>
      <p className="mt-2 text-xs text-slate-500">{L.tip}</p>
    </div>
  );
}
