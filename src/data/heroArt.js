// src/data/heroArt.js
// Three subtle analytics-style background images, generated in code (no image files needed).
const rng = (s) => () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);

const svg = (id, x, y, body) =>
  `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="${id}" cx="${x}%" cy="${y}%" r="65%"><stop offset="0" stop-color="#F59E0B" stop-opacity=".18"/><stop offset="1" stop-color="#F59E0B" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="900" fill="#080B10"/><rect width="1600" height="900" fill="url(#${id})"/><g stroke="#8B949E" stroke-opacity=".07">${Array.from({ length: 17 }, (_, i) => `<path d="M${i * 100} 0V900"/>`).join('')}${Array.from({ length: 10 }, (_, i) => `<path d="M0 ${i * 100}H1600"/>`).join('')}</g>${body}</svg>`;

// 1) Line + bar chart
const chartArt = () => {
  const r = rng(7);
  let y = 560;
  const pts = Array.from({ length: 17 }, (_, i) => {
    y = Math.max(280, Math.min(700, y + (r() - 0.5) * 110));
    return [i * 100, Math.round(y)];
  });
  const line = pts.map((p) => p.join(',')).join(' ');
  const bars = Array.from({ length: 32 }, (_, i) => {
    const h = Math.round(40 + r() * 190);
    return `<rect x="${60 + i * 48}" y="${900 - h}" width="22" height="${h}" fill="#22D3EE" fill-opacity=".07"/>`;
  }).join('');
  return svg(
    'a', 74, 18,
    `${bars}<polygon points="0,900 ${line} 1600,900" fill="#F59E0B" fill-opacity=".05"/><polyline points="${line}" fill="none" stroke="#F59E0B" stroke-opacity=".55" stroke-width="2"/>${pts
      .map(([px, py]) => `<circle cx="${px}" cy="${py}" r="4" fill="#F59E0B" fill-opacity=".7"/>`)
      .join('')}`
  );
};

// 2) Node network (AI / graph feel)
const netArt = () => {
  const r = rng(21);
  const nodes = Array.from({ length: 52 }, () => [Math.round(r() * 1600), Math.round(r() * 900)]);
  const edges = [];
  nodes.forEach((a, i) =>
    nodes.forEach((b, j) => {
      if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1]) < 250) {
        edges.push(`<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}"/>`);
      }
    })
  );
  return svg(
    'b', 24, 70,
    `<g stroke="#22D3EE" stroke-opacity=".14">${edges.join('')}</g>${nodes
      .map(
        ([x, y], i) =>
          `<circle cx="${x}" cy="${y}" r="${i % 7 ? 3 : 6}" fill="${i % 7 ? '#22D3EE' : '#F59E0B'}" fill-opacity="${i % 7 ? 0.4 : 0.6}"/>`
      )
      .join('')}`
  );
};

// 3) Data matrix / heatmap
const matrixArt = () => {
  const r = rng(99);
  let cells = '';
  for (let x = 0; x < 32; x++) {
    for (let y = 0; y < 18; y++) {
      const v = r();
      if (v > 0.55) {
        cells += `<rect x="${x * 50 + 4}" y="${y * 50 + 4}" width="42" height="42" fill="${v > 0.92 ? '#F59E0B' : '#22D3EE'}" fill-opacity="${((v - 0.5) * 0.25).toFixed(3)}"/>`;
      }
    }
  }
  return svg('c', 50, 50, cells);
};

export const heroArt = [chartArt(), netArt(), matrixArt()];