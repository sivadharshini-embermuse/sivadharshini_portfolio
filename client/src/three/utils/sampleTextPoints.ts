export interface SampledTextBuffers {
  targets: Float32Array;
  scatters: Float32Array;
  randoms: Float32Array;
  colorMix: Float32Array;
  count: number;
}

export function sampleTextPoints(
  text: string,
  targetCount = 9200,
  worldWidth = 8.9
): SampledTextBuffers {
  const safeText = (text || 'YOUR NAME').trim().toUpperCase();
  const canvas = document.createElement('canvas');
  const width = 1600;
  const height = 240;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    return createFallbackBuffers(targetCount, worldWidth);
  }

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Refined single-line Space Grotesk display font: distinctive yet super readable
  let fontSize = 132;
  ctx.font = `700 ${fontSize}px "Space Grotesk", "DM Sans", system-ui, sans-serif`;
  while (ctx.measureText(safeText).width > width * 0.86 && fontSize > 56) {
    fontSize -= 4;
    ctx.font = `700 ${fontSize}px "Space Grotesk", "DM Sans", system-ui, sans-serif`;
  }

  // Explicitly measure & draw on one guaranteed horizontal line (keeps initial J attached)
  const metrics = ctx.measureText(safeText);
  const startX = (width - metrics.width) / 2;
  ctx.textAlign = 'left';
  ctx.fillText(safeText, startX, height / 2);

  const image = ctx.getImageData(0, 0, width, height);
  const pixels = image.data;

  const candidates: Array<{ x: number; y: number }> = [];
  const step = 2;

  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const alpha = pixels[(y * width + x) * 4 + 3];
      if (alpha > 150) {
        candidates.push({ x, y });
      }
    }
  }

  if (candidates.length === 0) {
    return createFallbackBuffers(targetCount, worldWidth);
  }

  // Shuffle uniformly so every single letter stroke gets even, crisp coverage
  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = candidates[i];
    candidates[i] = candidates[j];
    candidates[j] = tmp;
  }

  const count = Math.min(targetCount, Math.max(3000, candidates.length));
  const targets = new Float32Array(count * 3);
  const scatters = new Float32Array(count * 3);
  const randoms = new Float32Array(count * 3);
  const colorMix = new Float32Array(count);

  const aspect = height / width;
  const worldHeight = worldWidth * aspect;

  for (let i = 0; i < count; i++) {
    const pick = candidates[i % candidates.length];
    const nx = (pick.x / width - 0.5) * worldWidth;
    const ny = -(pick.y / height - 0.5) * worldHeight + 0.18;
    const nz = (Math.random() - 0.5) * 0.06;

    targets[i * 3] = nx;
    targets[i * 3 + 1] = ny;
    targets[i * 3 + 2] = nz;

    // Volumetric scatter that converges sharply into the letterforms
    const angle = Math.random() * Math.PI * 2;
    const radius = 2.4 + Math.random() * 7.8;
    scatters[i * 3] = Math.cos(angle) * radius;
    scatters[i * 3 + 1] = (Math.random() - 0.5) * 5.6;
    scatters[i * 3 + 2] = (Math.random() - 0.35) * 12.0;

    randoms[i * 3] = Math.random();
    randoms[i * 3 + 1] = Math.random();
    randoms[i * 3 + 2] = Math.random();

    // Primarily crisp ice-white for readability, accented with electric cyan & sparse amber
    const roll = Math.random();
    if (roll < 0.68) colorMix[i] = 0.0;
    else if (roll < 0.94) colorMix[i] = 0.55;
    else colorMix[i] = 1.0;
  }

  return { targets, scatters, randoms, colorMix, count };
}

function createFallbackBuffers(count: number, worldWidth: number): SampledTextBuffers {
  const targets = new Float32Array(count * 3);
  const scatters = new Float32Array(count * 3);
  const randoms = new Float32Array(count * 3);
  const colorMix = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2;
    targets[i * 3] = Math.cos(t) * (worldWidth * 0.24);
    targets[i * 3 + 1] = Math.sin(t) * 1.1;
    targets[i * 3 + 2] = (Math.random() - 0.5) * 0.3;

    scatters[i * 3] = (Math.random() - 0.5) * 12;
    scatters[i * 3 + 1] = (Math.random() - 0.5) * 7;
    scatters[i * 3 + 2] = (Math.random() - 0.5) * 10;

    randoms[i * 3] = Math.random();
    randoms[i * 3 + 1] = Math.random();
    randoms[i * 3 + 2] = Math.random();
    colorMix[i] = Math.random() > 0.85 ? 1.0 : 0.5;
  }

  return { targets, scatters, randoms, colorMix, count };
}
