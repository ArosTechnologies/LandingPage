import { useEffect, useRef } from 'react';
import arosLogoHorizontal from '../../Identity/Logotipos/ISO-HOR-RED.png';
import arosIsotipo from '../../Identity/Isotipos/ISO-CUAD-RED.png';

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
  decodeProgress: number;
  decodeDelay: number;
  scrambleHold: number;
  twinklePhase: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
}

interface CropBounds {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
}

const FILL_CHARS = ['@', '#', '%', 'W', 'M', '8', '&', '$', 'B', 'X', 'H', '0', 'A', 'R', 'O', 'S', '=', '+'];
const EDGE_CHARS = ['/', '\\', '|', '-', '+', '=', '*', ':', '.'];
const SCRAMBLE_GLYPHS = ['#', '@', '%', '&', '$', '/', '\\', '=', '+', '*', '0', '1', 'A', 'R', 'O', 'S', '<', '>', '{', '}'];

const computeTightBounds = (img: HTMLImageElement): CropBounds => {
  const natW = img.naturalWidth;
  const natH = img.naturalHeight;
  const scale = Math.min(1, 512 / Math.max(natW, natH));
  const scanW = Math.max(1, Math.round(natW * scale));
  const scanH = Math.max(1, Math.round(natH * scale));

  const scanCanvas = document.createElement('canvas');
  scanCanvas.width = scanW;
  scanCanvas.height = scanH;
  const scanCtx = scanCanvas.getContext('2d');
  if (!scanCtx) {
    return { sx: 0, sy: 0, sw: natW, sh: natH };
  }

  scanCtx.drawImage(img, 0, 0, scanW, scanH);
  const data = scanCtx.getImageData(0, 0, scanW, scanH).data;

  let minX = scanW;
  let minY = scanH;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < scanH; y++) {
    for (let x = 0; x < scanW; x++) {
      if (data[(y * scanW + x) * 4 + 3] > 20) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX < minX || maxY < minY) {
    return { sx: 0, sy: 0, sw: natW, sh: natH };
  }

  const pad = 2;
  const sx = Math.max(0, Math.floor(minX / scale) - pad);
  const sy = Math.max(0, Math.floor(minY / scale) - pad);
  const ex = Math.min(natW, Math.ceil((maxX + 1) / scale) + pad);
  const ey = Math.min(natH, Math.ceil((maxY + 1) / scale) + pad);

  return {
    sx,
    sy,
    sw: Math.max(1, ex - sx),
    sh: Math.max(1, ey - sy),
  };
};

/**
 * Interactive HTML5 Canvas ASCII wordmark sampled from the AROS horizontal logo on desktop
 * and the stacked AR/OS isotipo on tablets/mobile, auto-cropped to fill the hero section.
 */
