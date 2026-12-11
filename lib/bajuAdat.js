// Original, programmatically-drawn traditional-outfit (baju adat) overlays for
// the Virtual Try-On demo. These are ORIGINAL stylized SVG illustrations (no
// copyrighted photos) rendered to data-URIs so they can be composited onto the
// webcam via canvas. Each outfit is drawn as a front-facing upper garment whose
// shoulder line maps to the wearer's shoulders (pose landmarks 11 & 12).
//
// Coordinate design: every SVG is 200 (w) x 240 (h). The garment's shoulder line
// sits at y≈40 and spans x≈30..170, so the try-on code can map that shoulder
// span onto the detected shoulder width and scale/position the rest naturally.

// Shared helper: wrap SVG body into a 200x240 canvas with a batik-ish pattern.
function svg(inner, defs = "") {
  return (
    `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='240' viewBox='0 0 200 240'>` +
    `<defs>${defs}</defs>${inner}</svg>`
  );
}
function dataUri(svgStr) {
  return "data:image/svg+xml;utf8," + encodeURIComponent(svgStr);
}

// A simple repeating batik-like motif used as a fill pattern.
function parangPattern(id, c1, c2) {
  return (
    `<pattern id='${id}' width='20' height='20' patternUnits='userSpaceOnUse' patternTransform='rotate(45)'>` +
    `<rect width='20' height='20' fill='${c1}'/>` +
    `<path d='M0 10 q5 -6 10 0 q5 6 10 0' stroke='${c2}' stroke-width='3' fill='none'/>` +
    `</pattern>`
  );
}
function kawungPattern(id, c1, c2) {
  return (
    `<pattern id='${id}' width='24' height='24' patternUnits='userSpaceOnUse'>` +
    `<rect width='24' height='24' fill='${c1}'/>` +
    `<circle cx='6' cy='6' r='5' fill='${c2}'/><circle cx='18' cy='18' r='5' fill='${c2}'/>` +
    `<circle cx='18' cy='6' r='5' fill='${c2}' opacity='0.6'/><circle cx='6' cy='18' r='5' fill='${c2}' opacity='0.6'/>` +
    `</pattern>`
  );
}
function dotsPattern(id, c1, c2) {
  return (
    `<pattern id='${id}' width='16' height='16' patternUnits='userSpaceOnUse'>` +
    `<rect width='16' height='16' fill='${c1}'/><circle cx='8' cy='8' r='2.5' fill='${c2}'/></pattern>`
  );
}

// Garment silhouette: a kebaya/surjan-style open front jacket over an inner.
// `fill` is a pattern url; `trim` is the collar/edge color.
function jacket(fill, trim) {
  return (
    // inner panel
    `<path d='M70 40 L130 40 L124 220 L76 220 Z' fill='#f5efe0'/>` +
    // left + right front panels (open V neckline)
    `<path d='M30 42 L70 40 L92 86 L84 220 L48 220 Z' fill='${fill}' stroke='${trim}' stroke-width='3'/>` +
    `<path d='M170 42 L130 40 L108 86 L116 220 L152 220 Z' fill='${fill}' stroke='${trim}' stroke-width='3'/>` +
    // sleeves
    `<path d='M30 42 L8 120 L34 132 L54 70 Z' fill='${fill}' stroke='${trim}' stroke-width='3'/>` +
    `<path d='M170 42 L192 120 L166 132 L146 70 Z' fill='${fill}' stroke='${trim}' stroke-width='3'/>` +
    // collar trim
    `<path d='M70 40 L92 86 L108 86 L130 40' fill='none' stroke='${trim}' stroke-width='5'/>`
  );
}

// headpiece (optional) e.g. blangkon / udeng — a simple stylized band+knot.
function headpiece(color, accent) {
  return (
    `<g>` +
    `<path d='M60 26 Q100 -6 140 26 Q140 34 100 34 Q60 34 60 26 Z' fill='${color}' stroke='${accent}' stroke-width='2'/>` +
    `<circle cx='140' cy='22' r='7' fill='${accent}'/>` +
    `</g>`
  );
}

export const BAJU_ADAT = [
  {
    id: "jawa-batik",
    region: { id: "Jawa (Batik Parang)", en: "Java (Parang Batik)" },
    note: { id: "Kebaya/surjan dengan motif Parang — garis diagonal khas Yogyakarta/Solo.", en: "Kebaya/surjan with Parang motif — Yogyakarta/Solo diagonal lines." },
    src: dataUri(svg(jacket("url(#p1)", "#3b2f2f") + headpiece("#5b4636", "#caa84a"), parangPattern("p1", "#7b3f2e", "#e9d8a6"))),
  },
  {
    id: "bali",
    region: { id: "Bali", en: "Bali" },
    note: { id: "Busana upacara Bali dengan udeng — nuansa emas & merah.", en: "Balinese ceremonial attire with udeng — gold & red tones." },
    src: dataUri(svg(jacket("url(#p2)", "#7a1020") + headpiece("#b11226", "#f2c14e"), dotsPattern("p2", "#b11226", "#f2c14e"))),
  },
  {
    id: "minang",
    region: { id: "Minangkabau (Sumatera Barat)", en: "Minangkabau (West Sumatra)" },
    note: { id: "Baju adat Minang — merah marun dengan sulaman emas.", en: "Minang attire — maroon with gold embroidery accents." },
    src: dataUri(svg(jacket("url(#p3)", "#f2c14e"), kawungPattern("p3", "#6a1b2a", "#d4a537"))),
  },
  {
    id: "cirebon",
    region: { id: "Cirebon (Mega Mendung)", en: "Cirebon (Mega Mendung)" },
    note: { id: "Motif awan Mega Mendung — gradasi biru yang ikonik.", en: "Mega Mendung cloud motif — iconic blue gradient." },
    src: dataUri(svg(jacket("url(#p4)", "#0b3d66"), dotsPattern("p4", "#1763a6", "#cfe8ff"))),
  },
  {
    id: "papua",
    region: { id: "Papua", en: "Papua" },
    note: { id: "Busana khas Papua — warna hangat & pola ritmis.", en: "Papuan attire — warm colors & rhythmic patterns." },
    src: dataUri(svg(jacket("url(#p5)", "#3a2a12") + headpiece("#5a3a12", "#e4572e"), dotsPattern("p5", "#8a4b1e", "#f4d35e"))),
  },
];

export const getBajuAdat = (id) => BAJU_ADAT.find((b) => b.id === id) || BAJU_ADAT[0];
