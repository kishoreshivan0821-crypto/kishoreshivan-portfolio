import * as THREE from 'three';

/**
 * Loads an off-white studio portrait and removes only the exterior connected
 * studio backdrop via border flood-fill so enclosed bright clothing (white tee)
 * and facial highlights stay completely intact.
 */
export const loadCutoutAvatarTexture = (
  imageUrl: string,
  onLoad: (texture: THREE.CanvasTexture) => void,
  onError?: () => void
): (() => void) => {
  let cancelled = false;
  const img = new Image();
  img.crossOrigin = 'anonymous';

  img.onload = () => {
    if (cancelled) {
      return;
    }

    const maxDim = 960;
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    if (!ctx) {
      onError?.();
      return;
    }

    ctx.drawImage(img, 0, 0, width, height);

    try {
      const imageData = ctx.getImageData(0, 0, width, height);
      const data = imageData.data;
      const total = width * height;
      const visited = new Uint8Array(total);
      const queue = new Int32Array(total);
      let head = 0;
      let tail = 0;

      const isStudioBackdrop = (idx: number): boolean => {
        const p = idx * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        // Studio off-white gradient sits around RGB 230-255 with very low chroma
        return luma >= 224 && max - min <= 20;
      };

      const enqueue = (idx: number) => {
        if (!visited[idx] && isStudioBackdrop(idx)) {
          visited[idx] = 1;
          queue[tail++] = idx;
        }
      };

      // Seed flood-fill strictly from outer image edges
      for (let x = 0; x < width; x++) {
        enqueue(x);
        enqueue((height - 1) * width + x);
      }
      for (let y = 1; y < height - 1; y++) {
        enqueue(y * width);
        enqueue(y * width + (width - 1));
      }

      while (head < tail) {
        const idx = queue[head++];
        data[idx * 4 + 3] = 0;

        const x = idx % width;
        const y = (idx - x) / width;

        if (x > 0) enqueue(idx - 1);
        if (x < width - 1) enqueue(idx + 1);
        if (y > 0) enqueue(idx - width);
        if (y < height - 1) enqueue(idx + width);
      }

      // 1px soft anti-aliased edge feathering along cut boundary
      for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
          const idx = y * width + x;
          const p = idx * 4;
          if (data[p + 3] === 0) {
            continue;
          }
          const hasTransparentNeighbor =
            data[(idx - 1) * 4 + 3] === 0 ||
            data[(idx + 1) * 4 + 3] === 0 ||
            data[(idx - width) * 4 + 3] === 0 ||
            data[(idx + width) * 4 + 3] === 0;

          if (hasTransparentNeighbor) {
            const luma = 0.2126 * data[p] + 0.7152 * data[p + 1] + 0.0722 * data[p + 2];
            if (luma > 195) {
              data[p + 3] = Math.round(data[p + 3] * 0.45);
            }
          }
        }
      }

      // Gentle bottom fade so waist-up portrait blends smoothly above desk
      const fadeStart = Math.floor(height * 0.88);
      for (let y = fadeStart; y < height; y++) {
        const t = 1 - (y - fadeStart) / Math.max(1, height - fadeStart);
        for (let x = 0; x < width; x++) {
          const alphaIdx = (y * width + x) * 4 + 3;
          data[alphaIdx] = Math.round(data[alphaIdx] * Math.max(0, t));
        }
      }

      ctx.putImageData(imageData, 0, 0);
    } catch {
      // Fallback: keep original opaque canvas if pixel access is restricted
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
    onLoad(texture);
  };

  img.onerror = () => {
    if (!cancelled) {
      onError?.();
    }
  };

  img.src = imageUrl;

  return () => {
    cancelled = true;
  };
};

