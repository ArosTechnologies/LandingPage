import { useEffect, useRef } from 'react';

export interface ProductAsciiBgProps {
  variant: 'pacs' | 'pohua';
}

interface Particle {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseChar: string;
  char: string;
  baseColor: string;
  isEdge: boolean;
  scrambleHold: number;
  twinklePhase: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
}

const CORE_CHARS = ['@', '#', '%', 'W', 'M', '8', '&', '$', 'B', 'X', 'H', '0', 'A', 'R', 'O', 'S'];
const MID_CHARS = ['=', '+', '*', '~', '^', '/', '\\', '{', '}', '[', ']', '<', '>'];
const EDGE_CHARS = ['/', '\\', '|', '-', '+', '=', '*', ':'];
const SCRAMBLE_GLYPHS = ['#', '@', '%', '&', '$', '/', '\\', '=', '+', '*', '0', '1', '<', '>'];

const getAlpha = (data: Uint8ClampedArray, w: number, h: number, x: number, y: number): number => {
  if (x < 0 || x >= w || y < 0 || y >= h) return 0;
  return data[(y * w + x) * 4 + 3];
};

/* ============================================================================
   PohuaScolar: Solid-filled school utensils with destination-out cutouts
   grounded on a continuous classroom desk bar.
   ============================================================================ */

