"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useLang } from "../LanguageProvider";

// Pathfinding search demo: BFS, DFS, Greedy Best-First, and A* on a grid maze.
// Pure canvas 2D. Students click to toggle walls, then watch each algorithm
// expand nodes (explored = light, frontier = amber) and draw the final path.
// Teaching point: BFS/A* find shortest paths; DFS/Greedy may not; A* explores
// far fewer nodes than BFS thanks to the heuristic.

const COLS = 20;
const ROWS = 14;
const CELL = 26;

// 4-neighbour grid moves
const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];

function makeGrid() {
  // deterministic starter walls (a simple maze-ish layout)
  const walls = new Set();
  const add = (x, y) => walls.add(`${x},${y}`);
  for (let y = 2; y < 10; y++) add(6, y);
  for (let x = 6; x < 15; x++) add(x, 9);
  for (let y = 4; y < 12; y++) add(13, y);
  for (let x = 2; x < 10; x++) add(x, 4);
  return walls;
}

const START = [1, 1];
const GOAL = [18, 12];

export default function SearchPathDemo() {
  const { lang } = useLang();
  const canvasRef = useRef(null);
  const [walls, setWalls] = useState(() => makeGrid());
  const [algo, setAlgo] = useState("astar");
  const [running, setRunning] = useState(false);
  const [stats, setStats] = useState({ explored: 0, pathLen: 0, found: null });
  const [speed, setSpeed] = useState("normal"); // slow | normal | fast
  const timerRef = useRef(0);
  // precomputed run + playback cursor (for step/auto playback)
  const planRef = useRef(null); // { exploredOrder, path, found }
  const idxRef = useRef(0);
  const exploredSetRef = useRef(new Set());
  const stateRef = useRef(null); // live search state for animation
  const rafRef = useRef(0);

  const L = {
    id: {
      algo: "Algoritma", run: "▶ Jalankan", pause: "⏸ Jeda", step: "⏭ Langkah", reset: "↺ Reset dinding", clear: "Kosongkan",
      speed: "Kecepatan", slow: "Lambat", normal: "Sedang", fast: "Cepat",
      bfs: "BFS (melebar)", dfs: "DFS (mendalam)", greedy: "Greedy Best-First", astar: "A* (A-star)",
      explored: "Node dijelajahi", pathLen: "Panjang jalur", found: "Jalur ditemukan", notfound: "Tidak ada jalur",
      hint: "Klik sel untuk menamb/menghapus dinding. Hijau = start, merah = tujuan.",
      legend: "Kuning = frontier (antre), biru muda = sudah dijelajahi, ungu = jalur akhir.",
      note: "BFS & A* menjamin jalur terpendek (biaya seragam). DFS & Greedy tidak. A* memakai heuristik (jarak Manhattan) sehingga menjelajah jauh lebih sedikit node daripada BFS.",
      explain: "Semua pencarian membangun 'frontier' (daftar node yang akan dibuka). Bedanya cara memilih node berikutnya: BFS=antrian (FIFO), DFS=tumpukan (LIFO), Greedy=heuristik h(n), A*=g(n)+h(n).",
    },
    en: {
      algo: "Algorithm", run: "▶ Run", pause: "⏸ Pause", step: "⏭ Step", reset: "↺ Reset walls", clear: "Clear",
      speed: "Speed", slow: "Slow", normal: "Normal", fast: "Fast",
      bfs: "BFS (breadth)", dfs: "DFS (depth)", greedy: "Greedy Best-First", astar: "A* (A-star)",
      explored: "Nodes explored", pathLen: "Path length", found: "Path found", notfound: "No path",
      hint: "Click a cell to add/remove a wall. Green = start, red = goal.",
      legend: "Amber = frontier (queued), light blue = explored, purple = final path.",
      note: "BFS & A* guarantee the shortest path (uniform cost). DFS & Greedy do not. A* uses a heuristic (Manhattan distance) so it explores far fewer nodes than BFS.",
      explain: "Every search builds a 'frontier' (nodes to open). The difference is how the next node is chosen: BFS=queue (FIFO), DFS=stack (LIFO), Greedy=heuristic h(n), A*=g(n)+h(n).",
    },
  }[lang];

  const key = (x, y) => `${x},${y}`;
  const isWall = useCallback((x, y, w) => w.has(key(x, y)), []);
  const manhattan = (x, y) => Math.abs(x - GOAL[0]) + Math.abs(y - GOAL[1]);

  // run one full search, producing an ordered list of "explored" steps + path
  const search = useCallback((w, which) => {
    const startK = key(...START), goalK = key(...GOAL);
    const came = new Map();
    const gScore = new Map([[startK, 0]]);
    const exploredOrder = [];
    const inFrontier = new Set([startK]);
    // frontier representations differ per algo
    let frontier = [{ x: START[0], y: START[1], p: 0 }];

    const pop = () => {
      if (which === "dfs") return frontier.pop(); // stack
      if (which === "bfs") return frontier.shift(); // queue
      // greedy / astar: pick min priority
      let bi = 0;
      for (let i = 1; i < frontier.length; i++) if (frontier[i].p < frontier[bi].p) bi = i;
      return frontier.splice(bi, 1)[0];
    };

    let found = false;
    while (frontier.length) {
      const cur = pop();
      const ck = key(cur.x, cur.y);
      inFrontier.delete(ck);
      if (ck === goalK) { found = true; break; }
      exploredOrder.push([cur.x, cur.y]);
      for (const [dx, dy] of DIRS) {
        const nx = cur.x + dx, ny = cur.y + dy;
        if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS) continue;
        if (isWall(nx, ny, w)) continue;
        const nk = key(nx, ny);
        const tentativeG = (gScore.get(ck) ?? Infinity) + 1;
        if (tentativeG < (gScore.get(nk) ?? Infinity)) {
          came.set(nk, ck);
          gScore.set(nk, tentativeG);
        }
        if (!inFrontier.has(nk) && !exploredOrder.some(([ex, ey]) => ex === nx && ey === ny)) {
          let p = 0;
          if (which === "greedy") p = manhattan(nx, ny);
          else if (which === "astar") p = tentativeG + manhattan(nx, ny);
          frontier.push({ x: nx, y: ny, p });
          inFrontier.add(nk);
        }
      }
    }

    // reconstruct path
    const path = [];
    if (found) {
      let ck = goalK;
      path.push(GOAL);
      while (ck !== startK) {
        const prev = came.get(ck);
        if (!prev) break;
        const [px, py] = prev.split(",").map(Number);
        path.push([px, py]);
        ck = prev;
      }
      path.reverse();
    }
    return { exploredOrder, path, found };
  }, [isWall]);

  const draw = useCallback((exploredSet, frontierPath, finalPath) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = COLS * CELL, H = ROWS * CELL;
    ctx.clearRect(0, 0, W, H);
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        let fill = "#f1f5f9";
        if (isWall(x, y, walls)) fill = "#334155";
        else if (finalPath?.has(key(x, y))) fill = "#a78bfa";
        else if (exploredSet?.has(key(x, y))) fill = "#bae6fd";
        ctx.fillStyle = fill;
        ctx.fillRect(x * CELL, y * CELL, CELL - 1, CELL - 1);
      }
    }
    // start & goal
    ctx.fillStyle = "#22c55e"; ctx.fillRect(START[0] * CELL, START[1] * CELL, CELL - 1, CELL - 1);
    ctx.fillStyle = "#ef4444"; ctx.fillRect(GOAL[0] * CELL, GOAL[1] * CELL, CELL - 1, CELL - 1);
  }, [walls, isWall]);

  // redraw static grid when walls change (and not running)
  useEffect(() => { if (!running) draw(null, null, null); }, [walls, running, draw]);

  // ensure a plan exists (compute the search once); reset playback if stale
  const ensurePlan = useCallback(() => {
    if (planRef.current) return planRef.current;
    const p = search(walls, algo);
    planRef.current = p;
    idxRef.current = 0;
    exploredSetRef.current = new Set();
    return p;
  }, [search, walls, algo]);

  // render the current playback position (idxRef). One explored node per step so
  // it's observable. When all explored, draw the final path.
  const renderStep = useCallback(() => {
    const plan = ensurePlan();
    const { exploredOrder, path, found } = plan;
    const i = idxRef.current;
    if (i < exploredOrder.length) {
      exploredSetRef.current.add(key(...exploredOrder[i]));
      draw(exploredSetRef.current, null, null);
      setStats({ explored: i + 1, pathLen: 0, found: null });
      return false; // not done
    }
    // finished exploring -> draw path
    const pathSet = new Set();
    path.forEach(([px, py]) => pathSet.add(key(px, py)));
    draw(exploredSetRef.current, null, found ? pathSet : null);
    setStats({ explored: exploredOrder.length, pathLen: found ? path.length : 0, found });
    return true; // done
  }, [ensurePlan, draw]);

  const delay = { slow: 110, normal: 45, fast: 12 }[speed];

  const play = useCallback(() => {
    ensurePlan();
    setRunning(true);
    const advance = () => {
      const done = renderStep();
      if (done) { setRunning(false); return; }
      idxRef.current += 1;
      timerRef.current = setTimeout(advance, delay);
    };
    advance();
  }, [ensurePlan, renderStep, delay]);

  const pause = useCallback(() => { clearTimeout(timerRef.current); setRunning(false); }, []);

  const stepOnce = useCallback(() => {
    if (running) return;
    const done = renderStep();
    if (!done) idxRef.current += 1;
  }, [running, renderStep]);

  const resetRun = useCallback(() => {
    clearTimeout(timerRef.current);
    setRunning(false);
    planRef.current = null;
    idxRef.current = 0;
    exploredSetRef.current = new Set();
    setStats({ explored: 0, pathLen: 0, found: null });
    draw(null, null, null);
  }, [draw]);

  // recompute plan when algo or walls change
  useEffect(() => { resetRun(); }, [algo, walls, resetRun]);
  useEffect(() => () => clearTimeout(timerRef.current), []);

  const onClick = (e) => {
    if (running) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) / rect.width * COLS);
    const y = Math.floor((e.clientY - rect.top) / rect.height * ROWS);
    if ((x === START[0] && y === START[1]) || (x === GOAL[0] && y === GOAL[1])) return;
    setWalls((w) => {
      const n = new Set(w);
      const k = key(x, y);
      n.has(k) ? n.delete(k) : n.add(k);
      return n;
    });
  };

  const algos = [["bfs", L.bfs], ["dfs", L.dfs], ["greedy", L.greedy], ["astar", L.astar]];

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

      <canvas
        ref={canvasRef}
        width={COLS * CELL}
        height={ROWS * CELL}
        onClick={onClick}
        className="mx-auto block w-full max-w-[520px] cursor-pointer rounded-lg border border-slate-200"
        style={{ aspectRatio: `${COLS}/${ROWS}` }}
      />
      <p className="mt-2 text-xs text-slate-400">{L.hint}</p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {!running ? (
          <button onClick={play} className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">{L.run}</button>
        ) : (
          <button onClick={pause} className="rounded-lg border border-amber-400 px-4 py-2 text-sm font-semibold text-amber-700 hover:bg-amber-50">{L.pause}</button>
        )}
        <button onClick={stepOnce} disabled={running} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50">{L.step}</button>
        <button onClick={resetRun} disabled={running} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50">↺</button>
        <button onClick={() => setWalls(makeGrid())} disabled={running} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50">{L.reset}</button>
        <button onClick={() => setWalls(new Set())} disabled={running} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50">{L.clear}</button>
        <label className="ml-auto flex items-center gap-2 text-xs font-semibold text-slate-500">
          {L.speed}:
          <select value={speed} onChange={(e) => setSpeed(e.target.value)} className="rounded-md border border-slate-300 px-2 py-1 text-sm">
            <option value="slow">{L.slow}</option>
            <option value="normal">{L.normal}</option>
            <option value="fast">{L.fast}</option>
          </select>
        </label>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-lg bg-slate-50 p-2"><div className="text-xs text-slate-500">{L.explored}</div><div className="text-lg font-bold text-sky-600">{stats.explored}</div></div>
        <div className="rounded-lg bg-slate-50 p-2"><div className="text-xs text-slate-500">{L.pathLen}</div><div className="text-lg font-bold text-violet-600">{stats.pathLen || "—"}</div></div>
        <div className="rounded-lg bg-slate-50 p-2"><div className="text-xs text-slate-500">Status</div><div className={`text-sm font-bold ${stats.found === false ? "text-red-500" : "text-green-600"}`}>{stats.found === null ? "—" : stats.found ? L.found : L.notfound}</div></div>
      </div>

      <p className="mt-3 rounded-lg bg-slate-50 p-3 text-xs text-slate-500">{L.legend}</p>
      <div className="mt-2 rounded-xl border border-brand-200 bg-brand-50 p-3 text-xs text-brand-800"><span className="font-semibold">💡 </span>{L.note}</div>
      <p className="mt-2 text-xs text-slate-500">{L.explain}</p>
    </div>
  );
}
