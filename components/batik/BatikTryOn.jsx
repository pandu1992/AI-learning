"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "../LanguageProvider";
import { BAJU_ADAT } from "@/lib/bajuAdat";

// Virtual Try-On: wear traditional Indonesian outfits (baju adat) via the webcam.
// Uses MediaPipe PoseLandmarker (same proven setup as WebcamVisionDemo) to find
// the shoulders (11,12) & hips (23,24), then composites a garment image so its
// shoulder line maps onto the wearer's shoulders and scales with the body.
//
// Two outfit sources:
//   1) Built-in original SVG baju adat (license-safe, drawn in lib/bajuAdat.js)
//   2) The user's own uploaded transparent PNG
//
// Everything runs on-device in the browser; no video/image is uploaded anywhere.

const MP_VISION_ESM = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14";
const MP_WASM = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm";
const POSE_MODEL =
  "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task";

export default function BatikTryOn() {
  const { lang } = useLang();
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const rafRef = useRef(null);
  const poseRef = useRef(null);
  const runningRef = useRef(false);
  const garmentImgRef = useRef(null); // HTMLImageElement of the active garment
  const scaleRef = useRef(1.35); // user-adjustable width multiplier
  const yoffRef = useRef(0); // vertical offset tweak (fraction of garment height)

  const [status, setStatus] = useState("idle"); // idle|loading|running|denied|error
  const [errorMsg, setErrorMsg] = useState("");
  const [activeId, setActiveId] = useState(BAJU_ADAT[0].id);
  const [uploaded, setUploaded] = useState(null); // {src,name} for custom PNG
  const [poseFound, setPoseFound] = useState(false);
  const [scale, setScale] = useState(1.35);
  const [yoff, setYoff] = useState(0);

  const L = {
    id: {
      title: "Virtual Try-On Baju Adat",
      enable: "Aktifkan Kamera", stop: "Matikan Kamera", loading: "Memuat model pose…",
      allow: "Klik 'Aktifkan Kamera' lalu izinkan akses. Mundur agar bahu & badan terlihat.",
      denied: "Akses kamera ditolak/tidak tersedia. Periksa izin browser lalu coba lagi.",
      error: "Gagal memuat model. Model dimuat dari internet saat pertama kali.",
      privacy: "🔒 Semua diproses di perangkatmu. Tidak ada video/foto yang diunggah ke server.",
      pickOutfit: "Pilih baju adat", upload: "Unggah bajumu (PNG transparan)", uploadHint: "Idealnya PNG latar transparan, tampak depan.",
      custom: "Baju unggahan", remove: "Hapus",
      sizeLbl: "Ukuran baju", posLbl: "Posisi vertikal",
      poseOn: "✅ Pose terdeteksi — baju mengikuti badanmu.", poseOff: "Arahkan badan ke kamera (bahu terlihat)…",
      tipTitle: "Tips", tips: ["Berdiri ~1–2 meter dari kamera agar bahu & pinggang terlihat.", "Atur 'Ukuran baju' & 'Posisi vertikal' agar pas.", "Pencahayaan cukup membantu deteksi pose."],
      note: "Catatan: ini overlay AR 2D yang mengikuti pose (bukan simulasi kain 3D). Baju bawaan adalah ilustrasi orisinal, bukan foto berhak cipta.",
    },
    en: {
      title: "Traditional Outfit Virtual Try-On",
      enable: "Enable Camera", stop: "Stop Camera", loading: "Loading pose model…",
      allow: "Click 'Enable Camera' and allow access. Step back so your shoulders & torso show.",
      denied: "Camera access denied/unavailable. Check browser permissions and try again.",
      error: "Failed to load the model. It loads from the internet on first run.",
      privacy: "🔒 Everything runs on your device. No video/photo is uploaded to any server.",
      pickOutfit: "Pick a traditional outfit", upload: "Upload your outfit (transparent PNG)", uploadHint: "Ideally a transparent-background, front-facing PNG.",
      custom: "Uploaded outfit", remove: "Remove",
      sizeLbl: "Outfit size", posLbl: "Vertical position",
      poseOn: "✅ Pose detected — the outfit follows your body.", poseOff: "Face the camera (shoulders visible)…",
      tipTitle: "Tips", tips: ["Stand ~1–2 m from the camera so shoulders & waist are visible.", "Adjust 'Outfit size' & 'Vertical position' for a good fit.", "Good lighting helps pose detection."],
      note: "Note: this is a pose-following 2D AR overlay (not a 3D cloth simulation). Built-in outfits are original illustrations, not copyrighted photos.",
    },
  }[lang];

  useEffect(() => { scaleRef.current = scale; }, [scale]);
  useEffect(() => { yoffRef.current = yoff; }, [yoff]);

  // preload the active garment image whenever the selection/upload changes
  useEffect(() => {
    const src = uploaded ? uploaded.src : (BAJU_ADAT.find((b) => b.id === activeId) || BAJU_ADAT[0]).src;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => { garmentImgRef.current = img; };
    img.onerror = () => { garmentImgRef.current = null; };
    img.src = src;
  }, [activeId, uploaded]);

  const stopEverything = useCallback(() => {
    runningRef.current = false;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    if (streamRef.current) { streamRef.current.getTracks().forEach((t) => t.stop()); streamRef.current = null; }
    if (videoRef.current) videoRef.current.srcObject = null;
    const c = canvasRef.current;
    if (c) c.getContext("2d").clearRect(0, 0, c.width, c.height);
    setStatus("idle");
    setPoseFound(false);
  }, []);

  useEffect(() => () => stopEverything(), [stopEverything]);

  const ensureModel = useCallback(async () => {
    const vision = await import(/* webpackIgnore: true */ MP_VISION_ESM);
    const { PoseLandmarker, FilesetResolver } = vision;
    const fileset = await FilesetResolver.forVisionTasks(MP_WASM);
    if (!poseRef.current) {
      poseRef.current = await PoseLandmarker.createFromOptions(fileset, {
        baseOptions: { modelAssetPath: POSE_MODEL, delegate: "GPU" },
        runningMode: "VIDEO",
        numPoses: 1,
      });
    }
  }, []);

  const runLoop = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;

    const step = () => {
      if (!runningRef.current) return;
      try {
        // 1) Always paint the live camera frame to the canvas first. This makes
        //    the feed visible regardless of the <video> element's play() quirks,
        //    and works even before the pose model has finished loading.
        ctx.clearRect(0, 0, W, H);
        // Mirror horizontally INSIDE the canvas (selfie view) so we don't rely on
        // CSS scaleX(-1). We draw everything inside one mirrored transform, which
        // keeps the garment upright (CSS mirroring was flipping it upside-down).
        ctx.save();
        ctx.translate(W, 0);
        ctx.scale(-1, 1);
        if (video.readyState >= 2) ctx.drawImage(video, 0, 0, W, H);

        // 2) Overlay pose-driven garment only once the model is ready.
        const res = poseRef.current ? poseRef.current.detectForVideo(video, performance.now()) : null;
        const poses = res?.landmarks || [];
        const found = poses.length > 0;
        setPoseFound(found);
        const g = garmentImgRef.current;
        if (found && g) {
          const lm = poses[0];
          // landmarks are normalized [0,1]; the canvas is mirrored (scaleX(-1)),
          // but since we draw into the same mirrored canvas, x maps directly.
          const Ls = lm[11], Rs = lm[12], Lh = lm[23], Rh = lm[24];
          const sx1 = Ls.x * W, sy1 = Ls.y * H;
          const sx2 = Rs.x * W, sy2 = Rs.y * H;
          const shoulderCx = (sx1 + sx2) / 2;
          const shoulderCy = (sy1 + sy2) / 2;
          const shoulderW = Math.hypot(sx2 - sx1, sy2 - sy1);
          // torso height: shoulders -> hips (fallback to a multiple of shoulderW)
          const hipCy = ((Lh?.y ?? Rs.y) + (Rh?.y ?? Ls.y)) / 2 * H;
          const torsoH = Math.max(shoulderW * 1.4, Math.abs(hipCy - shoulderCy) * 1.15);

          // The garment SVG is 200x240 with its shoulder line at y≈40 spanning
          // x≈30..170 (i.e. shoulderSpan/totalWidth ≈ 140/200 = 0.70).
          const drawW = (shoulderW / 0.70) * scaleRef.current;
          const drawH = drawW * (240 / 200);
          const dx = shoulderCx - drawW / 2;
          // place so the garment's shoulder line (40/240 of its height) sits on the shoulders
          const dy = shoulderCy - drawH * (40 / 240) + yoffRef.current * drawH;

          // Shoulder tilt, but CLAMPED to a small range so the garment can
          // never flip upside-down even if landmark x-order is reversed.
          let angle = Math.atan2(sy2 - sy1, sx2 - sx1);
          if (angle > Math.PI / 2) angle -= Math.PI;       // fold ~180° back
          else if (angle < -Math.PI / 2) angle += Math.PI;
          angle = Math.max(-0.5, Math.min(0.5, angle));    // cap at ~±28°
          ctx.save();
          ctx.translate(shoulderCx, shoulderCy);
          ctx.rotate(angle);
          ctx.translate(-shoulderCx, -shoulderCy);
          ctx.drawImage(g, dx, dy, drawW, drawH);
          ctx.restore();
        }
        ctx.restore(); // close the mirror transform
      } catch { /* frame skipped */ }
      rafRef.current = requestAnimationFrame(step);
    };
    step();
  }, []);

  const start = useCallback(async () => {
    setErrorMsg("");
    setStatus("loading");
    // 1) Turn the CAMERA on first so the user immediately sees the live feed —
    //    even if the (CDN-loaded) pose model is slow or fails.
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: 480, height: 360 }, audio: false,
      });
    } catch {
      setStatus("denied");
      return;
    }
    try {
      streamRef.current = stream;
      const video = videoRef.current;
      video.srcObject = stream;
      // some browsers reject play() without a tick; retry once on the loadeddata event
      try { await video.play(); } catch {
        await new Promise((r) => { video.onloadeddata = r; setTimeout(r, 800); });
        try { await video.play(); } catch { /* feed may still show via srcObject */ }
      }
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth || 480;
      canvas.height = video.videoHeight || 360;
      // camera is live now — start the draw loop IMMEDIATELY so the feed shows
      // even before (or without) the pose model.
      setStatus("running");
      runningRef.current = true;
      runLoop();
    } catch {
      setStatus("denied");
      return;
    }
    // 2) Load the pose model in the background. If it fails, the camera keeps
    //    running (just without the outfit overlay) and we show a soft note.
    try {
      await ensureModel();
      // loop is already running; it will start overlaying once poseRef is set
    } catch {
      setErrorMsg(L.error); // non-blocking: camera still visible
    }
  }, [ensureModel, runLoop, L.error]);

  const onUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setUploaded({ src: reader.result, name: file.name });
    reader.readAsDataURL(file);
  };

  const isRunning = status === "running";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="mb-3 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500">{L.privacy}</p>

      <div className="flex flex-col gap-4 lg:flex-row">
        {/* video + overlay */}
        <div className="relative w-full max-w-lg overflow-hidden rounded-xl border border-slate-300 bg-slate-900" style={{ aspectRatio: "4/3" }}>
          {/* video is only a frame source now; the canvas paints each frame.
              Mirroring is done inside the canvas, so NO CSS transform here. */}
          <video ref={videoRef} playsInline muted autoPlay className="hidden" />
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full object-cover" />
          {status !== "running" && (
            <div className="absolute inset-0 flex items-center justify-center p-4 text-center text-sm text-slate-300">
              {status === "loading" ? L.loading : status === "denied" ? L.denied : status === "error" ? errorMsg : L.allow}
            </div>
          )}
          {isRunning && (
            <div className={`absolute left-2 top-2 rounded-full px-2.5 py-1 text-xs font-semibold ${poseFound ? "bg-green-500/80 text-white" : "bg-slate-700/80 text-slate-200"}`}>
              {poseFound ? L.poseOn : L.poseOff}
            </div>
          )}
        </div>

        {/* controls */}
        <div className="flex-1 space-y-4">
          {!isRunning ? (
            <button onClick={start} disabled={status === "loading"}
              className="w-full rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-50">
              📷 {L.enable}
            </button>
          ) : (
            <button onClick={stopEverything}
              className="w-full rounded-lg border border-red-400 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50">
              ⏹ {L.stop}
            </button>
          )}

          {/* outfit picker */}
          <div>
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">{L.pickOutfit}</p>
            <div className="grid grid-cols-3 gap-2">
              {BAJU_ADAT.map((b) => (
                <button key={b.id} onClick={() => { setUploaded(null); setActiveId(b.id); }}
                  className={`overflow-hidden rounded-lg border-2 p-1 text-center transition ${!uploaded && activeId === b.id ? "border-brand-500 bg-brand-50" : "border-slate-200 hover:border-brand-300"}`}>
                  <img src={b.src} alt={b.region[lang]} className="mx-auto h-14 w-auto" />
                  <span className="mt-0.5 block text-[10px] font-semibold leading-tight text-slate-600">{b.region[lang]}</span>
                </button>
              ))}
              {/* uploaded thumb */}
              {uploaded && (
                <button onClick={() => {}} className="relative overflow-hidden rounded-lg border-2 border-brand-500 bg-brand-50 p-1 text-center">
                  <img src={uploaded.src} alt={L.custom} className="mx-auto h-14 w-auto object-contain" />
                  <span className="mt-0.5 block text-[10px] font-semibold text-brand-700">{L.custom}</span>
                </button>
              )}
            </div>
          </div>

          {/* upload own */}
          <div className="rounded-lg border border-dashed border-slate-300 p-3">
            <label className="block text-xs font-semibold text-slate-700">{L.upload}</label>
            <input type="file" accept="image/png,image/webp,image/*" onChange={onUpload}
              className="mt-1.5 block w-full text-xs text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-brand-600 file:px-3 file:py-1.5 file:text-white hover:file:bg-brand-700" />
            <p className="mt-1 text-[11px] text-slate-400">{L.uploadHint}</p>
            {uploaded && (
              <button onClick={() => setUploaded(null)} className="mt-2 text-xs font-semibold text-red-500 hover:underline">🗑 {L.remove}</button>
            )}
          </div>

          {/* fit sliders */}
          <div className="space-y-2.5">
            <label className="block">
              <span className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-500"><span>{L.sizeLbl}</span><span className="font-mono text-slate-700">{scale.toFixed(2)}×</span></span>
              <input type="range" min={0.9} max={2.2} step={0.05} value={scale} onChange={(e) => setScale(Number(e.target.value))} className="w-full accent-brand-500" />
            </label>
            <label className="block">
              <span className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-500"><span>{L.posLbl}</span><span className="font-mono text-slate-700">{yoff >= 0 ? "+" : ""}{(yoff * 100).toFixed(0)}%</span></span>
              <input type="range" min={-0.2} max={0.3} step={0.01} value={yoff} onChange={(e) => setYoff(Number(e.target.value))} className="w-full accent-brand-500" />
            </label>
          </div>
        </div>
      </div>

      {/* tips + note */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-brand-200 bg-brand-50 p-3">
          <p className="text-xs font-bold text-brand-700">💡 {L.tipTitle}</p>
          <ul className="mt-1 space-y-1">
            {L.tips.map((t, i) => <li key={i} className="flex gap-1.5 text-xs text-brand-900"><span>•</span>{t}</li>)}
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-500">ℹ️ {L.note}</div>
      </div>
    </div>
  );
}