const drawBookStackAndApple = (ctx: CanvasRenderingContext2D, cx: number, baseY: number, s: number) => {
  ctx.save();
  ctx.fillStyle = '#000000';

  // Bottom thick book
  ctx.fillRect(cx - 56 * s, baseY - 30 * s, 112 * s, 30 * s);
  // Middle book (slightly offset)
  ctx.fillRect(cx - 48 * s, baseY - 58 * s, 102 * s, 26 * s);
  // Top smaller book
  ctx.fillRect(cx - 52 * s, baseY - 82 * s, 94 * s, 22 * s);

  // Apple resting on top of the stack
  const appleY = baseY - 102 * s;
  ctx.beginPath();
  ctx.arc(cx - 10 * s, appleY, 20 * s, 0, Math.PI * 2);
  ctx.arc(cx + 8 * s, appleY, 20 * s, 0, Math.PI * 2);
  ctx.fill();
  // Stem & leaf
  ctx.fillRect(cx - 3 * s, appleY - 32 * s, 6 * s, 16 * s);
  ctx.beginPath();
  ctx.ellipse(cx + 12 * s, appleY - 26 * s, 11 * s, 5 * s, -0.4, 0, Math.PI * 2);
  ctx.fill();

  // Negative-space page & spine cutouts
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillRect(cx - 44 * s, baseY - 22 * s, 86 * s, 14 * s);
  ctx.fillRect(cx - 36 * s, baseY - 50 * s, 78 * s, 10 * s);
  ctx.fillRect(cx - 40 * s, baseY - 75 * s, 70 * s, 8 * s);
  // Subtle highlight crescent on apple
  ctx.beginPath();
  ctx.arc(cx - 14 * s, appleY - 5 * s, 5 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
};

const drawLaptopSolid = (ctx: CanvasRenderingContext2D, cx: number, baseY: number, s: number) => {
  ctx.save();
  ctx.fillStyle = '#000000';

  // Solid screen housing
  ctx.fillRect(cx - 56 * s, baseY - 122 * s, 112 * s, 84 * s);
  // Solid keyboard trapezoid deck
  ctx.beginPath();
  ctx.moveTo(cx - 56 * s, baseY - 34 * s);
  ctx.lineTo(cx + 56 * s, baseY - 34 * s);
  ctx.lineTo(cx + 74 * s, baseY);
  ctx.lineTo(cx - 74 * s, baseY);
  ctx.closePath();
  ctx.fill();

  // Cutout inner screen frame + code lines + trackpad
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillRect(cx - 44 * s, baseY - 110 * s, 88 * s, 60 * s);
  ctx.fillRect(cx - 18 * s, baseY - 12 * s, 36 * s, 6 * s);
  ctx.restore();

  // Re-add solid code bars inside screen
  ctx.save();
  ctx.fillStyle = '#000000';
  ctx.fillRect(cx - 34 * s, baseY - 98 * s, 44 * s, 8 * s);
  ctx.fillRect(cx - 34 * s, baseY - 82 * s, 68 * s, 8 * s);
  ctx.fillRect(cx - 34 * s, baseY - 66 * s, 52 * s, 8 * s);
  ctx.restore();
};

const drawGradCapSolid = (ctx: CanvasRenderingContext2D, cx: number, baseY: number, s: number) => {
  ctx.save();
  ctx.fillStyle = '#000000';

  // Skull cap base resting on desk
  ctx.beginPath();
  ctx.moveTo(cx - 42 * s, baseY - 76 * s);
  ctx.lineTo(cx + 42 * s, baseY - 76 * s);
  ctx.lineTo(cx + 42 * s, baseY - 18 * s);
  ctx.quadraticCurveTo(cx, baseY + 6 * s, cx - 42 * s, baseY - 18 * s);
  ctx.closePath();
  ctx.fill();

  // Wide mortarboard diamond on top
  ctx.beginPath();
  ctx.moveTo(cx, baseY - 134 * s);
  ctx.lineTo(cx + 76 * s, baseY - 94 * s);
  ctx.lineTo(cx, baseY - 54 * s);
  ctx.lineTo(cx - 76 * s, baseY - 94 * s);
  ctx.closePath();
  ctx.fill();

  // Draping tassel
  ctx.fillRect(cx + 54 * s, baseY - 88 * s, 8 * s, 66 * s);
  ctx.beginPath();
  ctx.arc(cx + 58 * s, baseY - 16 * s, 11 * s, 0, Math.PI * 2);
  ctx.fill();

  // Cutout gap separating diamond from skull cap for crisp silhouette
  ctx.globalCompositeOperation = 'destination-out';
  ctx.lineWidth = Math.max(4, 6 * s);
  ctx.strokeStyle = '#000000';
  ctx.beginPath();
  ctx.moveTo(cx - 46 * s, baseY - 76 * s);
  ctx.lineTo(cx, baseY - 50 * s);
  ctx.lineTo(cx + 46 * s, baseY - 76 * s);
  ctx.stroke();
  ctx.restore();
};

const drawOpenBookSolid = (ctx: CanvasRenderingContext2D, cx: number, baseY: number, s: number) => {
  ctx.save();
  ctx.fillStyle = '#000000';

  // Solid left & right arched book cover + pages
  ctx.beginPath();
  ctx.moveTo(cx, baseY - 6 * s);
  ctx.quadraticCurveTo(cx - 42 * s, baseY - 26 * s, cx - 78 * s, baseY - 8 * s);
  ctx.lineTo(cx - 78 * s, baseY - 102 * s);
  ctx.quadraticCurveTo(cx - 42 * s, baseY - 120 * s, cx, baseY - 98 * s);
  ctx.quadraticCurveTo(cx + 42 * s, baseY - 120 * s, cx + 78 * s, baseY - 102 * s);
  ctx.lineTo(cx + 78 * s, baseY - 8 * s);
  ctx.quadraticCurveTo(cx + 42 * s, baseY - 26 * s, cx, baseY - 6 * s);
  ctx.closePath();
  ctx.fill();

  // Crisp negative-space spine + text lines
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillRect(cx - 3.5 * s, baseY - 98 * s, 7 * s, 90 * s);
  for (let i = 0; i < 4; i++) {
    const ly = baseY - (84 - i * 17) * s;
    ctx.fillRect(cx - 62 * s, ly, 46 * s, 6.5 * s);
    ctx.fillRect(cx + 16 * s, ly, 46 * s, 6.5 * s);
  }
  ctx.restore();
};

const drawPencilCupSolid = (ctx: CanvasRenderingContext2D, cx: number, baseY: number, s: number) => {
  ctx.save();
  ctx.fillStyle = '#000000';

  // Ruler sticking out left
  ctx.save();
  ctx.translate(cx - 18 * s, baseY - 72 * s);
  ctx.rotate(-0.18);
  ctx.fillRect(-14 * s, -72 * s, 28 * s, 76 * s);
  ctx.restore();

  // Sharpened pencil sticking out center
  ctx.fillRect(cx - 2 * s, baseY - 144 * s, 18 * s, 76 * s);
  ctx.beginPath();
  ctx.moveTo(cx - 2 * s, baseY - 144 * s);
  ctx.lineTo(cx + 7 * s, baseY - 168 * s);
  ctx.lineTo(cx + 16 * s, baseY - 144 * s);
  ctx.closePath();
  ctx.fill();

  // Tilted pen/highlighter sticking out right
  ctx.save();
  ctx.translate(cx + 22 * s, baseY - 70 * s);
  ctx.rotate(0.24);
  ctx.fillRect(-9 * s, -68 * s, 18 * s, 70 * s);
  ctx.restore();

  // Solid trapezoid cup body
  ctx.beginPath();
  ctx.moveTo(cx - 42 * s, baseY - 76 * s);
  ctx.lineTo(cx + 42 * s, baseY - 76 * s);
  ctx.lineTo(cx + 32 * s, baseY);
  ctx.lineTo(cx - 32 * s, baseY);
  ctx.closePath();
  ctx.fill();

  // Cutout rim band & ruler notches
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillRect(cx - 44 * s, baseY - 62 * s, 88 * s, 6 * s);
  ctx.fillRect(cx - 2 * s, baseY - 144 * s, 18 * s, 5 * s);
  ctx.restore();
};

const drawNotebookSolid = (ctx: CanvasRenderingContext2D, cx: number, baseY: number, s: number) => {
  ctx.save();
  ctx.fillStyle = '#000000';

  // Solid cover
  ctx.fillRect(cx - 38 * s, baseY - 122 * s, 80 * s, 122 * s);
  // Spiral coil tabs on left edge
  for (let i = 0; i < 6; i++) {
    const ry = baseY - (108 - i * 18) * s;
    ctx.fillRect(cx - 50 * s, ry, 20 * s, 8 * s);
  }

  // Negative-space cutout label & ruled lines
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillRect(cx - 18 * s, baseY - 102 * s, 44 * s, 22 * s);
  for (let i = 0; i < 3; i++) {
    ctx.fillRect(cx - 18 * s, baseY - (64 - i * 18) * s, 44 * s, 6 * s);
  }
  ctx.restore();
};

const drawBackpackSolid = (ctx: CanvasRenderingContext2D, cx: number, baseY: number, s: number) => {
  ctx.save();
  ctx.fillStyle = '#000000';

  // Top handle
  ctx.lineWidth = Math.max(6, 9 * s);
  ctx.strokeStyle = '#000000';
  ctx.beginPath();
  ctx.arc(cx, baseY - 130 * s, 17 * s, Math.PI, 0);
  ctx.stroke();

  // Main rounded body
  ctx.beginPath();
  ctx.moveTo(cx - 50 * s, baseY);
  ctx.lineTo(cx - 50 * s, baseY - 88 * s);
  ctx.quadraticCurveTo(cx - 50 * s, baseY - 126 * s, cx, baseY - 126 * s);
  ctx.quadraticCurveTo(cx + 50 * s, baseY - 126 * s, cx + 50 * s, baseY - 88 * s);
  ctx.lineTo(cx + 50 * s, baseY);
  ctx.closePath();
  ctx.fill();

  // Side pockets
  ctx.fillRect(cx - 60 * s, baseY - 54 * s, 14 * s, 48 * s);
  ctx.fillRect(cx + 46 * s, baseY - 54 * s, 14 * s, 48 * s);

  // Cutout upper flap seam & front pocket outline
  ctx.globalCompositeOperation = 'destination-out';
  ctx.lineWidth = Math.max(4, 6 * s);
  ctx.beginPath();
  ctx.moveTo(cx - 38 * s, baseY - 82 * s);
  ctx.quadraticCurveTo(cx, baseY - 68 * s, cx + 38 * s, baseY - 82 * s);
  ctx.stroke();
  ctx.strokeRect(cx - 32 * s, baseY - 56 * s, 64 * s, 42 * s);
  ctx.restore();
};

const drawGlobeAndCalcSolid = (ctx: CanvasRenderingContext2D, cx: number, baseY: number, s: number) => {
  ctx.save();
  ctx.fillStyle = '#000000';
  ctx.strokeStyle = '#000000';

  // Globe on left side of pair
  const gx = cx - 20 * s;
  const gy = baseY - 84 * s;
  ctx.beginPath();
  ctx.arc(gx, gy, 40 * s, 0, Math.PI * 2);
  ctx.fill();

  ctx.lineWidth = Math.max(5, 8 * s);
  ctx.beginPath();
  ctx.arc(gx, gy, 52 * s, Math.PI * 0.52, Math.PI * 1.48);
  ctx.stroke();
  // Pedestal base
  ctx.fillRect(gx - 5 * s, gy + 50 * s, 10 * s, 26 * s);
  ctx.fillRect(gx - 30 * s, baseY - 12 * s, 60 * s, 12 * s);

  // Cutout globe equator & meridian
  ctx.globalCompositeOperation = 'destination-out';
  ctx.lineWidth = Math.max(4, 5.5 * s);
  ctx.beginPath();
  ctx.ellipse(gx, gy, 40 * s, 14 * s, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(gx, gy - 40 * s);
  ctx.lineTo(gx, gy + 40 * s);
  ctx.stroke();
  ctx.restore();

  // Calculator tightly paired beside globe on right
  ctx.save();
  ctx.fillStyle = '#000000';
  const kx = cx + 48 * s;
  ctx.fillRect(kx - 30 * s, baseY - 94 * s, 60 * s, 94 * s);

  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillRect(kx - 20 * s, baseY - 82 * s, 40 * s, 18 * s);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      ctx.fillRect(kx - 18 * s + col * 14 * s, baseY - 54 * s + row * 15 * s, 9 * s, 9 * s);
    }
  }
  ctx.restore();
};

