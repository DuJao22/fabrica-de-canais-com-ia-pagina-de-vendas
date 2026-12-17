export function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

export function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function clamp01(t: number): number {
  return Math.max(0, Math.min(1, t));
}

export function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function drawGlassPanel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r = 18,
  highlight = false
) {
  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, r);
  const grad = ctx.createLinearGradient(x, y, x + w, y + h);
  grad.addColorStop(0, highlight ? 'rgba(14, 40, 29, 0.92)' : 'rgba(9, 22, 16, 0.90)');
  grad.addColorStop(1, 'rgba(4, 11, 8, 0.95)');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.lineWidth = highlight ? 1.8 : 1.2;
  ctx.strokeStyle = highlight ? 'rgba(52, 211, 153, 0.55)' : 'rgba(110, 231, 183, 0.18)';
  ctx.stroke();
  ctx.restore();
}

export function drawBackdrop(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  elapsed: number,
  accentShift = 0
) {
  // Deep dark green-black base
  ctx.fillStyle = '#030806';
  ctx.fillRect(0, 0, w, h);

  // Subtle moving volumetric emerald/mint glow
  const gx = w * (0.5 + 0.16 * Math.sin(elapsed * 0.45 + accentShift));
  const gy = h * (0.42 + 0.1 * Math.cos(elapsed * 0.35 + accentShift));
  const glow = ctx.createRadialGradient(gx, gy, 20, gx, gy, w * 0.58);
  glow.addColorStop(0, 'rgba(52, 211, 153, 0.19)');
  glow.addColorStop(0.5, 'rgba(16, 185, 129, 0.06)');
  glow.addColorStop(1, 'rgba(3, 8, 6, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Subtle drifting engineering grid
  const step = 48;
  const offsetX = (elapsed * 14) % step;
  ctx.strokeStyle = 'rgba(52, 211, 153, 0.055)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = -step + offsetX; x < w + step; x += step) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
  }
  for (let y = 0; y < h; y += step) {
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
  }
  ctx.stroke();
}

export function drawCursor(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  clickProgress = 0
) {
  ctx.save();

  // Click ripple if active
  if (clickProgress > 0 && clickProgress < 1) {
    ctx.beginPath();
    ctx.arc(x, y, 8 + clickProgress * 26, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(110, 231, 183, ${(1 - clickProgress) * 0.8})`;
    ctx.lineWidth = 2.2;
    ctx.stroke();
  }

  // Pointer triangle
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 22);
  ctx.lineTo(6, 17);
  ctx.lineTo(11, 26);
  ctx.lineTo(14.5, 24.5);
  ctx.lineTo(9.5, 15.5);
  ctx.lineTo(16.5, 15.5);
  ctx.closePath();

  ctx.fillStyle = '#F2F7F4';
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = '#030806';
  ctx.stroke();
  ctx.restore();
}

export function drawProgressBar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  ratio: number,
  color = '#34D399'
) {
  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.fill();

  const fillW = Math.max(h, w * clamp01(ratio));
  drawRoundedRect(ctx, x, y, fillW, h, h / 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

export function drawTopSceneBadge(
  ctx: CanvasRenderingContext2D,
  sceneNum: string,
  label: string,
  timeText: string
) {
  ctx.save();
  drawGlassPanel(ctx, 44, 34, 410, 40, 12, false);
  ctx.fillStyle = '#6EE7B7';
  ctx.font = '600 14px "JetBrains Mono", monospace';
  ctx.fillText(sceneNum, 62, 59);

  ctx.fillStyle = '#A7BEB3';
  ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`·  ${label}`, 124, 59);

  // Top-right timecode pill
  drawGlassPanel(ctx, 1110, 34, 126, 40, 12, false);
  ctx.fillStyle = '#E5B85C';
  ctx.font = '600 14px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(timeText, 1173, 59);
  ctx.restore();
}
