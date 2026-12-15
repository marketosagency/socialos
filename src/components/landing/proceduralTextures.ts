import * as THREE from 'three';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function createMainDashboardTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d')!;

  // Background
  ctx.fillStyle = '#0B101D';
  ctx.fillRect(0, 0, 1024, 640);

  // Subtle top bar
  ctx.fillStyle = '#111829';
  ctx.fillRect(0, 0, 1024, 56);
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 56);
  ctx.lineTo(1024, 56);
  ctx.stroke();

  // Sidebar
  ctx.fillStyle = '#0D1322';
  ctx.fillRect(0, 56, 210, 584);
  ctx.beginPath();
  ctx.moveTo(210, 56);
  ctx.lineTo(210, 640);
  ctx.stroke();

  // Brand mark in top left
  ctx.fillStyle = '#7C3AED';
  drawRoundedRect(ctx, 22, 16, 24, 24, 6);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(31, 23);
  ctx.lineTo(40, 28);
  ctx.lineTo(31, 33);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#F8FAFC';
  ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('SocialOS', 56, 34);

  // Topbar primary button
  ctx.fillStyle = '#7C3AED';
  drawRoundedRect(ctx, 892, 14, 108, 28, 7);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 12px "DM Sans", sans-serif';
  ctx.fillText('+ New Post', 914, 32);

  // Sidebar items
  const navItems = [
    'Dashboard',
    'Content Composer',
    'Content Calendar',
    'Social Accounts',
    'AI Studio',
    'Analytics',
    'Automation',
  ];
  navItems.forEach((item, idx) => {
    const y = 92 + idx * 40;
    if (idx === 0) {
      ctx.fillStyle = 'rgba(124, 58, 237, 0.18)';
      drawRoundedRect(ctx, 14, y - 20, 182, 30, 7);
      ctx.fill();
      ctx.fillStyle = '#C4B5FD';
    } else {
      ctx.fillStyle = '#94A3B8';
    }
    ctx.font = '500 13px "DM Sans", sans-serif';
    ctx.fillText(item, 28, y);
  });

  // Main KPI row
  const kpis = [
    { label: 'Scheduled Queue', val: '14', delta: 'Next 09:30' },
    { label: 'Estimated Reach', val: '148.2K', delta: '+18.4%' },
    { label: 'Engagement Rate', val: '4.62%', delta: '+0.48%' },
    { label: 'Channel Slots', val: '3 / 12', delta: 'Sample' },
  ];
  kpis.forEach((k, idx) => {
    const x = 236 + idx * 192;
    ctx.fillStyle = '#111829';
    drawRoundedRect(ctx, x, 80, 178, 94, 10);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.stroke();

    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 11px "DM Sans", sans-serif';
    ctx.fillText(k.label, x + 16, 104);

    ctx.fillStyle = '#F8FAFC';
    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(k.val, x + 16, 136);

    ctx.fillStyle = idx === 1 || idx === 2 ? '#34D399' : '#A78BFA';
    ctx.font = '500 11px "JetBrains Mono", monospace';
    ctx.fillText(k.delta, x + 16, 158);
  });

  // Main Analytics Panel
  ctx.fillStyle = '#111829';
  drawRoundedRect(ctx, 236, 194, 504, 240, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.stroke();

  ctx.fillStyle = '#F8FAFC';
  ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Audience Reach & Engagement', 258, 224);

  // Chart Grid + Area Curve
  const pts = [
    [258, 388],
    [332, 362],
    [406, 370],
    [480, 318],
    [554, 332],
    [628, 286],
    [714, 258],
  ];
  ctx.strokeStyle = 'rgba(148,163,184,0.12)';
  ctx.lineWidth = 1;
  [270, 315, 360, 405].forEach((gy) => {
    ctx.beginPath();
    ctx.moveTo(258, gy);
    ctx.lineTo(714, gy);
    ctx.stroke();
  });

  const grad = ctx.createLinearGradient(0, 255, 0, 410);
  grad.addColorStop(0, 'rgba(124, 58, 237, 0.35)');
  grad.addColorStop(1, 'rgba(124, 58, 237, 0.0)');
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  pts.slice(1).forEach(([px, py]) => ctx.lineTo(px, py));
  ctx.lineTo(714, 405);
  ctx.lineTo(258, 405);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  pts.slice(1).forEach(([px, py]) => ctx.lineTo(px, py));
  ctx.strokeStyle = '#8B5CF6';
  ctx.lineWidth = 3;
  ctx.stroke();

  pts.forEach(([px, py]) => {
    ctx.beginPath();
    ctx.arc(px, py, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#0B101D';
    ctx.fill();
    ctx.strokeStyle = '#A78BFA';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  // Right Channel Readiness Panel
  ctx.fillStyle = '#111829';
  drawRoundedRect(ctx, 756, 194, 244, 240, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.stroke();

  ctx.fillStyle = '#F8FAFC';
  ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Connected Channels', 776, 224);

  const channels = [
    { name: 'LinkedIn', handle: 'northwind-studio', state: 'Sample' },
    { name: 'Instagram', handle: '@northwind.creative', state: 'Sample' },
    { name: 'X', handle: '@northwindhq', state: 'Sample' },
    { name: 'YouTube', handle: 'OAuth slot', state: 'Unlinked' },
  ];
  channels.forEach((ch, idx) => {
    const cy = 262 + idx * 42;
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '600 12px "DM Sans", sans-serif';
    ctx.fillText(ch.name, 776, cy);
    ctx.fillStyle = '#64748B';
    ctx.font = '400 11px "JetBrains Mono", monospace';
    ctx.fillText(ch.handle, 776, cy + 15);
    ctx.fillStyle = ch.state === 'Sample' ? '#A78BFA' : '#64748B';
    ctx.fillText(ch.state, 932, cy + 6);
  });

  // Bottom Publishing Queue
  ctx.fillStyle = '#111829';
  drawRoundedRect(ctx, 236, 452, 764, 166, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.stroke();

  ctx.fillStyle = '#F8FAFC';
  ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Publishing Queue', 258, 480);

  const queueRows = [
    { title: 'Q1 Brand Architecture Case Study', meta: 'LinkedIn · X · Dec 16 09:30', status: 'Scheduled' },
    { title: 'Carousel: 5 Editorial Grid Rules', meta: 'Instagram · LinkedIn · Dec 17 13:00', status: 'Needs Review' },
    { title: 'Behind the Motion Spec: Micro-interactions', meta: 'X · Dec 18 10:15', status: 'Scheduled' },
  ];
  queueRows.forEach((r, idx) => {
    const ry = 516 + idx * 34;
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '500 12px "DM Sans", sans-serif';
    ctx.fillText(r.title, 258, ry);
    ctx.fillStyle = '#64748B';
    ctx.font = '400 11px "JetBrains Mono", monospace';
    ctx.fillText(r.meta, 560, ry);
    ctx.fillStyle = r.status === 'Scheduled' ? '#A78BFA' : '#FBBF24';
    ctx.fillText(r.status, 888, ry);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

export interface SatelliteCardSpec {
  kicker: string;
  title: string;
  metric: string;
  accentColor: string;
  lines: string[];
}

export function createSatelliteCardTexture(
  spec: SatelliteCardSpec,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0F1627';
  ctx.fillRect(0, 0, 512, 320);

  // Subtle top accent line
  ctx.fillStyle = spec.accentColor;
  ctx.fillRect(0, 0, 512, 5);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 18px "JetBrains Mono", monospace';
  ctx.fillText(spec.kicker, 30, 52);

  ctx.fillStyle = '#F8FAFC';
  ctx.font = '600 28px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(spec.title, 30, 96);

  ctx.fillStyle = spec.accentColor;
  ctx.font = '600 40px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(spec.metric, 30, 162);

  spec.lines.forEach((line, idx) => {
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '400 20px "DM Sans", sans-serif';
    ctx.fillText(line, 30, 218 + idx * 32);
  });

  // Subtle divider
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, 510, 318);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}