const drawPohuaScene = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
  const isMobile = width < 768;
  const baselineY = height - (isMobile ? 16 : 22);

  if (isMobile) {
    const span = width * 0.94;
    const startX = (width - span) / 2;
    const items = [
      { draw: drawGradCapSolid, weight: 1.0 },
      { draw: drawOpenBookSolid, weight: 1.05 },
      { draw: drawPencilCupSolid, weight: 0.85 },
      { draw: drawBackpackSolid, weight: 0.95 },
    ];
    const totalWeight = items.reduce((acc, it) => acc + it.weight, 0);
    const s = Math.min(0.7, span / 540);

    // Continuous desk bar grounding the entire scene
    ctx.fillStyle = '#000000';
    ctx.fillRect(startX, baselineY, span, 7);

    let cursorX = startX;
    for (const item of items) {
      const slotW = (item.weight / totalWeight) * span;
      item.draw(ctx, cursorX + slotW * 0.5, baselineY, s);
      cursorX += slotW;
    }
  } else {
    const span = Math.min(width * 0.94, 1380);
    const startX = (width - span) / 2;
    const items = [
      { draw: drawBookStackAndApple, weight: 0.95 },
      { draw: drawLaptopSolid, weight: 1.15 },
      { draw: drawGradCapSolid, weight: 1.1 },
      { draw: drawOpenBookSolid, weight: 1.15 },
      { draw: drawPencilCupSolid, weight: 0.85 },
      { draw: drawNotebookSolid, weight: 0.85 },
      { draw: drawBackpackSolid, weight: 1.0 },
      { draw: drawGlobeAndCalcSolid, weight: 1.2 },
    ];
    const totalWeight = items.reduce((acc, it) => acc + it.weight, 0);
    const s = Math.min(1.02, Math.max(0.68, span / 1280));

    // Continuous desk bar grounding all 8 school items together as one cohesive scene
    ctx.fillStyle = '#000000';
    ctx.fillRect(startX, baselineY, span, 8);

    let cursorX = startX;
    for (const item of items) {
      const slotW = (item.weight / totalWeight) * span;
      item.draw(ctx, cursorX + slotW * 0.5, baselineY, s);
      cursorX += slotW;
    }
  }
};