const HeroAscii = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let particles: Particle[] = [];
    const shockwaves: Shockwave[] = [];
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let cellSize = 8;
    let fontSizePx = 9;
    let animId = 0;
    let isVisible = true;
    let startTime = performance.now();

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      radius: 185,
    };

    const horizImg = new Image();
    horizImg.src = arosLogoHorizontal;
    let horizBounds: CropBounds | null = null;

    const isoImg = new Image();
    isoImg.src = arosIsotipo;
    let isoBounds: CropBounds | null = null;

    const getAlpha = (data: Uint8ClampedArray, w: number, h: number, x: number, y: number): number => {
      if (x < 0 || x >= w || y < 0 || y >= h) return 0;
      return data[(y * w + x) * 4 + 3];
    };

    const buildParticles = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      const useIsotipo = width <= 1024 || width / height < 1.35;
      const activeImg = useIsotipo ? isoImg : horizImg;
      const bounds = useIsotipo ? isoBounds : horizBounds;

      if (!bounds || activeImg.naturalWidth === 0) return;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const isMobile = width < 640;
      pointer.radius = isMobile ? 105 : 185;

      // Offscreen rasterization of the cropped active logo filling almost the entire hero canvas
      const offscreen = document.createElement('canvas');
      offscreen.width = Math.ceil(width);
      offscreen.height = Math.ceil(height);
      const offCtx = offscreen.getContext('2d');
      if (!offCtx) return;

      const targetWidth = width * 0.97;
      const targetHeight = height * 0.93;
      const cropAspect = bounds.sw / bounds.sh;

      let drawW = targetWidth;
      let drawH = drawW / cropAspect;
      if (drawH > targetHeight) {
        drawH = targetHeight;
        drawW = drawH * cropAspect;
      }

      const drawX = (width - drawW) / 2;
      const drawY = (height - drawH) / 2;

      offCtx.imageSmoothingEnabled = true;
      offCtx.drawImage(
        activeImg,
        bounds.sx,
        bounds.sy,
        bounds.sw,
        bounds.sh,
        drawX,
        drawY,
        drawW,
        drawH
      );

      if (useIsotipo) {
        cellSize = Math.max(5, Math.min(10, Math.floor(Math.min(drawW, drawH) / (isMobile ? 58 : 74))));
      } else {
        cellSize = Math.max(8, Math.min(10, Math.floor(drawW / 165)));
      }
      fontSizePx = Math.round(cellSize * 1.14);

      const imgData = offCtx.getImageData(0, 0, offscreen.width, offscreen.height).data;
      const nextParticles: Particle[] = [];

      const cols = Math.floor(width / cellSize);
      const rows = Math.floor(height / cellSize);
      const offsetX = (width - cols * cellSize) / 2 + cellSize / 2;
      const offsetY = (height - rows * cellSize) / 2 + cellSize / 2;
      const neighborStep = Math.max(2, Math.round(cellSize * 0.45));

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const px = Math.round(offsetX + c * cellSize);
          const py = Math.round(offsetY + r * cellSize);
          if (px < 0 || px >= offscreen.width || py < 0 || py >= offscreen.height) continue;

          const alpha = getAlpha(imgData, offscreen.width, offscreen.height, px, py);
          // Skip transparent pixels & thin concentric cutout lines inside A, R, and S
          if (alpha < 115) continue;

          const leftA = getAlpha(imgData, offscreen.width, offscreen.height, px - neighborStep, py);
          const rightA = getAlpha(imgData, offscreen.width, offscreen.height, px + neighborStep, py);
          const upA = getAlpha(imgData, offscreen.width, offscreen.height, px, py - neighborStep);
          const downA = getAlpha(imgData, offscreen.width, offscreen.height, px, py + neighborStep);

          const isEdge = leftA < 110 || rightA < 110 || upA < 110 || downA < 110;
          const hash = (((c * 73856093) ^ (r * 19349663)) >>> 0);

          let baseChar: string;
          let baseColor: string;

          if (isEdge) {
            const horizDiff = Math.abs(leftA - rightA);
            const vertDiff = Math.abs(upA - downA);
            if (horizDiff > vertDiff * 1.4) {
              baseChar = hash % 3 === 0 ? ':' : '|';
            } else if (vertDiff > horizDiff * 1.4) {
              baseChar = hash % 3 === 0 ? '=' : '-';
            } else {
              baseChar = EDGE_CHARS[hash % EDGE_CHARS.length];
            }
            baseColor = hash % 3 === 0 ? '#d93800' : '#ff4500';
          } else {
            baseChar = FILL_CHARS[hash % FILL_CHARS.length];
            baseColor = '#ff4500';
          }

          const normalizedX = px / Math.max(1, width);
          nextParticles.push({
            homeX: px,
            homeY: py,
            x: px,
            y: py,
            vx: 0,
            vy: 0,
            baseChar,
            char: reducedMotion ? baseChar : SCRAMBLE_GLYPHS[hash % SCRAMBLE_GLYPHS.length],
            baseColor,
            decodeProgress: reducedMotion ? 1 : 0,
            decodeDelay: normalizedX * 520 + (hash % 140),
            scrambleHold: 0,
            twinklePhase: (hash % 628) / 100,
          });
        }
      }

      particles = nextParticles;
      startTime = performance.now();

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
      const activeFont = `700 ${Math.round(fontSizePx * 1.18)}px "JetBrains Mono", "SF Mono", "Fira Code", monospace`;

      const elapsed = now - startTime;

      // Update expanding shockwaves
      for (let s = shockwaves.length - 1; s >= 0; s--) {
        shockwaves[s].radius += 12;
        if (shockwaves[s].radius > shockwaves[s].maxRadius) {
          shockwaves.splice(s, 1);
        }
      }

      const pRadius = pointer.radius;
      const pRadiusSq = pRadius * pRadius;
      const coreRadius = pRadius * 0.34;
      const coreParticles: Particle[] = [];

      ctx.font = baseFont;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!staticOnly) {
          // Initial staggered decode-in animation
          if (p.decodeProgress < 1) {
            if (elapsed > p.decodeDelay) {
              p.decodeProgress = Math.min(1, (elapsed - p.decodeDelay) / 360);
              if (p.decodeProgress < 1 && Math.random() < 0.35) {
                p.char = SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
              } else if (p.decodeProgress >= 1) {
                p.char = p.baseChar;
              }
            }
          }

          // Pointer repulsion + tangential swirl
          let nearCore = false;
          let nearInfluence = false;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < pRadiusSq && distSq > 0.001) {
              nearInfluence = true;
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / pRadius) * 2.2;
              const nx = dx / dist;
              const ny = dy / dist;

              p.vx += nx * force - ny * force * 0.38;
              p.vy += ny * force + nx * force * 0.38;

              p.scrambleHold = 10;
              if (Math.random() < 0.4) {
                p.char = SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
              }

              if (dist < coreRadius) {
                nearCore = true;
              }
            }
          }

          // Click shockwaves
          for (let s = 0; s < shockwaves.length; s++) {
            const sw = shockwaves[s];
            const dx = p.x - sw.x;
            const dy = p.y - sw.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const band = Math.abs(dist - sw.radius);
            if (band < 40 && dist > 0.001) {
              const push = (1 - band / 40) * 4.5;
              p.vx += (dx / dist) * push;
              p.vy += (dy / dist) * push;
              p.scrambleHold = 14;
              p.char = SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
            }
          }

          // Spring return & damping
          const homeDx = p.homeX - p.x;
          const homeDy = p.homeY - p.y;
          p.vx += homeDx * 0.088;
          p.vy += homeDy * 0.088;
          p.vx *= 0.82;
          p.vy *= 0.82;
          p.x += p.vx;
          p.y += p.vy;

          const speedSq = p.vx * p.vx + p.vy * p.vy;
          if (p.scrambleHold > 0) {
            p.scrambleHold--;
            if (p.scrambleHold === 0 && speedSq < 0.15 && p.decodeProgress >= 1) {
              p.char = p.baseChar;
            } else if (speedSq > 0.35 && Math.random() < 0.28) {
              p.char = SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
            }
          } else if (p.decodeProgress >= 1 && p.char !== p.baseChar && speedSq < 0.08) {
            p.char = p.baseChar;
          }

          // Subtle idle life shimmer
          if (!nearInfluence && p.decodeProgress >= 1 && Math.sin(now * 0.0022 + p.twinklePhase) > 0.996) {
            p.char = SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
            p.scrambleHold = 6;
          }

          if (p.decodeProgress <= 0) continue;

          if (nearCore) {
            coreParticles.push(p);
            continue;
          }

          ctx.globalAlpha = p.decodeProgress < 1 ? 0.35 + p.decodeProgress * 0.65 : 1;
          ctx.fillStyle = nearInfluence || speedSq > 0.6 ? '#ff2e00' : p.baseColor;
          ctx.fillText(p.char, p.x, p.y);
        } else {
          ctx.globalAlpha = 1;
          ctx.fillStyle = p.baseColor;
          ctx.fillText(p.char, p.x, p.y);
        }
      }

      // Pass 2: high-contrast core particles near cursor
      if (coreParticles.length > 0) {
        ctx.font = activeFont;
        ctx.fillStyle = '#111111';
        ctx.globalAlpha = 1;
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

    const heroSection = wrapper.closest('.hero') || canvas;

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
      shockwaves.push({
        x: sx,
        y: sy,
        radius: 0,
        maxRadius: Math.max(width, height) * 0.75,
      });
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
    const tryInit = () => {
      if (cancelled) return;
      buildParticles();
      startLoop();
    };

    horizImg.onload = () => {
      horizBounds = computeTightBounds(horizImg);
      tryInit();
    };
    if (horizImg.complete && horizImg.naturalWidth > 0) {
      horizBounds = computeTightBounds(horizImg);
      tryInit();
    }

    isoImg.onload = () => {
      isoBounds = computeTightBounds(isoImg);
      tryInit();
    };
    if (isoImg.complete && isoImg.naturalWidth > 0) {
      isoBounds = computeTightBounds(isoImg);
      tryInit();
    }

    document.fonts.ready.then(() => {
      tryInit();
    });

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
  }, []);

  return (
    <div ref={wrapperRef} className="hero-ascii-wrapper">
      <canvas
        ref={canvasRef}
        className="hero-ascii-canvas"
        aria-hidden="true"
      />
    </div>
  );
};

export default HeroAscii;
