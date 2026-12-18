"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";
import ImmersiveHero from "@/components/immersive/ImmersiveHero";
import { getTheme } from "@/lib/immersiveThemes";

// Summary page for the "Classic AI" family (Search, Optimization, CSP) — groups
// the related demos in one place with concept context, so students see how these
// problem-solving paradigms relate before diving into individual demos.

const GROUPS = [
  {
    key: "search", icon: "🧭",
    id: { title: "Pencarian (Search)", desc: "Menemukan jalur/urutan aksi dari keadaan awal ke tujuan di ruang state." },
    en: { title: "Search", desc: "Finding a path/sequence of actions from a start state to a goal in a state space." },
    demos: [{ slug: "search-pathfinding", id: "Pencarian Jalur: BFS, DFS, Greedy & A*", en: "Pathfinding: BFS, DFS, Greedy & A*" }],
  },
  {
    key: "opt", icon: "⛰️",
    id: { title: "Optimasi (Optimization)", desc: "Mencari solusi terbaik (maks/min) di ruang solusi besar — sering tanpa jaminan optimal global." },
    en: { title: "Optimization", desc: "Searching for the best (max/min) solution in a large space — often without a global-optimum guarantee." },
    demos: [
      { slug: "optimization-local-search", id: "Hill Climbing & Simulated Annealing", en: "Hill Climbing & Simulated Annealing" },
      { slug: "genetic-algorithm", id: "Algoritma Genetika (Evolusi Populasi)", en: "Genetic Algorithm (Population Evolution)" },
    ],
  },
  {
    key: "csp", icon: "🗺️",
    id: { title: "Constraint Satisfaction (CSP)", desc: "Menetapkan nilai ke variabel agar SEMUA constraint terpenuhi (jadwal, Sudoku, pewarnaan)." },
    en: { title: "Constraint Satisfaction (CSP)", desc: "Assigning values to variables so ALL constraints hold (scheduling, Sudoku, coloring)." },
    demos: [{ slug: "csp-map-coloring", id: "Pewarnaan Peta (Backtracking)", en: "Map Coloring (Backtracking)" }],
  },
];

export default function ClassicAiPage() {
  const { lang } = useLang();
  const theme = getTheme("ai-overview");
  const labels = {
    id: {
      title: "AI Klasik: Search, Optimasi & CSP",
      subtitle: "Tiga paradigma pemecahan masalah dalam AI simbolik — fondasi sebelum machine learning.",
      intro: "Sebelum machine learning populer, AI banyak memecahkan masalah dengan pencarian terstruktur. Tiga keluarga utama di bawah ini masih sangat relevan: rute peta, penjadwalan, perencanaan, hingga tuning.",
      open: "Buka demo →",
      compareTitle: "Kapan pakai yang mana?",
      compare: [
        "Search → ketika ada ruang state & tujuan jelas (cari jalur).",
        "Optimization → ketika ingin solusi 'sebaik mungkin' di ruang besar (tanpa tujuan tunggal).",
        "CSP → ketika semua batasan harus dipenuhi sekaligus (bukan mencari 'terbaik').",
      ],
    },
    en: {
      title: "Classic AI: Search, Optimization & CSP",
      subtitle: "Three problem-solving paradigms of symbolic AI — the foundations before machine learning.",
      intro: "Before machine learning took over, AI solved many problems with structured search. These three families remain highly relevant: map routing, scheduling, planning, and tuning.",
      open: "Open demo →",
      compareTitle: "When to use which?",
      compare: [
        "Search → when there's a state space & a clear goal (find a path).",
        "Optimization → when you want the 'best possible' solution in a large space (no single goal state).",
        "CSP → when all constraints must hold at once (not seeking 'best').",
      ],
    },
  }[lang];

  return (
    <div>
      <ImmersiveHero theme={theme} icon="♟️" title={labels.title} subtitle={labels.subtitle} eyebrow="AI · Classic" />
      <div className="mx-auto max-w-4xl px-4 py-12">
        <p className="rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-relaxed text-slate-600 shadow-sm">{labels.intro}</p>

        <div className="mt-8 space-y-6">
          {GROUPS.map((g) => {
            const t = g[lang];
            return (
              <section key={g.key} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900"><span className="text-2xl">{g.icon}</span>{t.title}</h2>
                <p className="mt-1 text-sm text-slate-600">{t.desc}</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {g.demos.map((d) => (
                    <Link key={d.slug} href={`/demos/${d.slug}`} className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700">
                      <span>{d[lang]}</span><span className="text-brand-500">{labels.open}</span>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <section className="mt-8 rounded-2xl border border-brand-200 bg-brand-50 p-5">
          <h2 className="text-lg font-bold text-brand-800">🧭 {labels.compareTitle}</h2>
          <ul className="mt-2 space-y-1.5">
            {labels.compare.map((c, i) => <li key={i} className="flex gap-2 text-sm text-brand-900"><span className="text-brand-500">•</span>{c}</li>)}
          </ul>
        </section>
      </div>
    </div>
  );
}
