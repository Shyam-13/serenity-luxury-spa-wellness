import * as THREE from 'three';

function createCanvas(size = 512) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  return { canvas, ctx };
}

function configureTexture(canvas, repeatX = 1, repeatY = 1, isColor = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

// Deterministic pseudo-random for consistent stylized grain
function pseudo(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function createResortTextures() {
  // 1. Warm Limestone / Travertine Plaster
  const lime = createCanvas(512);
  lime.ctx.fillStyle = '#E8DFCF';
  lime.ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4200; i++) {
    const x = pseudo(i * 1.1) * 512;
    const y = pseudo(i * 2.3) * 512;
    const w = 12 + pseudo(i * 3.7) * 34;
    const h = 4 + pseudo(i * 4.9) * 14;
    const alpha = 0.02 + pseudo(i * 5.3) * 0.035;
    lime.ctx.fillStyle = i % 2 === 0 ? `rgba(182,166,138,${alpha})` : `rgba(250,246,238,${alpha})`;
    lime.ctx.fillRect(x, y, w, h);
  }
  // Subtle ashlar stone seams
  lime.ctx.strokeStyle = 'rgba(150, 134, 110, 0.16)';
  lime.ctx.lineWidth = 2;
  for (let y = 0; y < 512; y += 64) {
    lime.ctx.beginPath();
    lime.ctx.moveTo(0, y);
    lime.ctx.lineTo(512, y);
    lime.ctx.stroke();
    const offset = (y / 64) % 2 === 0 ? 0 : 64;
    for (let x = offset; x < 512; x += 128) {
      lime.ctx.beginPath();
      lime.ctx.moveTo(x, y);
      lime.ctx.lineTo(x, y + 64);
      lime.ctx.stroke();
    }
  }

  // 2. Warm Teak Wood Planks
  const teak = createCanvas(512);
  teak.ctx.fillStyle = '#7D583B';
  teak.ctx.fillRect(0, 0, 512, 512);
  const plankCount = 8;
  const plankH = 512 / plankCount;
  for (let p = 0; p < plankCount; p++) {
    const shade = (pseudo(p * 11.7) - 0.5) * 20;
    teak.ctx.fillStyle = `rgb(${124 + shade}, ${86 + shade * 0.7}, ${58 + shade * 0.5})`;
    teak.ctx.fillRect(0, p * plankH, 512, plankH - 2);
    // Grain streaks
    for (let g = 0; g < 60; g++) {
      const gy = p * plankH + pseudo(p * 100 + g) * (plankH - 4);
      const a = 0.04 + pseudo(p * 200 + g) * 0.07;
      teak.ctx.fillStyle = g % 2 === 0 ? `rgba(54,32,18,${a})` : `rgba(176,132,90,${a})`;
      teak.ctx.fillRect(0, gy, 512, 1.5);
    }
    teak.ctx.fillStyle = 'rgba(42,26,14,0.35)';
    teak.ctx.fillRect(0, (p + 1) * plankH - 2, 512, 2);
  }

  // 3. Dark Volcanic Basalt / Pool Coping Stone
  const basalt = createCanvas(512);
  basalt.ctx.fillStyle = '#4B4F4B';
  basalt.ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 3600; i++) {
    const x = pseudo(i * 1.7) * 512;
    const y = pseudo(i * 2.9) * 512;
    const s = 2 + pseudo(i * 3.1) * 8;
    const v = 58 + Math.floor(pseudo(i * 7.3) * 44);
    basalt.ctx.fillStyle = `rgba(${v},${v + 3},${v},0.16)`;
    basalt.ctx.fillRect(x, y, s, s);
  }
  basalt.ctx.strokeStyle = 'rgba(28,32,29,0.28)';
  basalt.ctx.lineWidth = 2;
  for (let x = 0; x < 512; x += 128) {
    basalt.ctx.beginPath();
    basalt.ctx.moveTo(x, 0);
    basalt.ctx.lineTo(x, 512);
    basalt.ctx.stroke();
  }
  for (let y = 0; y < 512; y += 128) {
    basalt.ctx.beginPath();
    basalt.ctx.moveTo(0, y);
    basalt.ctx.lineTo(512, y);
    basalt.ctx.stroke();
  }

  // 4. Stylized Tropical Grass / Moss Ground
  const ground = createCanvas(512);
  ground.ctx.fillStyle = '#385C3A';
  ground.ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 5500; i++) {
    const x = pseudo(i * 3.3) * 512;
    const y = pseudo(i * 4.1) * 512;
    const r = 3 + pseudo(i * 6.7) * 14;
    const palette = ['#2F5232', '#426B41', '#4E7A48', '#29472D', '#5E854E'];
    ground.ctx.fillStyle = palette[i % palette.length];
    ground.ctx.globalAlpha = 0.24;
    ground.ctx.beginPath();
    ground.ctx.arc(x, y, r, 0, Math.PI * 2);
    ground.ctx.fill();
  }
  ground.ctx.globalAlpha = 1;

  // 5. Woven Linen Rug / Bed Fabric
  const linen = createCanvas(256);
  linen.ctx.fillStyle = '#F2ECE1';
  linen.ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 256; i += 4) {
    linen.ctx.fillStyle = i % 8 === 0 ? 'rgba(180,164,140,0.12)' : 'rgba(255,255,255,0.22)';
    linen.ctx.fillRect(i, 0, 1.5, 256);
    linen.ctx.fillRect(0, i, 256, 1.5);
  }

  // 6. Pool Tile Mosaic (Emerald / Turquoise)
  const poolTile = createCanvas(256);
  poolTile.ctx.fillStyle = '#1D7470';
  poolTile.ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) {
    for (let x = 0; x < 256; x += 32) {
      const shift = Math.floor((pseudo(x * 3.1 + y * 5.7) - 0.5) * 26);
      poolTile.ctx.fillStyle = `rgb(${28 + shift},${118 + shift},${114 + shift})`;
      poolTile.ctx.fillRect(x + 1, y + 1, 30, 30);
    }
  }

  // 7. Elegant Carved Entrance Sign Texture ("SERENITY")
  const sign = createCanvas(1024);
  sign.canvas.height = 256;
  sign.ctx.fillStyle = '#1F2F25';
  sign.ctx.fillRect(0, 0, 1024, 256);
  sign.ctx.strokeStyle = '#CBB386';
  sign.ctx.lineWidth = 4;
  sign.ctx.strokeRect(22, 22, 980, 212);
  sign.ctx.strokeStyle = 'rgba(203,179,134,0.35)';
  sign.ctx.lineWidth = 1.5;
  sign.ctx.strokeRect(34, 34, 956, 188);
  sign.ctx.fillStyle = '#EADCC1';
  sign.ctx.font = '300 94px Georgia, serif';
  sign.ctx.textAlign = 'center';
  sign.ctx.textBaseline = 'middle';
  sign.ctx.fillText('S E R E N I T Y', 512, 118);
  sign.ctx.fillStyle = '#CBB386';
  sign.ctx.font = '400 22px sans-serif';
  sign.ctx.fillText('LUXURY JUNGLE SPA & SANCTUARY', 512, 186);

  // 8. Stylized Botanical Painting for Guest Suite
  const art = createCanvas(512);
  art.canvas.height = 384;
  art.ctx.fillStyle = '#EFE9DD';
  art.ctx.fillRect(0, 0, 512, 384);
  art.ctx.fillStyle = '#CBB386';
  art.ctx.beginPath();
  art.ctx.arc(256, 192, 112, 0, Math.PI * 2);
  art.ctx.fill();
  art.ctx.fillStyle = '#2B4434';
  art.ctx.beginPath();
  art.ctx.ellipse(235, 210, 62, 110, -0.35, 0, Math.PI * 2);
  art.ctx.fill();
  art.ctx.fillStyle = '#4B6B51';
  art.ctx.beginPath();
  art.ctx.ellipse(298, 190, 44, 90, 0.45, 0, Math.PI * 2);
  art.ctx.fill();

  const textures = {
    limestone: configureTexture(lime.canvas, 3, 2),
    teak: configureTexture(teak.canvas, 2, 2),
    teakDeck: configureTexture(teak.canvas, 6, 4),
    basalt: configureTexture(basalt.canvas, 4, 4),
    ground: configureTexture(ground.canvas, 24, 24),
    linen: configureTexture(linen.canvas, 2, 2),
    poolTile: configureTexture(poolTile.canvas, 8, 5),
    entranceSign: configureTexture(sign.canvas, 1, 1),
    suiteArt: configureTexture(art.canvas, 1, 1),
  };

  return textures;
}

export function disposeResortTextures(textures) {
  if (!textures) return;
  Object.values(textures).forEach((tex) => {
    if (tex && typeof tex.dispose === 'function') tex.dispose();
  });
}