export const createMonitorScreenTexture = (): THREE.CanvasTexture => {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 600;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Obsidian Black + Champagne Gold architectural IDE / dashboard screen
    const bgGrad = ctx.createLinearGradient(0, 0, 1024, 600);
    bgGrad.addColorStop(0, '#0B0B0D');
    bgGrad.addColorStop(1, '#141418');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1024, 600);

    // Top window bar
    ctx.fillStyle = '#18181D';
    ctx.fillRect(0, 0, 1024, 56);
    ctx.fillStyle = 'rgba(201, 166, 107, 0.22)';
    ctx.fillRect(0, 56, 1024, 2);

    // Window dots (Champagne Gold + Warm Beige + Muted Warm Gray)
    const dotColors = ['#C9A66B', '#D8C3A5', '#A8A29E'];
    dotColors.forEach((color, idx) => {
      ctx.beginPath();
      ctx.arc(36 + idx * 24, 28, 7, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    });

    // Sidebar navigation rail
    ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.fillRect(24, 82, 200, 492);
    ctx.strokeStyle = 'rgba(201, 166, 107, 0.22)';
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 82, 200, 492);

    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i === 0 ? '#C9A66B' : i === 2 ? '#D8C3A5' : 'rgba(245, 241, 232, 0.22)';
      ctx.fillRect(46, 114 + i * 44, i === 0 ? 140 : 112 + (i % 3) * 12, 14);
    }

    // Main architecture cards
    ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.fillRect(248, 82, 752, 224);
    ctx.strokeRect(248, 82, 752, 224);

    // Ivory + Warm Beige + Champagne Gold visual code lines
    const codeLines = [
      { w: 220, c: '#C9A66B' },
      { w: 460, c: '#F5F1E8' },
      { w: 340, c: '#D8C3A5' },
      { w: 520, c: '#A8A29E' },
      { w: 290, c: '#C9A66B' },
    ];
    codeLines.forEach((line, idx) => {
      ctx.fillStyle = line.c;
      ctx.fillRect(284, 116 + idx * 34, line.w, 12);
    });

    // Bottom metric panels
    ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.fillRect(248, 330, 364, 244);
    ctx.strokeRect(248, 330, 364, 244);

    ctx.fillRect(636, 330, 364, 244);
    ctx.strokeRect(636, 330, 364, 244);

    // Bar chart inside left panel
    const heights = [76, 118, 92, 146, 124, 168];
    heights.forEach((h, idx) => {
      ctx.fillStyle = idx === 4 ? '#C9A66B' : idx % 2 === 0 ? '#D8C3A5' : '#F5F1E8';
      ctx.fillRect(282 + idx * 50, 536 - h, 28, h);
    });

    // Ring gauge inside right panel
    ctx.beginPath();
    ctx.arc(818, 452, 64, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(245, 241, 232, 0.14)';
    ctx.lineWidth = 16;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(818, 452, 64, -Math.PI * 0.5, Math.PI * 0.85);
    ctx.strokeStyle = '#C9A66B';
    ctx.lineWidth = 16;
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
};

export const createTechnologyPanelTexture = (label: string): THREE.CanvasTexture => {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(11, 11, 13, 0.78)';
    ctx.beginPath();
    ctx.roundRect(8, 8, 496, 176, 28);
    ctx.fill();

    ctx.strokeStyle = 'rgba(201, 166, 107, 0.75)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(8, 8, 496, 176, 28);
    ctx.stroke();

    ctx.fillStyle = 'rgba(201, 166, 107, 0.9)';
    ctx.beginPath();
    ctx.arc(48, 96, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#A8A29E';
    ctx.font = '500 22px "JetBrains Mono", monospace';
    ctx.letterSpacing = '3px';
    ctx.fillText('VERIFIED STACK', 78, 70);

    ctx.fillStyle = '#F5F1E8';
    ctx.font = '600 42px "Plus Jakarta Sans", sans-serif';
    ctx.letterSpacing = '0px';
    ctx.fillText(label, 78, 132);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
};

export const createSocialIconTexture = (kind: 'github' | 'linkedin'): THREE.CanvasTexture => {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, 512, 512);

    // Obsidian + Champagne Gold metallic disc backdrop
    const grad = ctx.createRadialGradient(200, 170, 30, 256, 256, 236);
    grad.addColorStop(0, '#262428');
    grad.addColorStop(0.55, '#141418');
    grad.addColorStop(1, '#0B0B0D');

    ctx.beginPath();
    ctx.arc(256, 256, 224, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.lineWidth = 12;
    ctx.strokeStyle = kind === 'github' ? '#C9A66B' : '#D8C3A5';
    ctx.stroke();

    if (kind === 'github') {
      ctx.save();
      ctx.translate(136, 136);
      ctx.scale(10, 10);
      const path = new Path2D(
        'M12 0.3C5.37 0.3 0 5.67 0 12.3c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.9-.01 3.29 0 .32.22.7.83.58C20.56 22.1 24 17.6 24 12.3 24 5.67 18.63 0.3 12 0.3z'
      );
      ctx.fillStyle = '#F5F1E8';
      ctx.fill(path);
      ctx.restore();
    } else {
      ctx.fillStyle = '#C9A66B';
      ctx.beginPath();
      ctx.roundRect(136, 136, 240, 240, 44);
      ctx.fill();

      ctx.lineWidth = 6;
      ctx.strokeStyle = 'rgba(245, 241, 232, 0.35)';
      ctx.stroke();

      ctx.fillStyle = '#0B0B0D';
      ctx.beginPath();
      ctx.arc(198, 194, 21, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(180, 232, 36, 110);

      ctx.beginPath();
      ctx.moveTo(240, 232);
      ctx.lineTo(274, 232);
      ctx.lineTo(274, 248);
      ctx.quadraticCurveTo(290, 226, 318, 228);
      ctx.quadraticCurveTo(352, 230, 352, 274);
      ctx.lineTo(352, 342);
      ctx.lineTo(316, 342);
      ctx.lineTo(316, 282);
      ctx.quadraticCurveTo(316, 260, 296, 260);
      ctx.quadraticCurveTo(276, 260, 276, 282);
      ctx.lineTo(276, 342);
      ctx.lineTo(240, 342);
      ctx.closePath();
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
};
