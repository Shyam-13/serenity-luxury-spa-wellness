import * as THREE from 'three';

function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function makeCanvas(w = 512, h = 512) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return { canvas, ctx: canvas.getContext('2d') };
}

function finalizeTex(canvas, rx = 1, ry = 1, isColor = true) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  if (isColor) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

// High-resolution natural architectural PBR texture sets (diffuse + bump + roughness)
// Tuned for restrained photographic realism — warm neutrals, matte stone, muted botanicals.
export function createHeroPBRTextures(isMobile = false) {
  const sz = isMobile ? 512 : 1024;

  // 1. Honed Warm Ivory Travertine / Calacatta Marble
  const marbleMap = makeCanvas(sz, sz);
  const marbleRough = makeCanvas(sz, sz);
  marbleMap.ctx.fillStyle = '#EAE4DA';
  marbleMap.ctx.fillRect(0, 0, sz, sz);
  marbleRough.ctx.fillStyle = '#5C5C5C'; // realistic honed satin-matte, never mirror chrome
  marbleRough.ctx.fillRect(0, 0, sz, sz);

  for (let i = 0; i < (isMobile ? 100 : 280); i++) {
    const x = hash(i * 1.3) * sz;
    const y = hash(i * 2.7) * sz;
    const r = sz * (0.05 + hash(i * 3.1) * 0.14);
    const g = marbleMap.ctx.createRadialGradient(x, y, 0, x, y, r);
    const tone = i % 2 === 0 ? '212, 204, 190' : '244, 240, 232';
    g.addColorStop(0, `rgba(${tone}, 0.14)`);
    g.addColorStop(1, `rgba(${tone}, 0)`);
    marbleMap.ctx.fillStyle = g;
    marbleMap.ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let v = 0; v < 28; v++) {
    marbleMap.ctx.beginPath();
    marbleRough.ctx.beginPath();
    let x = hash(v * 7.7) * sz;
    let y = 0;
    marbleMap.ctx.moveTo(x, y);
    marbleRough.ctx.moveTo(x, y);
    while (y < sz) {
      y += sz / 22;
      x += (hash(v * 41 + y * 0.37) - 0.49) * sz * 0.085;
      marbleMap.ctx.lineTo(x, y);
      marbleRough.ctx.lineTo(x, y);
    }
    const alpha = 0.06 + hash(v * 11.1) * 0.14;
    marbleMap.ctx.strokeStyle =
      v % 3 === 0 ? `rgba(136, 126, 110, ${alpha})` : `rgba(168, 160, 146, ${alpha * 0.7})`;
    marbleMap.ctx.lineWidth = 0.7 + hash(v * 5.2) * 1.8;
    marbleMap.ctx.stroke();

    marbleRough.ctx.strokeStyle = `rgba(128,128,128,${alpha})`;
    marbleRough.ctx.lineWidth = 1.8;
    marbleRough.ctx.stroke();
  }
  marbleMap.ctx.strokeStyle = 'rgba(118, 110, 98, 0.16)';
  marbleMap.ctx.lineWidth = 1.5;
  for (let k = 0; k < sz; k += sz / 4) {
    marbleMap.ctx.beginPath();
    marbleMap.ctx.moveTo(0, k);
    marbleMap.ctx.lineTo(sz, k);
    marbleMap.ctx.moveTo(k, 0);
    marbleMap.ctx.lineTo(k, sz);
    marbleMap.ctx.stroke();
  }

  // 2. Natural Porous Architectural Limestone
  const stoneMap = makeCanvas(sz, sz);
  const stoneBump = makeCanvas(sz, sz);
  stoneMap.ctx.fillStyle = '#D7CFC0';
  stoneMap.ctx.fillRect(0, 0, sz, sz);
  stoneBump.ctx.fillStyle = '#808080';
  stoneBump.ctx.fillRect(0, 0, sz, sz);

  const bands = 8;
  const bh = sz / bands;
  for (let b = 0; b < bands; b++) {
    const shade = Math.floor((hash(b * 9.3) - 0.5) * 12);
    stoneMap.ctx.fillStyle = `rgb(${212 + shade}, ${204 + shade}, ${189 + shade})`;
    stoneMap.ctx.fillRect(0, b * bh, sz, bh - 2);
    for (let p = 0; p < (isMobile ? 280 : 750); p++) {
      const px = hash(b * 999 + p * 1.3) * sz;
      const py = b * bh + hash(b * 777 + p * 2.1) * (bh - 3);
      const pw = 3 + hash(p * 4.7) * 24;
      const a = 0.025 + hash(p * 6.3) * 0.045;
      stoneMap.ctx.fillStyle = p % 2 === 0 ? `rgba(124,114,96,${a})` : `rgba(242,238,228,${a})`;
      stoneMap.ctx.fillRect(px, py, pw, 2);
      stoneBump.ctx.fillStyle = p % 2 === 0 ? `rgba(55,55,55,${a * 3})` : `rgba(175,175,175,${a * 2})`;
      stoneBump.ctx.fillRect(px, py, pw, 2);
    }
    stoneMap.ctx.fillStyle = 'rgba(104, 96, 82, 0.24)';
    stoneMap.ctx.fillRect(0, (b + 1) * bh - 2, sz, 2);
    stoneBump.ctx.fillStyle = '#383838';
    stoneBump.ctx.fillRect(0, (b + 1) * bh - 2, sz, 2);
    // Vertical stone block offset joints
    const off = (b % 2) * (sz / 4);
    for (let vx = off; vx < sz; vx += sz / 2) {
      stoneMap.ctx.fillStyle = 'rgba(104, 96, 82, 0.16)';
      stoneMap.ctx.fillRect(vx, b * bh, 1.5, bh);
    }
  }

  // 3. Natural Oiled Architectural Teak Wood
  const teakMap = makeCanvas(sz, sz);
  const teakBump = makeCanvas(sz, sz);
  teakMap.ctx.fillStyle = '#6B4F39';
  teakMap.ctx.fillRect(0, 0, sz, sz);
  teakBump.ctx.fillStyle = '#808080';
  teakBump.ctx.fillRect(0, 0, sz, sz);
  const plankN = 12;
  const pw = sz / plankN;
  for (let p = 0; p < plankN; p++) {
    const s = Math.floor((hash(p * 13.7) - 0.5) * 16);
    teakMap.ctx.fillStyle = `rgb(${108 + s}, ${80 + Math.floor(s * 0.7)}, ${57 + Math.floor(s * 0.5)})`;
    teakMap.ctx.fillRect(p * pw, 0, pw - 1.5, sz);
    for (let g = 0; g < 110; g++) {
      const gx = p * pw + hash(p * 500 + g * 1.9) * (pw - 2);
      const a = 0.04 + hash(p * 600 + g * 3.1) * 0.07;
      teakMap.ctx.fillStyle = g % 2 === 0 ? `rgba(42,28,16,${a})` : `rgba(148,118,88,${a})`;
      teakMap.ctx.fillRect(gx, 0, 1.2, sz);
      teakBump.ctx.fillStyle = g % 2 === 0 ? `rgba(60,60,60,${a * 2.2})` : `rgba(165,165,165,${a * 1.8})`;
      teakBump.ctx.fillRect(gx, 0, 1.2, sz);
    }
    teakMap.ctx.fillStyle = 'rgba(28, 20, 12, 0.36)';
    teakMap.ctx.fillRect((p + 1) * pw - 1.5, 0, 1.5, sz);
  }

  // 4. Honed Natural Basalt / Charcoal Slate (Pool Deck & Approach)
  const slateMap = makeCanvas(512, 512);
  const slateBump = makeCanvas(512, 512);
  slateMap.ctx.fillStyle = '#474944';
  slateMap.ctx.fillRect(0, 0, 512, 512);
  slateBump.ctx.fillStyle = '#808080';
  slateBump.ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2800; i++) {
    const x = hash(i * 1.4) * 512;
    const y = hash(i * 2.8) * 512;
    const r = 4 + hash(i * 3.6) * 20;
    const v = 56 + Math.floor(hash(i * 6.1) * 24);
    slateMap.ctx.fillStyle = `rgba(${v},${v + 2},${v - 1},0.16)`;
    slateMap.ctx.fillRect(x, y, r, r * 0.45);
    slateBump.ctx.fillStyle = `rgba(${v + 60},${v + 60},${v + 60},0.18)`;
    slateBump.ctx.fillRect(x, y, r, r * 0.45);
  }
  slateMap.ctx.strokeStyle = 'rgba(24, 26, 23, 0.36)';
  slateMap.ctx.lineWidth = 2;
  for (let k = 0; k < 512; k += 128) {
    slateMap.ctx.beginPath();
    slateMap.ctx.moveTo(0, k);
    slateMap.ctx.lineTo(512, k);
    slateMap.ctx.moveTo(k, 0);
    slateMap.ctx.lineTo(k, 512);
    slateMap.ctx.stroke();
  }

  // 5. Realistic Muted Forest Floor Moss & Earth
  const mossMap = makeCanvas(512, 512);
  mossMap.ctx.fillStyle = '#33402E';
  mossMap.ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4600; i++) {
    const x = hash(i * 2.1) * 512;
    const y = hash(i * 3.7) * 512;
    const r = 2 + hash(i * 5.9) * 14;
    const shades = ['#293625', '#34442E', '#415137', '#3B4230', '#2E3B29'];
    mossMap.ctx.fillStyle = shades[i % shades.length];
    mossMap.ctx.globalAlpha = 0.28;
    mossMap.ctx.beginPath();
    mossMap.ctx.arc(x, y, r, 0, Math.PI * 2);
    mossMap.ctx.fill();
  }
  mossMap.ctx.globalAlpha = 1;

  // 6. Natural Alpha-Cutout Tropical Leaf Cluster Texture (muted realistic olive-greens)
  const leafCanvas = makeCanvas(512, 512);
  const lctx = leafCanvas.ctx;
  lctx.clearRect(0, 0, 512, 512);
  for (let i = 0; i < 46; i++) {
    const ang = hash(i * 7.3) * Math.PI * 2;
    const dist = 24 + hash(i * 3.9) * 130;
    const cx = 256 + Math.cos(ang) * dist;
    const cy = 256 + Math.sin(ang) * dist;
    const lw = 22 + hash(i * 5.1) * 28;
    const lh = 66 + hash(i * 8.7) * 62;
    const g = lctx.createLinearGradient(cx, cy - lh / 2, cx, cy + lh / 2);
    const tint = Math.floor(hash(i * 2.2) * 22);
    g.addColorStop(0, `rgb(${62 + tint}, ${84 + tint}, ${52 + Math.floor(tint * 0.6)})`);
    g.addColorStop(1, `rgb(${36 + Math.floor(tint * 0.5)}, ${56 + Math.floor(tint * 0.7)}, ${34 + Math.floor(tint * 0.4)})`);
    lctx.save();
    lctx.translate(cx, cy);
    lctx.rotate(ang + (hash(i * 1.1) - 0.5) * 0.9);
    lctx.fillStyle = g;
    lctx.beginPath();
    lctx.moveTo(0, -lh * 0.5);
    lctx.quadraticCurveTo(lw * 0.68, 0, 0, lh * 0.5);
    lctx.quadraticCurveTo(-lw * 0.68, 0, 0, -lh * 0.5);
    lctx.fill();
    lctx.strokeStyle = 'rgba(138, 158, 114, 0.22)';
    lctx.lineWidth = 1.2;
    lctx.beginPath();
    lctx.moveTo(0, -lh * 0.42);
    lctx.lineTo(0, lh * 0.42);
    lctx.stroke();
    lctx.restore();
  }
  const leafTex = new THREE.CanvasTexture(leafCanvas.canvas);
  leafTex.colorSpace = THREE.SRGBColorSpace;
  leafTex.needsUpdate = true;

  // 7. Realistic Muted Palm Frond Alpha Texture
  const frondCanvas = makeCanvas(256, 512);
  const fctx = frondCanvas.ctx;
  fctx.clearRect(0, 0, 256, 512);
  fctx.strokeStyle = '#4A5E3E';
  fctx.lineWidth = 4;
  fctx.beginPath();
  fctx.moveTo(128, 505);
  fctx.lineTo(128, 18);
  fctx.stroke();
  for (let y = 485; y > 26; y -= 12) {
    const progress = (500 - y) / 480;
    const len = Math.sin(progress * Math.PI) * 112;
    if (len < 12) continue;
    [-1, 1].forEach((side) => {
      const shade = Math.floor(progress * 20);
      fctx.fillStyle = `rgb(${54 + shade}, ${76 + shade}, ${46 + Math.floor(shade * 0.5)})`;
      fctx.beginPath();
      fctx.moveTo(128, y);
      fctx.quadraticCurveTo(128 + side * len * 0.65, y - 14, 128 + side * len, y + 6);
      fctx.quadraticCurveTo(128 + side * len * 0.55, y - 3, 128, y + 5);
      fctx.fill();
    });
  }
  const frondTex = new THREE.CanvasTexture(frondCanvas.canvas);
  frondTex.colorSpace = THREE.SRGBColorSpace;
  frondTex.needsUpdate = true;

  // 8. Understated Engraved Stone & Brass Sign ("SERENITY")
  const sign = makeCanvas(1024, 256);
  sign.ctx.fillStyle = '#2A2C27';
  sign.ctx.fillRect(0, 0, 1024, 256);
  sign.ctx.strokeStyle = 'rgba(202, 186, 152, 0.42)';
  sign.ctx.lineWidth = 2;
  sign.ctx.strokeRect(22, 22, 980, 212);
  sign.ctx.fillStyle = '#ECE6DA';
  sign.ctx.font = '300 88px Georgia, serif';
  sign.ctx.textAlign = 'center';
  sign.ctx.textBaseline = 'middle';
  sign.ctx.fillText('S E R E N I T Y', 512, 118);
  sign.ctx.fillStyle = '#C0B08D';
  sign.ctx.font = '400 18px sans-serif';
  sign.ctx.fillText('SPA & WELLNESS SANCTUARY', 512, 184);

  // 9. Woven Organic Bouclé / Linen Fabric
  const linen = makeCanvas(256, 256);
  linen.ctx.fillStyle = '#F0EAE0';
  linen.ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 256; i += 3) {
    linen.ctx.fillStyle = i % 6 === 0 ? 'rgba(154,142,126,0.09)' : 'rgba(255,255,255,0.16)';
    linen.ctx.fillRect(i, 0, 1, 256);
    linen.ctx.fillRect(0, i, 256, 1);
  }

  // 10. Minimalist Architectural Wall Artwork (subtle plaster relief composition)
  const art = makeCanvas(512, 640);
  art.ctx.fillStyle = '#ECE6DB';
  art.ctx.fillRect(0, 0, 512, 640);
  art.ctx.fillStyle = '#D5CBB9';
  art.ctx.beginPath();
  art.ctx.arc(256, 280, 150, 0, Math.PI * 2);
  art.ctx.fill();
  art.ctx.fillStyle = '#4B5243';
  art.ctx.fillRect(180, 320, 152, 220);

  return {
    marble: finalizeTex(marbleMap.canvas, 3, 3, true),
    marbleRough: finalizeTex(marbleRough.canvas, 3, 3, false),
    stone: finalizeTex(stoneMap.canvas, 2, 2, true),
    stoneBump: finalizeTex(stoneBump.canvas, 2, 2, false),
    teak: finalizeTex(teakMap.canvas, 2, 1, true),
    teakBump: finalizeTex(teakBump.canvas, 2, 1, false),
    slate: finalizeTex(slateMap.canvas, 6, 4, true),
    slateBump: finalizeTex(slateMap.canvas, 6, 4, false),
    moss: finalizeTex(mossMap.canvas, 28, 28, true),
    linen: finalizeTex(linen.canvas, 2, 2, true),
    leafTex,
    frondTex,
    sign: finalizeTex(sign.canvas, 1, 1, true),
    art: finalizeTex(art.canvas, 1, 1, true),
  };
}

export function disposeHeroPBRTextures(tex) {
  if (!tex) return;
  Object.values(tex).forEach((t) => {
    if (t && typeof t.dispose === 'function') t.dispose();
  });
}