/* ============================================================================
   AROS PACS: Prominent, bold ECG Heartbeat Monitor Trace
   ============================================================================ */

const drawPacsScene = (ctx: CanvasRenderingContext2D, width: number, height: number): number => {
  const isMobile = width < 768;
  const ecgBaseY = height - (isMobile ? 64 : 88);
  const ecgStartX = width * 0.02;
  const ecgEndX = width * 0.98;
  const ecgSpan = ecgEndX - ecgStartX;
  const amp = isMobile ? 56 : 86;
  const cycles = isMobile ? 2 : 3;
  const cycleW = ecgSpan / cycles;

  ctx.strokeStyle = '#000000';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Thick, bold ECG heartbeat waveform (2-3+ ASCII rows thick)
  ctx.lineWidth = isMobile ? 10 : 15;
  ctx.beginPath();
  ctx.moveTo(ecgStartX, ecgBaseY);

  for (let i = 0; i < cycles; i++) {
    const cx = ecgStartX + i * cycleW;
    ctx.lineTo(cx + cycleW * 0.18, ecgBaseY);
    // P-wave
    ctx.lineTo(cx + cycleW * 0.24, ecgBaseY - amp * 0.22);
    ctx.lineTo(cx + cycleW * 0.3, ecgBaseY);
    // Q-R-S cardiac spike
    ctx.lineTo(cx + cycleW * 0.38, ecgBaseY);
    ctx.lineTo(cx + cycleW * 0.42, ecgBaseY + amp * 0.28);
    ctx.lineTo(cx + cycleW * 0.48, ecgBaseY - amp);
    ctx.lineTo(cx + cycleW * 0.54, ecgBaseY + amp * 0.42);
    ctx.lineTo(cx + cycleW * 0.59, ecgBaseY);
    // T-wave
    ctx.lineTo(cx + cycleW * 0.68, ecgBaseY);
    ctx.lineTo(cx + cycleW * 0.74, ecgBaseY - amp * 0.32);
    ctx.lineTo(cx + cycleW * 0.81, ecgBaseY);
    ctx.lineTo(cx + cycleW, ecgBaseY);
  }
  ctx.stroke();

  return ecgBaseY - amp * 0.45;
};

/**
 * Interactive high-density product ASCII background canvas:
 * - AROS PACS: prominent ECG trace with live sweeping cardiac monitor activation
 * - PohuaScolar: unified solid-cutout school desk panorama with subtle hover interaction
 */
const ProductAsciiBg = ({ variant }: ProductAsciiBgProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let particles: Particle[] = [];
    const shockwaves: Shockwave[] = [];
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let fontSizePx = 6;
    let animId = 0;
    let isVisible = true;
    let rPeakThresholdY = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      radius: 135,
    };

    const isPohua = variant === 'pohua';
    const palette = isPohua ? ['#0b775d', '#0d4552', '#149675'] : ['#ff4500', '#e63e00', '#ff6a2b'];

    const buildParticles = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const isMobile = width < 768;
      const cellSize = isMobile ? 4.5 : 5;
      fontSizePx = Math.round(cellSize * 1.18);
      pointer.radius = isMobile ? 85 : 135;

      const offscreen = document.createElement('canvas');
      offscreen.width = Math.ceil(width);
      offscreen.height = Math.ceil(height);
      const offCtx = offscreen.getContext('2d');
      if (!offCtx) return;

      if (isPohua) {
        drawPohuaScene(offCtx, width, height);
      } else {
        rPeakThresholdY = drawPacsScene(offCtx, width, height);
      }

      const imgData = offCtx.getImageData(0, 0, offscreen.width, offscreen.height).data;
      const nextParticles: Particle[] = [];

      const cols = Math.floor(width / cellSize);
      const rows = Math.floor(height / cellSize);
      const offsetX = (width - cols * cellSize) / 2 + cellSize / 2;
      const offsetY = (height - rows * cellSize) / 2 + cellSize / 2;
      const neighborStep = 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const px = Math.round(offsetX + c * cellSize);
          const py = Math.round(offsetY + r * cellSize);
          if (px < 0 || px >= offscreen.width || py < 0 || py >= offscreen.height) continue;

          const alpha = getAlpha(imgData, offscreen.width, offscreen.height, px, py);
          if (alpha < 85) continue;

          const leftA = getAlpha(imgData, offscreen.width, offscreen.height, px - neighborStep, py);
          const rightA = getAlpha(imgData, offscreen.width, offscreen.height, px + neighborStep, py);
          const upA = getAlpha(imgData, offscreen.width, offscreen.height, px, py - neighborStep);
          const downA = getAlpha(imgData, offscreen.width, offscreen.height, px, py + neighborStep);

          const isEdge = leftA < 80 || rightA < 80 || upA < 80 || downA < 80;
          const hash = (((c * 73856093) ^ (r * 19349663)) >>> 0);

          let baseChar: string;
          if (isEdge) {
            baseChar = EDGE_CHARS[hash % EDGE_CHARS.length];
          } else {
            const wave = Math.sin(c * 0.25 + r * 0.2) + Math.cos((c - r) * 0.15);
            baseChar = wave > -0.25
              ? CORE_CHARS[hash % CORE_CHARS.length]
              : MID_CHARS[hash % MID_CHARS.length];
          }

          const baseColor = isEdge
            ? palette[0]
            : palette[hash % palette.length];

          nextParticles.push({
            homeX: px,
            homeY: py,
            x: px,
            y: py,
            vx: 0,
            vy: 0,
            baseChar,
            char: baseChar,
            baseColor,
            isEdge,
            scrambleHold: 0,
            twinklePhase: (hash % 628) / 100,
          });
        }
      }

      particles = nextParticles;
      if (reducedMotion) {
        drawFrame(performance.now(), true);
      }
    };

    const drawFrame = (now: number, staticOnly = false) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const baseFont = `700 ${fontSizePx}px "JetBrains Mono", "SF Mono", "Fira Code", monospace`;
      const activeFont = `700 ${Math.round(fontSizePx * 1.24)}px "JetBrains Mono", "SF Mono", "Fira Code", monospace`;

      if (!isPohua) {
        // AROS PACS: Live Cardiac Monitor Heartbeat Activation (no displacement / no wave)
        const sweepWidth = width + 320;
        const headX = ((now * (sweepWidth / 2400)) % sweepWidth) - 40;
        const leadRadius = 24;
        const tailLength = 290;
        const hoverRadius = pointer.radius;
        const hoverRadiusSq = hoverRadius * hoverRadius;

        const peakParticles: Particle[] = [];
        const leadParticles: Particle[] = [];

        ctx.font = baseFont;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          if (staticOnly) {
            ctx.globalAlpha = 0.5;
            ctx.fillStyle = p.baseColor;
            ctx.fillText(p.char, p.homeX, p.homeY);
            continue;
          }

          const distFromHead = headX - p.homeX;
          const isLead = Math.abs(distFromHead) <= leadRadius;
          const isTail = distFromHead > leadRadius && distFromHead < tailLength;
          const isRPeak = p.homeY < rPeakThresholdY;

          let hoverAlpha = 0;
          if (pointer.active) {
            const dx = p.homeX - pointer.x;
            const dy = p.homeY - pointer.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < hoverRadiusSq) {
              const dist = Math.sqrt(dSq);
              hoverAlpha = 0.35 + (1 - dist / hoverRadius) * 0.62;
              if (Math.random() < 0.14) {
                p.char = SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
                p.scrambleHold = 7;
              }
            }
          }

          if (isLead) {
            if (Math.random() < 0.4) {
              p.char = SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
              p.scrambleHold = 6;
            }
            leadParticles.push(p);
            continue;
          }

          if (p.scrambleHold > 0) {
            p.scrambleHold--;
            if (p.scrambleHold === 0) {
              p.char = p.baseChar;
            }
          } else if (p.char !== p.baseChar) {
            p.char = p.baseChar;
          }

          if (isTail && isRPeak && distFromHead < 170) {
            peakParticles.push(p);
            continue;
          }

          let alpha = 0.24;
          if (isTail) {
            const decay = 1 - (distFromHead - leadRadius) / (tailLength - leadRadius);
            alpha = Math.max(alpha, 0.24 + decay * 0.72);
          }
          if (hoverAlpha > alpha) {
            alpha = hoverAlpha;
          }

          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.baseColor;
          ctx.fillText(p.char, p.homeX, p.homeY);
        }

        // QRS R-Peak Lub-Dub intensification pass
        if (peakParticles.length > 0) {
          ctx.font = activeFont;
          ctx.fillStyle = '#ff2a00';
          ctx.globalAlpha = 1;
          for (let i = 0; i < peakParticles.length; i++) {
            const p = peakParticles[i];
            ctx.fillText(p.char, p.homeX, p.homeY);
          }
        }

        // Active Monitor Beam Leading Edge pass
        if (leadParticles.length > 0) {
          ctx.font = activeFont;
          ctx.globalAlpha = 1;
          for (let i = 0; i < leadParticles.length; i++) {
            const p = leadParticles[i];
            ctx.fillStyle = i % 4 === 0 ? '#111111' : '#ff2200';
            ctx.fillText(p.char, p.homeX, p.homeY);
          }
        }

        ctx.globalAlpha = 1;
        return;
      }

      // PohuaScolar: Unified School Desk Panorama with gentle cursor interactivity
      for (let s = shockwaves.length - 1; s >= 0; s--) {
        shockwaves[s].radius += 11;
        if (shockwaves[s].radius > shockwaves[s].maxRadius) {
          shockwaves.splice(s, 1);
        }
      }

      const pRadius = pointer.radius;
      const pRadiusSq = pRadius * pRadius;
      const coreRadius = pRadius * 0.36;
      const coreParticles: Particle[] = [];

      ctx.font = baseFont;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!staticOnly) {
          let nearCore = false;
          let nearInfluence = false;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < pRadiusSq && distSq > 0.001) {
              nearInfluence = true;
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / pRadius) * 1.45;
              const nx = dx / dist;
              const ny = dy / dist;

              p.vx += nx * force - ny * force * 0.25;
              p.vy += ny * force + nx * force * 0.25;

              p.scrambleHold = 8;
              if (Math.random() < 0.3) {
                p.char = SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
              }

              if (dist < coreRadius) {
                nearCore = true;
              }
            }
          }

          for (let s = 0; s < shockwaves.length; s++) {
            const sw = shockwaves[s];
            const dx = p.x - sw.x;
            const dy = p.y - sw.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const band = Math.abs(dist - sw.radius);
            if (band < 32 && dist > 0.001) {
              const push = (1 - band / 32) * 3.2;
              p.vx += (dx / dist) * push;
              p.vy += (dy / dist) * push;
              p.scrambleHold = 10;
              p.char = SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
            }
          }

          const homeDx = p.homeX - p.x;
          const homeDy = p.homeY - p.y;
          p.vx += homeDx * 0.1;
          p.vy += homeDy * 0.1;
          p.vx *= 0.82;
          p.vy *= 0.82;
          p.x += p.vx;
          p.y += p.vy;

          const speedSq = p.vx * p.vx + p.vy * p.vy;
          if (p.scrambleHold > 0) {
            p.scrambleHold--;
            if (p.scrambleHold === 0 && speedSq < 0.12) {
              p.char = p.baseChar;
            } else if (speedSq > 0.3 && Math.random() < 0.22) {
              p.char = SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
            }
          } else if (p.char !== p.baseChar && speedSq < 0.08) {
            p.char = p.baseChar;
          }

          if (!nearInfluence && Math.sin(now * 0.002 + p.twinklePhase) > 0.997) {
            p.char = SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
            p.scrambleHold = 5;
          }

          if (nearCore) {
            coreParticles.push(p);
            continue;
          }

          ctx.globalAlpha = nearInfluence || speedSq > 0.4 ? 0.95 : p.isEdge ? 0.7 : 0.58;
          ctx.fillStyle = p.baseColor;
          ctx.fillText(p.char, p.x, p.y);
        } else {
          ctx.globalAlpha = p.isEdge ? 0.7 : 0.58;
          ctx.fillStyle = p.baseColor;
          ctx.fillText(p.char, p.x, p.y);
        }
      }

      if (coreParticles.length > 0) {
        ctx.font = activeFont;
        ctx.fillStyle = '#0d4552';
        ctx.globalAlpha = 0.96;
        for (let i = 0; i < coreParticles.length; i++) {
          const p = coreParticles[i];
          ctx.fillText(p.char, p.x, p.y);
        }
      }

      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      if (isVisible && !reducedMotion) {
        drawFrame(now, false);
        animId = window.requestAnimationFrame(loop);
      }
    };

    const startLoop = () => {
      if (!reducedMotion && !animId && isVisible && particles.length > 0) {
        animId = window.requestAnimationFrame(loop);
      }
    };

    const stopLoop = () => {
      if (animId) {
        window.cancelAnimationFrame(animId);
        animId = 0;
      }
    };

    const heroSection = canvas.closest('section') || canvas;

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = clientX - rect.left;
      pointer.y = clientY - rect.top;
      pointer.active = true;
    };

    const onPointerMove = (e: Event) => {
      const pe = e as PointerEvent;
      updatePointer(pe.clientX, pe.clientY);
    };

    const onPointerDown = (e: Event) => {
      const pe = e as PointerEvent;
      const rect = canvas.getBoundingClientRect();
      const sx = pe.clientX - rect.left;
      const sy = pe.clientY - rect.top;
      updatePointer(pe.clientX, pe.clientY);
      if (isPohua) {
        shockwaves.push({
          x: sx,
          y: sy,
          radius: 0,
          maxRadius: Math.max(width, height) * 0.45,
        });
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const onTouchMove = (e: Event) => {
      const te = e as TouchEvent;
      if (te.touches.length > 0) {
        updatePointer(te.touches[0].clientX, te.touches[0].clientY);
      }
    };

    heroSection.addEventListener('pointermove', onPointerMove, { passive: true });
    heroSection.addEventListener('pointerdown', onPointerDown, { passive: true });
    heroSection.addEventListener('pointerleave', onPointerLeave, { passive: true });
    heroSection.addEventListener('touchmove', onTouchMove, { passive: true });
    heroSection.addEventListener('touchend', onPointerLeave, { passive: true });

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        buildParticles();
        startLoop();
      }, 120);
    };
    window.addEventListener('resize', onResize, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      buildParticles();
      startLoop();
    });

    buildParticles();
    startLoop();

    return () => {
      cancelled = true;
      stopLoop();
      window.clearTimeout(resizeTimer);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      heroSection.removeEventListener('pointermove', onPointerMove);
      heroSection.removeEventListener('pointerdown', onPointerDown);
      heroSection.removeEventListener('pointerleave', onPointerLeave);
      heroSection.removeEventListener('touchmove', onTouchMove);
      heroSection.removeEventListener('touchend', onPointerLeave);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      className="product-ascii-canvas"
      aria-hidden="true"
    />
  );
};

export default ProductAsciiBg;
