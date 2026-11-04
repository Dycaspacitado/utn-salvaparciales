import React, { useRef, useEffect, useState } from 'react';
import { ActionReactionFBDSimulationConfig } from '@/types/exercise';
import { Layers, ShieldAlert, Sparkles, CheckCircle2, Sliders, LayoutGrid, Split, RotateCcw } from 'lucide-react';
import { drawVectorArrow, drawTechnicalGrid, drawSurfaceWithHatching } from './VectorUtils';

interface ActionReactionFBDCanvasProps {
  config?: ActionReactionFBDSimulationConfig;
}

// Función auxiliar para dibujar tarjetas pastilla de fuerzas con 2 líneas de texto
function drawPillCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  title: string,
  sub: string,
  borderColor: string,
  bgLight: string,
  bgDark: string,
  textLight: string,
  textDark: string,
  subLight: string,
  subDark: string,
  isDark: boolean
) {
  ctx.save();
  ctx.fillStyle = isDark ? bgDark : bgLight;
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.font = 'bold 11px ui-monospace, monospace';
  ctx.fillStyle = isDark ? textDark : textLight;
  ctx.fillText(title, x + w / 2, y + (sub ? 16 : h / 2 + 4));

  if (sub) {
    ctx.font = '9px ui-monospace, monospace';
    ctx.fillStyle = isDark ? subDark : subLight;
    ctx.fillText(sub, x + w / 2, y + 29);
  }
  ctx.restore();
}

// Función auxiliar para la tarjeta de leyenda lateral izquierda según la figura activa
function drawLegendCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  isDark: boolean,
  activeFigure: 'a' | 'b' | 'c' | 'd',
  massA: number,
  massB: number
) {
  ctx.save();
  ctx.fillStyle = isDark ? 'rgba(22, 27, 34, 0.95)' : '#ffffff';
  ctx.strokeStyle = isDark ? '#30363d' : '#cbd5e1';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.font = '8.5px ui-monospace, monospace';

  let curY = y + 20;

  // CASO A: BLOQUE EN PISO
  if (activeFigure === 'a') {
    // 1. Normal del piso (N)
    drawVectorArrow(ctx, x + 8, curY, x + 28, curY, '#2563eb', '', { lineWidth: 3, arrowHeadSize: 7 });
    ctx.fillStyle = isDark ? '#f8fafc' : '#1e293b';
    ctx.fillText('Normal piso (N)', x + 34, curY + 3);
    curY += 24;

    // 2. Peso (P)
    drawVectorArrow(ctx, x + 8, curY, x + 28, curY, '#dc2626', '', { lineWidth: 3, arrowHeadSize: 7 });
    ctx.fillStyle = isDark ? '#f8fafc' : '#1e293b';
    ctx.fillText('Peso cuerpo (P)', x + 34, curY + 3);
    curY += 22;

    // 3. Badge A
    ctx.fillStyle = '#2563eb';
    ctx.beginPath();
    ctx.roundRect(x + 10, curY, 18, 18, 4);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('A', x + 19, curY + 13);

    ctx.textAlign = 'left';
    ctx.font = '8.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#f8fafc' : '#1e293b';
    ctx.fillText(`Bloque A (${massA} kg)`, x + 34, curY + 13);
  }
  // CASO B: BLOQUE A SOBRE B EN PISO
  else if (activeFigure === 'b') {
    // 1. Normal del piso (N)
    drawVectorArrow(ctx, x + 8, curY, x + 28, curY, '#2563eb', '', { lineWidth: 3, arrowHeadSize: 7 });
    ctx.fillStyle = isDark ? '#f8fafc' : '#1e293b';
    ctx.fillText('Normal piso (N)', x + 34, curY + 3);
    curY += 24;

    // 2. Normal entre bloques (N)
    drawVectorArrow(ctx, x + 8, curY, x + 28, curY, '#16a34a', '', { lineWidth: 3, arrowHeadSize: 7 });
    ctx.fillStyle = isDark ? '#f8fafc' : '#1e293b';
    ctx.fillText('Normal cont. (N)', x + 34, curY + 3);
    curY += 24;

    // 3. Peso (P)
    drawVectorArrow(ctx, x + 8, curY, x + 28, curY, '#dc2626', '', { lineWidth: 3, arrowHeadSize: 7 });
    ctx.fillStyle = isDark ? '#f8fafc' : '#1e293b';
    ctx.fillText('Peso cuerpos (P)', x + 34, curY + 3);
    curY += 20;

    // 4. Badge A
    ctx.fillStyle = '#2563eb';
    ctx.beginPath();
    ctx.roundRect(x + 10, curY, 18, 18, 4);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('A', x + 19, curY + 13);

    ctx.textAlign = 'left';
    ctx.font = '8.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#f8fafc' : '#1e293b';
    ctx.fillText(`Bloque A (${massA} kg)`, x + 34, curY + 13);
    curY += 22;

    // 5. Badge B
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.roundRect(x + 10, curY, 18, 18, 4);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('B', x + 19, curY + 13);

    ctx.textAlign = 'left';
    ctx.font = '8.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#f8fafc' : '#1e293b';
    ctx.fillText(`Bloque B (${massB} kg)`, x + 34, curY + 13);
  }
  // CASO C: BLOQUE A SUSPENDIDO DEL TECHO (SIN PISO, SIN NORMAL, SIN BLOQUE B)
  else if (activeFigure === 'c') {
    // 1. Tensión de la cuerda (T)
    drawVectorArrow(ctx, x + 8, curY, x + 28, curY, '#06b6d4', '', { lineWidth: 3, arrowHeadSize: 7 });
    ctx.fillStyle = isDark ? '#f8fafc' : '#1e293b';
    ctx.fillText('Tensión cuerda', x + 34, curY + 3);
    curY += 24;

    // 2. Peso gravitatorio (P)
    drawVectorArrow(ctx, x + 8, curY, x + 28, curY, '#dc2626', '', { lineWidth: 3, arrowHeadSize: 7 });
    ctx.fillStyle = isDark ? '#f8fafc' : '#1e293b';
    ctx.fillText('Peso cuerpo (P)', x + 34, curY + 3);
    curY += 22;

    // 3. Badge A
    ctx.fillStyle = '#2563eb';
    ctx.beginPath();
    ctx.roundRect(x + 10, curY, 18, 18, 4);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('A', x + 19, curY + 13);

    ctx.textAlign = 'left';
    ctx.font = '8.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#f8fafc' : '#1e293b';
    ctx.fillText(`Bloque A (${massA} kg)`, x + 34, curY + 13);
  }
  // CASO D: BLOQUES A Y B SUSPENDIDOS EN SERIE
  else {
    // 1. Tensión Cuerda 1 (T1)
    drawVectorArrow(ctx, x + 8, curY, x + 28, curY, '#10b981', '', { lineWidth: 3, arrowHeadSize: 7 });
    ctx.fillStyle = isDark ? '#f8fafc' : '#1e293b';
    ctx.fillText('Tensión 1 (T₁)', x + 34, curY + 3);
    curY += 24;

    // 2. Tensión Cuerda 2 (T2)
    drawVectorArrow(ctx, x + 8, curY, x + 28, curY, '#06b6d4', '', { lineWidth: 3, arrowHeadSize: 7 });
    ctx.fillStyle = isDark ? '#f8fafc' : '#1e293b';
    ctx.fillText('Tensión 2 (T₂)', x + 34, curY + 3);
    curY += 24;

    // 3. Peso (P)
    drawVectorArrow(ctx, x + 8, curY, x + 28, curY, '#dc2626', '', { lineWidth: 3, arrowHeadSize: 7 });
    ctx.fillStyle = isDark ? '#f8fafc' : '#1e293b';
    ctx.fillText('Peso cuerpos (P)', x + 34, curY + 3);
    curY += 20;

    // 4. Badge A
    ctx.fillStyle = '#2563eb';
    ctx.beginPath();
    ctx.roundRect(x + 10, curY, 18, 18, 4);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('A', x + 19, curY + 13);

    ctx.textAlign = 'left';
    ctx.font = '8.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#f8fafc' : '#1e293b';
    ctx.fillText(`Bloque A (${massA} kg)`, x + 34, curY + 13);
    curY += 22;

    // 5. Badge B
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.roundRect(x + 10, curY, 18, 18, 4);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('B', x + 19, curY + 13);

    ctx.textAlign = 'left';
    ctx.font = '8.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#f8fafc' : '#1e293b';
    ctx.fillText(`Bloque B (${massB} kg)`, x + 34, curY + 13);
  }

  ctx.restore();
}

// Función auxiliar para el panel lateral derecho con análisis canónico y criterio 3ra Ley
function drawRightSidebar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  height: number,
  isDark: boolean,
  activeFigure: 'a' | 'b' | 'c' | 'd',
  massA: number,
  massB: number,
  pA: number,
  pB: number
) {
  ctx.save();

  // CARD 1: Análisis Canónico
  const card1H = 260;
  ctx.fillStyle = isDark ? 'rgba(30, 58, 138, 0.18)' : '#f0f7ff';
  ctx.strokeStyle = isDark ? '#1d4ed8' : '#bfdbfe';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, card1H, 8);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.font = 'bold 11.5px ui-monospace, monospace';
  ctx.fillStyle = isDark ? '#93c5fd' : '#1d4ed8';
  ctx.fillText('Análisis canónico', x + 12, y + 22);

  let curY = y + 42;
  ctx.font = 'bold 9.5px ui-monospace, monospace';
  ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';

  if (activeFigure === 'b') {
    ctx.fillText(`1. Bloque A (${massA} kg):`, x + 10, curY);
    curY += 15;
    ctx.font = '8.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.fillText(`• PA = ${massA} · 10 = ${pA} N  (↓)`, x + 14, curY);
    curY += 14;
    ctx.fillText(`• NB→A = ${pA} N  (↑)`, x + 14, curY);
    curY += 15;
    ctx.font = 'bold 8.5px ui-monospace, monospace';
    ctx.fillStyle = '#10b981';
    ctx.fillText(`ΣFA = 0  →  NB→A = PA = ${pA} N`, x + 14, curY);

    curY += 20;
    ctx.font = 'bold 9.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.fillText(`2. Bloque B (${massB} kg):`, x + 10, curY);
    curY += 15;
    ctx.font = '8.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.fillText(`• PB = ${massB} · 10 = ${pB} N  (↓)`, x + 14, curY);
    curY += 14;
    ctx.fillText(`• NA→B = ${pA} N  (↓)`, x + 14, curY);
    curY += 14;
    ctx.fillText(`• Npiso→B = ${pA + pB} N  (↑)`, x + 14, curY);
    curY += 15;
    ctx.font = 'bold 8px ui-monospace, monospace';
    ctx.fillStyle = '#06b6d4';
    ctx.fillText(`ΣFB = 0 → Npiso→B = PB + NA→B`, x + 14, curY);
    curY += 12;
    ctx.fillText(`        = ${pB} + ${pA} = ${pA + pB} N`, x + 14, curY);

    // Green Check Callout
    const checkY = y + card1H - 42;
    ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.2)' : '#dcfce7';
    ctx.strokeStyle = isDark ? '#10b981' : '#86efac';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(x + 8, checkY, w - 16, 34, 6);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 8.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#4ade80' : '#15803d';
    ctx.fillText('✔ ¡N y P nunca son par!', x + 12, checkY + 13);
    ctx.font = '7.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#a7f3d0' : '#166534';
    ctx.fillText('Actúan sobre el mismo cuerpo (B).', x + 12, checkY + 25);
  } else if (activeFigure === 'a') {
    ctx.fillText(`1. Bloque A (${massA} kg):`, x + 10, curY);
    curY += 16;
    ctx.font = '8.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.fillText(`• PA = ${massA} · 10 = ${pA} N  (↓)`, x + 14, curY);
    curY += 15;
    ctx.fillText(`• Npiso→A = ${pA} N  (↑)`, x + 14, curY);
    curY += 18;
    ctx.font = 'bold 9px ui-monospace, monospace';
    ctx.fillStyle = '#10b981';
    ctx.fillText(`ΣFA = 0  →  Npiso→A = PA = ${pA} N`, x + 14, curY);

    const checkY = y + card1H - 42;
    ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.2)' : '#dcfce7';
    ctx.strokeStyle = isDark ? '#10b981' : '#86efac';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(x + 8, checkY, w - 16, 34, 6);
    ctx.fill();
    ctx.stroke();
    ctx.font = 'bold 8.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#4ade80' : '#15803d';
    ctx.fillText('✔ ¡N y P nunca son par!', x + 12, checkY + 13);
    ctx.font = '7.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#a7f3d0' : '#166534';
    ctx.fillText('Actúan sobre el mismo cuerpo (A).', x + 12, checkY + 25);
  } else if (activeFigure === 'c') {
    ctx.fillText(`1. Bloque A (${massA} kg):`, x + 10, curY);
    curY += 16;
    ctx.font = '8.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.fillText(`• PA = ${massA} · 10 = ${pA} N  (↓)`, x + 14, curY);
    curY += 15;
    ctx.fillText(`• Tc→A = ${pA} N  (↑)`, x + 14, curY);
    curY += 18;
    ctx.font = 'bold 9px ui-monospace, monospace';
    ctx.fillStyle = '#06b6d4';
    ctx.fillText(`ΣFA = 0  →  Tc→A = PA = ${pA} N`, x + 14, curY);

    const checkY = y + card1H - 42;
    ctx.fillStyle = isDark ? 'rgba(6, 182, 212, 0.2)' : '#cffafe';
    ctx.strokeStyle = isDark ? '#06b6d4' : '#67e8f9';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(x + 8, checkY, w - 16, 34, 6);
    ctx.fill();
    ctx.stroke();
    ctx.font = 'bold 8.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#22d3ee' : '#0e7490';
    ctx.fillText('✔ Tensión y Peso en equilibrio', x + 12, checkY + 13);
    ctx.font = '7.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#a5f3fc' : '#155e75';
    ctx.fillText('Actúan sobre el mismo cuerpo (A).', x + 12, checkY + 25);
  } else {
    // Fig d
    ctx.fillText(`1. Bloque A (${massA} kg):`, x + 10, curY);
    curY += 14;
    ctx.font = '8.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.fillText(`• T1→A = ${pA + pB} N (↑)`, x + 14, curY);
    curY += 13;
    ctx.fillText(`• PA = ${pA} N, T2→A = ${pB} N (↓)`, x + 14, curY);
    curY += 14;
    ctx.font = 'bold 8px ui-monospace, monospace';
    ctx.fillStyle = '#10b981';
    ctx.fillText(`ΣFA = 0 → T1→A = ${pA + pB} N`, x + 14, curY);

    curY += 18;
    ctx.font = 'bold 9.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.fillText(`2. Bloque B (${massB} kg):`, x + 10, curY);
    curY += 14;
    ctx.font = '8.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.fillText(`• T2→B = PB = ${pB} N`, x + 14, curY);
    curY += 14;
    ctx.font = 'bold 8.5px ui-monospace, monospace';
    ctx.fillStyle = '#06b6d4';
    ctx.fillText(`ΣFB = 0 → T2→B = ${pB} N`, x + 14, curY);

    const checkY = y + card1H - 42;
    ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.2)' : '#dcfce7';
    ctx.strokeStyle = isDark ? '#10b981' : '#86efac';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(x + 8, checkY, w - 16, 34, 6);
    ctx.fill();
    ctx.stroke();
    ctx.font = 'bold 8.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#4ade80' : '#15803d';
    ctx.fillText('✔ Tensión 1 sostiene todo', x + 12, checkY + 13);
    ctx.font = '7.5px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#a7f3d0' : '#166534';
    ctx.fillText(`T1 = PA + PB = ${pA + pB} N`, x + 12, checkY + 25);
  }

  // CARD 2: Pares de Acción-Reacción (3ra Ley)
  const card2Y = y + card1H + 10;
  const card2H = height - card2Y - 14;

  ctx.fillStyle = isDark ? 'rgba(220, 38, 38, 0.15)' : '#fef2f2';
  ctx.strokeStyle = isDark ? '#b91c1c' : '#fecaca';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x, card2Y, w, card2H, 8);
  ctx.fill();
  ctx.stroke();

  // Alert Icon (!)
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(x + 16, card2Y + 20, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 10px ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.fillText('!', x + 16, card2Y + 24);

  ctx.textAlign = 'left';
  ctx.font = 'bold 10px ui-monospace, monospace';
  ctx.fillStyle = isDark ? '#fca5a5' : '#b91c1c';
  ctx.fillText('Pares de Acción-Reacción', x + 28, card2Y + 24);

  ctx.font = '8px ui-monospace, monospace';
  ctx.fillStyle = isDark ? '#cbd5e1' : '#475569';
  let t2Y = card2Y + 42;
  ctx.fillText('Ligan cuerpos distintos:', x + 10, t2Y);
  t2Y += 14;
  if (activeFigure === 'b') {
    ctx.fillText('• NB→A ↔ NA→B  (B y A)', x + 10, t2Y);
    t2Y += 13;
    ctx.fillText('• Npiso→B ↔ NB→piso  (piso, B)', x + 10, t2Y);
    t2Y += 13;
    ctx.fillText('• PA ↔ P\'A, PB ↔ P\'B  (con la Tierra)', x + 10, t2Y);
  } else if (activeFigure === 'a') {
    ctx.fillText('• Npiso→A ↔ NA→piso  (piso, A)', x + 10, t2Y);
    t2Y += 13;
    ctx.fillText('• PA ↔ P\'A  (A y Tierra)', x + 10, t2Y);
  } else if (activeFigure === 'c') {
    ctx.fillText('• Tc→A ↔ TA→c  (cuerda y A)', x + 10, t2Y);
    t2Y += 13;
    ctx.fillText('• Ttecho ↔ Tcuerda  (techo, cuerda)', x + 10, t2Y);
    t2Y += 13;
    ctx.fillText('• PA ↔ P\'A  (A y Tierra)', x + 10, t2Y);
  } else {
    ctx.fillText('• T2→B ↔ TB→c2  (B y cuerda 2)', x + 10, t2Y);
    t2Y += 13;
    ctx.fillText('• T2→A ↔ TA→c2  (A y cuerda 2)', x + 10, t2Y);
    t2Y += 13;
    ctx.fillText('• T1→A ↔ TA→c1  (A y cuerda 1)', x + 10, t2Y);
    t2Y += 13;
    ctx.fillText('• Ttecho ↔ Tc1  (techo, cuerda 1)', x + 10, t2Y);
    t2Y += 13;
    ctx.fillText('• PA ↔ P\'A, PB ↔ P\'B  (con la Tierra)', x + 10, t2Y);
  }

  // Inner red pill
  const innerPillY = card2Y + card2H - 34;
  ctx.fillStyle = isDark ? 'rgba(239, 68, 68, 0.25)' : '#fee2e2';
  ctx.strokeStyle = isDark ? '#ef4444' : '#fca5a5';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(x + 6, innerPillY, w - 12, 28, 5);
  ctx.fill();
  ctx.stroke();

  ctx.font = '7px ui-monospace, monospace';
  ctx.fillStyle = isDark ? '#fca5a5' : '#991b1b';
  if (activeFigure === 'c') {
    ctx.fillText('Peso y tensión no forman un par:', x + 10, innerPillY + 11);
    ctx.fillText('ambas actúan sobre el cuerpo A.', x + 10, innerPillY + 20);
  } else if (activeFigure === 'd') {
    ctx.fillText('T2→A y T2→B no son par: las ejerce', x + 10, innerPillY + 11);
    ctx.fillText('la misma cuerda sobre dos cuerpos.', x + 10, innerPillY + 20);
  } else {
    ctx.fillText('Peso y normal nunca son un par:', x + 10, innerPillY + 11);
    ctx.fillText('ambas actúan sobre el mismo cuerpo.', x + 10, innerPillY + 20);
  }

  ctx.restore();
}

// Vista "Cuerpos Aislados": un panel con el DCL de un cuerpo
interface IsolatedForce {
  title: string;
  sub: string;
  color: string;
  dir: 'up' | 'down';
  offset: number; // desplazamiento horizontal de la flecha respecto del centro del bloque
  side: 'left' | 'right'; // lado de la flecha donde va su rótulo
}

interface IsolatedPanel {
  title: string;
  subtitle: string;
  block: string;
  blockFill: [string, string]; // [claro, oscuro]
  blockStroke: string;
  bg: [string, string];
  border: [string, string];
  titleColor: [string, string];
  forces: IsolatedForce[];
  eqTitle: string;
  eq: string;
  result: string;
  resultColor: string;
}

function drawIsolatedPanel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  isDark: boolean,
  panel: IsolatedPanel
) {
  const pick = (pair: [string, string]) => (isDark ? pair[1] : pair[0]);

  ctx.save();
  ctx.fillStyle = pick(panel.bg);
  ctx.strokeStyle = pick(panel.border);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 10);
  ctx.fill();
  ctx.stroke();

  const centerX = x + w / 2;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = 'bold 11px ui-monospace, monospace';
  ctx.fillStyle = pick(panel.titleColor);
  ctx.fillText(panel.title, centerX, y + 21);
  ctx.font = '9px ui-monospace, monospace';
  ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
  ctx.fillText(panel.subtitle, centerX, y + 35);

  // En los paneles bajos (uno arriba del otro) las flechas son más cortas
  const compact = h < 300;
  const blockH = 28;
  const blockW = 48;
  const arm = compact ? 32 : 66;
  const originY = compact ? y + 44 + arm + blockH / 2 : y + h * 0.42;

  // Se corre el dibujo si los rótulos no entran a ambos lados dentro del panel
  ctx.font = 'bold 10.5px "JetBrains Mono", ui-monospace, monospace';
  let rightExtent = 0;
  let leftExtent = 0;
  for (const f of panel.forces) {
    const pillW = Math.max(ctx.measureText(f.title).width, ctx.measureText(f.sub).width) + 10;
    const extent = Math.abs(f.offset) + 4 + pillW;
    if (f.side === 'right') rightExtent = Math.max(rightExtent, extent);
    else leftExtent = Math.max(leftExtent, extent);
  }
  const margin = 4;
  const half = w / 2 - margin;
  let cx = centerX;
  if (rightExtent > half) cx -= rightExtent - half;
  if (leftExtent > half) cx += leftExtent - half;

  // Ejes de referencia
  ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1';
  ctx.lineWidth = 1;
  ctx.setLineDash([2, 4]);
  ctx.beginPath();
  ctx.moveTo(cx - blockW / 2 - 18, originY);
  ctx.lineTo(cx + blockW / 2 + 18, originY);
  ctx.moveTo(cx, originY - blockH / 2 - arm);
  ctx.lineTo(cx, originY + blockH / 2 + arm);
  ctx.stroke();
  ctx.setLineDash([]);

  // Cuerpo
  ctx.fillStyle = pick(panel.blockFill);
  ctx.strokeStyle = panel.blockStroke;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(cx - blockW / 2, originY - blockH / 2, blockW, blockH, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
  ctx.font = 'bold 11px ui-monospace, monospace';
  ctx.fillText(panel.block, cx, originY + 4);

  // Fuerzas
  for (const f of panel.forces) {
    const ax = cx + f.offset;
    const sign = f.dir === 'up' ? -1 : 1;
    const y0 = originY + (sign * blockH) / 2;
    drawVectorArrow(ctx, ax, y0, ax, y0 + sign * arm, f.color, f.title, {
      labelPosition: f.side,
      subLabel: f.sub,
      showBgPill: true,
      lineWidth: 3,
      arrowHeadSize: 11,
    });
  }

  // Ecuación de equilibrio
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  const eqH = compact ? 54 : 68;
  const eqY = y + h - eqH - 6;
  ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.7)' : 'rgba(255, 255, 255, 0.9)';
  ctx.strokeStyle = isDark ? '#334155' : '#e2e8f0';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(x + 6, eqY, w - 12, eqH, 6);
  ctx.fill();
  ctx.stroke();
  const step = compact ? 15 : 17;
  ctx.font = 'bold 9px ui-monospace, monospace';
  ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
  ctx.fillText(panel.eqTitle, centerX, eqY + step - 1);
  ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
  ctx.fillText(panel.eq, centerX, eqY + 2 * step);
  ctx.fillStyle = panel.resultColor;
  ctx.fillText(panel.result, centerX, eqY + 3 * step);
  ctx.restore();
}

// Vista "Cuerpos Aislados": esquema del montaje real, como referencia
function drawMontagePanel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  isDark: boolean,
  figure: string,
  massA: number,
  massB: number
) {
  const cx = x + w / 2;
  const canvasH = y * 2 + h;
  const blockA = (bx: number, by: number, bw: number, bh: number) => {
    ctx.fillStyle = isDark ? '#1e3a8a' : '#bfdbfe';
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.fillText('Bloque A', cx, by + bh / 2 - 2);
    ctx.font = '9px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#93c5fd' : '#1d4ed8';
    ctx.fillText(`${massA} kg`, cx, by + bh / 2 + 11);
  };
  const blockB = (bx: number, by: number, bw: number, bh: number) => {
    ctx.fillStyle = isDark ? '#78350f' : '#fef3c7';
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 10px ui-monospace, monospace';
    ctx.fillText('Bloque B', cx, by + bh / 2 - 2);
    ctx.font = '9px ui-monospace, monospace';
    ctx.fillStyle = isDark ? '#fbbf24' : '#b45309';
    ctx.fillText(`${massB} kg`, cx, by + bh / 2 + 11);
  };
  const rope = (y1: number, y2: number) => {
    ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, y1);
    ctx.lineTo(cx, y2);
    ctx.stroke();
  };
  const ceiling = (cy: number) => {
    ctx.strokeStyle = isDark ? '#64748b' : '#475569';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx - 45, cy);
    ctx.lineTo(cx + 45, cy);
    ctx.stroke();
  };

  ctx.save();
  ctx.fillStyle = isDark ? 'rgba(22, 27, 34, 0.6)' : 'rgba(248, 250, 252, 0.85)';
  ctx.strokeStyle = isDark ? '#30363d' : '#e2e8f0';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 10);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.font = 'bold 11px ui-monospace, monospace';
  ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
  ctx.fillText('MONTAJE REAL', cx, y + 21);
  ctx.font = '9px ui-monospace, monospace';
  ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
  ctx.fillText(
    figure === 'c' ? '(Suspendido del techo)' : figure === 'd' ? '(Suspendidos en serie)' : '(Referencia física)',
    cx,
    y + 35
  );

  if (figure === 'a') {
    const floorY = canvasH * 0.62;
    drawSurfaceWithHatching(ctx, cx - 56, floorY, cx + 56, isDark, 'Piso');
    blockA(cx - 42, floorY - 48, 84, 48);
  } else if (figure === 'b') {
    const floorY = canvasH * 0.68;
    drawSurfaceWithHatching(ctx, cx - 56, floorY, cx + 56, isDark, 'Piso');
    blockB(cx - 48, floorY - 46, 96, 46);
    blockA(cx - 38, floorY - 46 - 42, 76, 42);
  } else if (figure === 'c') {
    const ceilY = 75;
    ceiling(ceilY);
    const by = canvasH * 0.45;
    rope(ceilY, by);
    blockA(cx - 42, by, 84, 46);
  } else {
    const ceilY = 75;
    ceiling(ceilY);
    const byA = 130;
    const byB = 230;
    rope(ceilY, byA);
    rope(byA + 46, byB);
    blockA(cx - 42, byA, 84, 46);
    blockB(cx - 42, byB, 84, 46);
  }
  ctx.restore();
}

export const ActionReactionFBDCanvas: React.FC<ActionReactionFBDCanvasProps> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const defaultMassA = config?.massA ?? 4; // 4 kg canónico
  const defaultMassB = config?.massB ?? 8; // 8 kg canónico
  const defaultFigure = config?.defaultCase ?? 'b';

  const [activeFigure, setActiveFigure] = useState<'a' | 'b' | 'c' | 'd'>(defaultFigure);
  const [fbdMode, setFbdMode] = useState<'equilibrium' | 'action-reaction'>('equilibrium');
  const [viewMode, setViewMode] = useState<'general' | 'isolated'>('general');

  const [massA, setMassA] = useState<number>(defaultMassA);
  const [massB, setMassB] = useState<number>(defaultMassB);
  const g = 10; // m/s^2 canon

  const pA = massA * g; // N
  const pB = massB * g; // N

  const activeFigureHasB = activeFigure === 'b' || activeFigure === 'd';
  const isCustomMass = massA !== defaultMassA || (activeFigureHasB && massB !== defaultMassB);

  const handleResetMasses = () => {
    setMassA(defaultMassA);
    setMassB(defaultMassB);
  };

  const handleResetAll = () => {
    setMassA(defaultMassA);
    setMassB(defaultMassB);
    setActiveFigure(defaultFigure);
    setViewMode('general');
    setFbdMode('equilibrium');
  };

  // Redibuja al cambiar el tamaño del canvas o el tema claro/oscuro
  const [redrawTick, setRedrawTick] = useState<number>(0);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const redraw = () => setRedrawTick((t) => t + 1);
    const resizeObserver = new ResizeObserver(redraw);
    resizeObserver.observe(canvas);
    const themeObserver = new MutationObserver(redraw);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => {
      resizeObserver.disconnect();
      themeObserver.disconnect();
    };
  }, []);

  // Dibujado
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;

    const isDark = document.documentElement.classList.contains('dark');

    ctx.fillStyle = isDark ? '#0d1117' : '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    drawTechnicalGrid(ctx, width, height, 32, isDark);

    // En celulares no entran los paneles laterales: se muestra solo el dibujo
    const isPhone = width < 570;
    const panelW = width < 780 ? 215 : 225;
    const panelX = isPhone ? width : width - panelW - 12;
    const panelY = 14;

    // =========================================================================
    // MODO 1: DIAGRAMA GENERAL INTEGRAL (Mockup fiel de Cátedra)
    // =========================================================================
    if (viewMode === 'general') {
      const legX = 12;
      const legY = 16;
      const legW = width < 780 ? 132 : 142;
      const legH = (activeFigure === 'a' || activeFigure === 'c') ? 98 : 144;

      if (!isPhone) {
        // 1. Leyenda dinámica a la izquierda
        drawLegendCard(ctx, legX, legY, legW, legH, isDark, activeFigure, massA, massB);

        // 2. Sidebar de Análisis Canónico y 3ra Ley a la derecha
        drawRightSidebar(ctx, panelX, panelY, panelW, height, isDark, activeFigure, massA, massB, pA, pB);
      }

      // 3. Montaje Central Integral con Vectores y Pastillas Delimitadas
      const leftBoundary = isPhone ? 6 : legX + legW + 10;
      const rightBoundary = isPhone ? width - 6 : panelX - 10;
      const centerX = (leftBoundary + rightBoundary) / 2;

      // -----------------------------------------------------------------------
      // FIGURA B: BLOQUE A SOBRE BLOQUE B EN PISO (EL CASO DEL MOCKUP)
      // -----------------------------------------------------------------------
      if (activeFigure === 'b') {
        const floorY = height * 0.65;
        // Las pastillas de P_A y P_B van a la izquierda de los bloques y la de N_A→B, a la derecha
        const pillPW = isPhone ? 80 : 96;
        const pillNAB_W = isPhone ? 90 : 98;
        const bW_B = isPhone ? 90 : 120;
        const bW_A = 76;
        const figX = Math.min(centerX, rightBoundary - bW_A / 2 - 8 - pillNAB_W);

        // Piso con rayado horizontal
        drawSurfaceWithHatching(ctx, figX - 125, floorY, figX + 125, isDark, '');

        // Bloque B (8 kg)
        const bH_B = 68;
        const bX_B = figX - bW_B / 2;
        const bY_B = floorY - bH_B;

        ctx.fillStyle = isDark ? '#78350f' : '#fed7aa';
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(bX_B, bY_B, bW_B, bH_B, 8);
        ctx.fill();
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.font = 'bold 22px ui-monospace, monospace';
        ctx.fillStyle = isDark ? '#fef3c7' : '#78350f';
        ctx.fillText('B', figX, bY_B + 34);
        ctx.font = 'bold 11px ui-monospace, monospace';
        ctx.fillText(`(${massB} kg)`, figX, bY_B + 51);

        // Bloque A (4 kg)
        const bH_A = 54;
        const bX_A = figX - bW_A / 2;
        const bY_A = bY_B - bH_A;

        ctx.fillStyle = isDark ? '#1e3a8a' : '#bfdbfe';
        ctx.strokeStyle = '#2563eb';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(bX_A, bY_A, bW_A, bH_A, 8);
        ctx.fill();
        ctx.stroke();

        ctx.font = 'bold 22px ui-monospace, monospace';
        ctx.fillStyle = isDark ? '#eff6ff' : '#1e3a8a';
        ctx.fillText('A', figX, bY_A + 26);
        ctx.font = 'bold 11px ui-monospace, monospace';
        ctx.fillText(`(${massA} kg)`, figX, bY_A + 44);

        // VECTORES Y PASTILLAS PERFECTAMENTE DISTRIBUIDOS:
        // 1. N_{B -> A} = 40 N (Normal de B sobre A, hacia arriba - CENTRADA ARRIBA)
        drawVectorArrow(ctx, figX, bY_A, figX, bY_A - 48, '#16a34a', '', {
          lineWidth: 4,
          arrowHeadSize: 12,
        });
        // Centrada arriba de la flecha, salvo que así toque la leyenda: entonces, a su derecha
        const pillNBA_W = 124;
        const nbaCentered = isPhone || figX - pillNBA_W / 2 > legX + legW + 6;
        drawPillCard(
          ctx,
          nbaCentered ? figX - pillNBA_W / 2 : figX + 10,
          nbaCentered ? bY_A - 48 - 36 : bY_A - 44,
          pillNBA_W,
          34,
          `N_B→A = ${pA} N`,
          '(Normal de B sobre A)',
          '#16a34a',
          '#f0fdf4',
          'rgba(220, 38, 38, 0.25)', // fallback
          '#15803d',
          '#4ade80',
          '#166534',
          '#86efac',
          isDark
        );

        // 2. P_A = 40 N (Peso de A, hacia abajo a la izquierda de A)
        const arrowPA_X = figX - 22;
        drawVectorArrow(ctx, arrowPA_X, bY_A + bH_A / 2, arrowPA_X, bY_A + bH_A + 28, '#dc2626', '', {
          lineWidth: 4,
          arrowHeadSize: 12,
        });
        drawPillCard(
          ctx,
          bX_A - 8 - pillPW,
          bY_A + 10,
          pillPW,
          34,
          `P_A = ${pA} N`,
          '(Peso de A)',
          '#dc2626',
          '#fef2f2',
          'rgba(220, 38, 38, 0.25)',
          '#b91c1c',
          '#f87171',
          '#991b1b',
          '#fca5a5',
          isDark
        );

        // 3. N_{A -> B} = 40 N (Normal de A sobre B, hacia abajo a la derecha de A)
        // Pill clampeada dinámicamente para NUNCA invadir panelX
        const arrowNAB_X = figX + 22;
        drawVectorArrow(ctx, arrowNAB_X, bY_A + bH_A, arrowNAB_X, bY_A + bH_A + 30, '#16a34a', '', {
          lineWidth: 4,
          arrowHeadSize: 12,
        });
        const pillNAB_X = bX_A + bW_A + 8;
        drawPillCard(
          ctx,
          pillNAB_X,
          bY_A + 10,
          pillNAB_W,
          34,
          `N_A→B = ${pA} N`,
          '(A sobre B)',
          '#16a34a',
          '#f0fdf4',
          'rgba(22, 163, 74, 0.25)',
          '#15803d',
          '#4ade80',
          '#166534',
          '#86efac',
          isDark
        );

        // 4. P_B = 80 N (Peso de B: UBICADO A LA IZQUIERDA DE B, APROVECHANDO EL ESPACIO VACÍO)
        // Esto elimina por completo la congestión en el lateral derecho
        const arrowPB_X = figX - 40;
        drawVectorArrow(ctx, arrowPB_X, bY_B + bH_B / 2, arrowPB_X, bY_B + bH_B + 28, '#dc2626', '', {
          lineWidth: 4,
          arrowHeadSize: 12,
        });
        drawPillCard(
          ctx,
          bX_B - 8 - pillPW,
          bY_B + 18,
          pillPW,
          34,
          `P_B = ${pB} N`,
          '(Peso de B)',
          '#dc2626',
          '#fef2f2',
          'rgba(220, 38, 38, 0.25)',
          '#b91c1c',
          '#f87171',
          '#991b1b',
          '#fca5a5',
          isDark
        );

        // 5. N_{piso -> B} = 120 N (Normal del piso sobre B, hacia arriba desde abajo)
        drawVectorArrow(ctx, figX, floorY + 48, figX, floorY, '#2563eb', '', {
          lineWidth: 4,
          arrowHeadSize: 12,
        });
        drawPillCard(
          ctx,
          figX - 75,
          floorY + 52,
          150,
          36,
          `N_piso→B = ${pA + pB} N`,
          '(Normal piso sobre B)',
          '#2563eb',
          '#eff6ff',
          'rgba(37, 99, 235, 0.25)',
          '#1d4ed8',
          '#60a5fa',
          '#1e40af',
          '#93c5fd',
          isDark
        );

        // En modo 3ra Ley, dibujar líneas de vinculación entre pares de acción y reacción
        if (fbdMode === 'action-reaction') {
          ctx.save();
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(figX, bY_A - 48);
          ctx.lineTo(arrowNAB_X, bY_A + bH_A + 30);
          ctx.stroke();
          ctx.restore();
        }
      }

      // -----------------------------------------------------------------------
      // FIGURA A: BLOQUE A EN PISO
      // -----------------------------------------------------------------------
      else if (activeFigure === 'a') {
        const floorY = height * 0.65;
        const pillNW = isPhone ? 110 : 140;
        const pillPW = isPhone ? 96 : 106;
        const arrowDX = isPhone ? 18 : 24;
        const figX = Math.min(centerX, rightBoundary - arrowDX - 8 - pillPW);
        drawSurfaceWithHatching(ctx, figX - 120, floorY, figX + 120, isDark, '');

        const bW = 110;
        const bH = 64;
        const bX = figX - bW / 2;
        const bY = floorY - bH;

        ctx.fillStyle = isDark ? '#1e3a8a' : '#bfdbfe';
        ctx.strokeStyle = '#2563eb';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(bX, bY, bW, bH, 8);
        ctx.fill();
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.font = 'bold 22px ui-monospace, monospace';
        ctx.fillStyle = isDark ? '#eff6ff' : '#1e3a8a';
        ctx.fillText('A', figX, bY + 28);
        ctx.font = 'bold 11px ui-monospace, monospace';
        ctx.fillText(`(${massA} kg)`, figX, bY + 46);

        // 1. Normal del piso hacia arriba (nace en el piso hacia arriba sobre A)
        drawVectorArrow(ctx, figX - arrowDX, floorY + 48, figX - arrowDX, floorY, '#2563eb', '', {
          lineWidth: 4,
          arrowHeadSize: 12,
        });
        drawPillCard(
          ctx,
          figX - arrowDX - pillNW - 6,
          floorY + 12,
          pillNW,
          34,
          `N_piso→A = ${pA} N`,
          isPhone ? '(Piso sobre A)' : '(Normal del piso sobre A)',
          '#2563eb',
          '#eff6ff',
          'rgba(37, 99, 235, 0.25)',
          '#1d4ed8',
          '#60a5fa',
          '#1e40af',
          '#93c5fd',
          isDark
        );

        // 2. Peso hacia abajo (nace en la base del bloque hacia abajo en el suelo)
        drawVectorArrow(ctx, figX + arrowDX, floorY, figX + arrowDX, floorY + 48, '#dc2626', '', {
          lineWidth: 4,
          arrowHeadSize: 12,
        });
        const pillPX = figX + arrowDX + 6;
        drawPillCard(
          ctx,
          pillPX,
          floorY + 12,
          pillPW,
          34,
          `P_A = ${pA} N`,
          '(Peso de A)',
          '#dc2626',
          '#fef2f2',
          'rgba(220, 38, 38, 0.25)',
          '#b91c1c',
          '#f87171',
          '#991b1b',
          '#fca5a5',
          isDark
        );
      }

      // -----------------------------------------------------------------------
      // FIGURA C: BLOQUE A SUSPENDIDO DEL TECHO (SIN NORMAL, SIN PISO)
      // -----------------------------------------------------------------------
      else if (activeFigure === 'c') {
        const ceilingY = 60;
        ctx.strokeStyle = isDark ? '#64748b' : '#475569';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(centerX - 75, ceilingY);
        ctx.lineTo(centerX + 75, ceilingY);
        ctx.stroke();

        // Rayado técnico del techo (hatching)
        ctx.strokeStyle = isDark ? 'rgba(100, 116, 139, 0.45)' : 'rgba(71, 85, 105, 0.45)';
        ctx.lineWidth = 1.5;
        for (let hx = centerX - 70; hx <= centerX + 70; hx += 12) {
          ctx.beginPath();
          ctx.moveTo(hx, ceilingY);
          ctx.lineTo(hx + 8, ceilingY - 12);
          ctx.stroke();
        }

        const bW = 104;
        const bH = 58;
        const bX = centerX - bW / 2;
        const bY = height * 0.42;

        // Cuerda central
        ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(centerX, ceilingY);
        ctx.lineTo(centerX, bY);
        ctx.stroke();

        // Bloque A aislado y limpio
        ctx.fillStyle = isDark ? '#1e3a8a' : '#bfdbfe';
        ctx.strokeStyle = '#2563eb';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(bX, bY, bW, bH, 8);
        ctx.fill();
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.font = 'bold 22px ui-monospace, monospace';
        ctx.fillStyle = isDark ? '#eff6ff' : '#1e3a8a';
        ctx.fillText('A', centerX, bY + 26);
        ctx.font = 'bold 11px ui-monospace, monospace';
        ctx.fillText(`(${massA} kg)`, centerX, bY + 44);

        // Tensión hacia arriba en la cuerda
        drawVectorArrow(ctx, centerX - 16, bY, centerX - 16, ceilingY + 16, '#06b6d4', '', {
          lineWidth: 4,
          arrowHeadSize: 12,
        });
        const pillTW = isPhone ? 110 : 136;
        drawPillCard(
          ctx,
          centerX - 16 - pillTW - 8,
          (ceilingY + bY) / 2 - 17,
          pillTW,
          34,
          `T_c→A = ${pA} N`,
          '(Tensión cuerda)',
          '#06b6d4',
          '#ecfeff',
          'rgba(6, 182, 212, 0.25)',
          '#0e7490',
          '#22d3ee',
          '#155e75',
          '#a5f3fc',
          isDark
        );

        // Peso hacia abajo: NACE EN LA BASE DEL BLOQUE (bY + bH) Y APUNTA HACIA ABAJO
        drawVectorArrow(ctx, centerX, bY + bH, centerX, bY + bH + 46, '#dc2626', '', {
          lineWidth: 4,
          arrowHeadSize: 12,
        });
        // Tarjeta informativa posicionada LIMPIAMENTE DEBAJO de la flecha
        drawPillCard(
          ctx,
          centerX - 55,
          bY + bH + 52,
          110,
          34,
          `P_A = ${pA} N`,
          '(Peso de A)',
          '#dc2626',
          '#fef2f2',
          'rgba(220, 38, 38, 0.25)',
          '#b91c1c',
          '#f87171',
          '#991b1b',
          '#fca5a5',
          isDark
        );
      }

      // -----------------------------------------------------------------------
      // FIGURA D: BLOQUES A Y B EN SERIE SUSPENDIDOS DEL TECHO
      // -----------------------------------------------------------------------
      else if (activeFigure === 'd') {
        const ceilingY = 55;
        const figX = Math.min(centerX, rightBoundary - 150);
        const ceilingLeft = isPhone ? figX - 70 : Math.max(figX - 70, legX + legW + 6);
        ctx.strokeStyle = isDark ? '#64748b' : '#475569';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(ceilingLeft, ceilingY);
        ctx.lineTo(figX + 70, ceilingY);
        ctx.stroke();

        // Rayado del techo
        ctx.strokeStyle = isDark ? 'rgba(100, 116, 139, 0.45)' : 'rgba(71, 85, 105, 0.45)';
        ctx.lineWidth = 1.5;
        for (let hx = ceilingLeft + 5; hx <= figX + 65; hx += 12) {
          ctx.beginPath();
          ctx.moveTo(hx, ceilingY);
          ctx.lineTo(hx + 8, ceilingY - 12);
          ctx.stroke();
        }

        const bW_A = 86;
        const bH_A = 46;
        const bX_A = figX - bW_A / 2;
        const bY_A = 208; // debajo de la leyenda, para que la pastilla de T₁ no la toque

        const bW_B = 94;
        const bH_B = 50;
        const bX_B = figX - bW_B / 2;
        const bY_B = bY_A + bH_A + 78; // el espacio entre A y B aloja las pastillas de P_A, T₂→A y T₂→B

        // Cuerda 1
        ctx.strokeStyle = isDark ? '#cbd5e1' : '#334155';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(figX, ceilingY);
        ctx.lineTo(figX, bY_A);
        ctx.stroke();

        // Cuerda 2
        ctx.beginPath();
        ctx.moveTo(figX, bY_A + bH_A);
        ctx.lineTo(figX, bY_B);
        ctx.stroke();

        // Bloque A
        ctx.fillStyle = isDark ? '#1e3a8a' : '#bfdbfe';
        ctx.strokeStyle = '#2563eb';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(bX_A, bY_A, bW_A, bH_A, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isDark ? '#eff6ff' : '#1e3a8a';
        ctx.font = 'bold 18px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('A', figX, bY_A + 24);
        ctx.font = 'bold 9.5px ui-monospace, monospace';
        ctx.fillText(`(${massA} kg)`, figX, bY_A + 39);

        // Bloque B
        ctx.fillStyle = isDark ? '#78350f' : '#fed7aa';
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(bX_B, bY_B, bW_B, bH_B, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isDark ? '#fef3c7' : '#78350f';
        ctx.font = 'bold 18px ui-monospace, monospace';
        ctx.fillText('B', figX, bY_B + 26);
        ctx.font = 'bold 9.5px ui-monospace, monospace';
        ctx.fillText(`(${massB} kg)`, figX, bY_B + 42);

        // Tensión 1 hacia arriba
        drawVectorArrow(ctx, figX - 16, bY_A, figX - 16, ceilingY + 12, '#10b981', '', {
          lineWidth: 4,
          arrowHeadSize: 12,
        });
        const pillT1W = isPhone ? 110 : 140;
        drawPillCard(
          ctx,
          isPhone ? figX + 8 : figX - 16 - pillT1W - 8,
          bY_A - 40,
          pillT1W,
          34,
          `T_1→A = ${pA + pB} N`,
          isPhone ? '(Cuerda 1)' : '(Cuerda 1 sostiene todo)',
          '#10b981',
          '#f0fdf4',
          'rgba(16, 185, 129, 0.25)',
          '#15803d',
          '#4ade80',
          '#166534',
          '#86efac',
          isDark
        );

        // Peso de A (hacia abajo, naciendo en la base de A a la izquierda)
        drawVectorArrow(ctx, figX - 22, bY_A + bH_A, figX - 22, bY_A + bH_A + 30, '#dc2626', '', {
          lineWidth: 4,
          arrowHeadSize: 12,
        });
        const pillPAW = isPhone ? 84 : 96;
        drawPillCard(
          ctx,
          figX - 22 - pillPAW - 8,
          bY_A + bH_A + 2,
          pillPAW,
          32,
          `P_A = ${pA} N`,
          '(Peso de A)',
          '#dc2626',
          '#fef2f2',
          'rgba(220, 38, 38, 0.25)',
          '#b91c1c',
          '#f87171',
          '#991b1b',
          '#fca5a5',
          isDark
        );

        // Tensión 2 sobre A (a la derecha de la cuerda, tirando hacia abajo desde la base de A)
        drawVectorArrow(ctx, figX + 18, bY_A + bH_A, figX + 18, bY_A + bH_A + 30, '#06b6d4', '', {
          lineWidth: 4,
          arrowHeadSize: 12,
        });
        const pillT2AW = 120;
        const pillT2AX = figX + 26;
        drawPillCard(
          ctx,
          pillT2AX,
          bY_A + bH_A + 2,
          pillT2AW,
          34,
          `T_2→A = ${pB} N`,
          '(Cuerda 2 tira de A)',
          '#06b6d4',
          '#ecfeff',
          'rgba(6, 182, 212, 0.25)',
          '#0e7490',
          '#22d3ee',
          '#155e75',
          '#a5f3fc',
          isDark
        );

        // Tensión 2 sobre B (hacia arriba naciendo en la cara superior de B)
        drawVectorArrow(ctx, figX, bY_B, figX, bY_A + bH_A + 10, '#06b6d4', '', {
          lineWidth: 4,
          arrowHeadSize: 12,
        });
        const pillT2BW = 124;
        const pillT2BX = figX + 26;
        drawPillCard(
          ctx,
          pillT2BX,
          bY_B - 38,
          pillT2BW,
          34,
          `T_2→B = ${pB} N`,
          '(Cuerda 2 sostiene a B)',
          '#06b6d4',
          '#ecfeff',
          'rgba(6, 182, 212, 0.25)',
          '#0e7490',
          '#22d3ee',
          '#155e75',
          '#a5f3fc',
          isDark
        );

        // Peso de B (hacia abajo naciendo en la base inferior de B)
        drawVectorArrow(ctx, figX, bY_B + bH_B, figX, bY_B + bH_B + 44, '#dc2626', '', {
          lineWidth: 4,
          arrowHeadSize: 12,
        });
        drawPillCard(
          ctx,
          figX - 8 - 104,
          bY_B + bH_B + 8,
          104,
          32,
          `P_B = ${pB} N`,
          '(Peso de B)',
          '#dc2626',
          '#fef2f2',
          'rgba(220, 38, 38, 0.25)',
          '#b91c1c',
          '#f87171',
          '#991b1b',
          '#fca5a5',
          isDark
        );
      }
    }

    // =========================================================================
    // MODO 2: CUERPOS AISLADOS (DCL Independiente por Cuerpos)
    // =========================================================================
    else {
      const RED = '#dc2626';
      const GREEN = '#10b981';
      const CYAN = '#06b6d4';
      const BLUE = '#2563eb';
      const panelStyleA = {
        block: 'A',
        blockFill: ['#bfdbfe', '#1e3a8a'] as [string, string],
        blockStroke: '#2563eb',
        bg: ['rgba(239, 246, 255, 0.85)', 'rgba(30, 58, 138, 0.12)'] as [string, string],
        border: ['#bfdbfe', '#1d4ed8'] as [string, string],
        titleColor: ['#1d4ed8', '#93c5fd'] as [string, string],
        title: 'DCL: BLOQUE A',
        eqTitle: 'EQUILIBRIO SOBRE A:',
      };
      const panelStyleB = {
        block: 'B',
        blockFill: ['#fef3c7', '#78350f'] as [string, string],
        blockStroke: '#d97706',
        bg: ['rgba(254, 243, 199, 0.6)', 'rgba(120, 53, 15, 0.12)'] as [string, string],
        border: ['#fde68a', '#d97706'] as [string, string],
        titleColor: ['#b45309', '#fbbf24'] as [string, string],
        title: 'DCL: BLOQUE B',
        eqTitle: 'EQUILIBRIO SOBRE B:',
      };

      const panels: IsolatedPanel[] = [];
      if (activeFigure === 'a') {
        panels.push({
          ...panelStyleA,
          subtitle: '(Cuerpo A aislado en reposo)',
          forces: [
            { title: `N_pA = ${pA} N`, sub: '(Normal del piso)', color: BLUE, dir: 'up', offset: 0, side: 'right' },
            { title: `P_A = ${pA} N`, sub: '(Peso)', color: RED, dir: 'down', offset: 0, side: 'right' },
          ],
          eq: 'Σ Fy = N_pA - P_A = 0',
          result: `N_pA = P_A = ${pA} N`,
          resultColor: BLUE,
        });
      } else if (activeFigure === 'b') {
        panels.push({
          ...panelStyleA,
          subtitle: '(Cuerpo A aislado)',
          forces: [
            { title: `N_BA = ${pA} N`, sub: '(B sobre A)', color: GREEN, dir: 'up', offset: 0, side: 'right' },
            { title: `P_A = ${pA} N`, sub: '(Peso)', color: RED, dir: 'down', offset: 0, side: 'right' },
          ],
          eq: 'Σ Fy = N_BA - P_A = 0',
          result: `N_BA = P_A = ${pA} N`,
          resultColor: GREEN,
        });
        panels.push({
          ...panelStyleB,
          subtitle: '(Cuerpo B aislado)',
          forces: [
            { title: `N_pB = ${pA + pB} N`, sub: '(Piso)', color: BLUE, dir: 'up', offset: 0, side: 'right' },
            { title: `P_B = ${pB} N`, sub: '(Peso)', color: RED, dir: 'down', offset: -8, side: 'left' },
            { title: `N_AB = ${pA} N`, sub: '(A sobre B)', color: GREEN, dir: 'down', offset: 8, side: 'right' },
          ],
          eq: 'Σ Fy = N_pB - P_B - N_AB = 0',
          result: `N_pB = ${pB} + ${pA} = ${pA + pB} N`,
          resultColor: BLUE,
        });
      } else if (activeFigure === 'c') {
        panels.push({
          ...panelStyleA,
          bg: ['rgba(236, 254, 255, 0.85)', 'rgba(6, 182, 212, 0.12)'],
          border: ['#a5f3fc', '#06b6d4'],
          titleColor: ['#0891b2', '#22d3ee'],
          subtitle: '(Aislado de la cuerda)',
          forces: [
            { title: `T_cA = ${pA} N`, sub: '(Cuerda)', color: CYAN, dir: 'up', offset: 0, side: 'right' },
            { title: `P_A = ${pA} N`, sub: '(Peso)', color: RED, dir: 'down', offset: 0, side: 'right' },
          ],
          eq: 'Σ Fy = T_cA - P_A = 0',
          result: `T_cA = P_A = ${pA} N`,
          resultColor: CYAN,
        });
      } else {
        panels.push({
          ...panelStyleA,
          subtitle: '(Cuerpo A aislado)',
          forces: [
            { title: `T_1A = ${pA + pB} N`, sub: '(Cuerda 1)', color: GREEN, dir: 'up', offset: 0, side: 'right' },
            { title: `P_A = ${pA} N`, sub: '(Peso)', color: RED, dir: 'down', offset: -8, side: 'left' },
            { title: `T_2A = ${pB} N`, sub: '(Cuerda 2)', color: CYAN, dir: 'down', offset: 8, side: 'right' },
          ],
          eq: 'Σ Fy = T_1A - P_A - T_2A = 0',
          result: `T_1A = ${pA + pB} N`,
          resultColor: GREEN,
        });
        panels.push({
          ...panelStyleB,
          subtitle: '(Cuerpo B aislado)',
          forces: [
            { title: `T_2B = ${pB} N`, sub: '(Cuerda 2)', color: CYAN, dir: 'up', offset: 0, side: 'right' },
            { title: `P_B = ${pB} N`, sub: '(Peso)', color: RED, dir: 'down', offset: 0, side: 'right' },
          ],
          eq: 'Σ Fy = T_2B - P_B = 0',
          result: `T_2B = P_B = ${pB} N`,
          resultColor: CYAN,
        });
      }

      const top = 15;
      const boxH = height - 30;
      const gap = 10;
      const left = 15;
      const montageW = 125; // mínimo para el título y los bloques
      const dclMinW = 200; // mínimo para que los rótulos entren en los DCL con tres fuerzas
      const isDouble = panels.length === 2;

      if (isPhone) {
        // Celular: solo los DCL, uno debajo del otro
        const w = width - left * 2;
        const h = isDouble ? (boxH - gap) / 2 : boxH;
        panels.forEach((panel, i) => drawIsolatedPanel(ctx, left, top + i * (h + gap), w, h, isDark, panel));
      } else {
        // El panel de análisis se muestra solo si deja lugar suficiente para los DCL
        const neededW = montageW + (isDouble ? 2 * dclMinW : 175) + gap * panels.length;
        const showSidebar = panelX - left - gap >= neededW;
        if (showSidebar) {
          drawRightSidebar(ctx, panelX, panelY, panelW, height, isDark, activeFigure, massA, massB, pA, pB);
        }
        const availW = (showSidebar ? panelX - gap : width - left) - left;
        const dclTotal = availW - gap * panels.length;
        const col1W = Math.max(montageW, Math.min(availW * (isDouble ? 0.27 : 0.42), dclTotal - panels.length * dclMinW));
        const dclW = (dclTotal - col1W) / panels.length;

        drawMontagePanel(ctx, left, top, col1W, boxH, isDark, activeFigure, massA, massB);
        panels.forEach((panel, i) =>
          drawIsolatedPanel(ctx, left + col1W + gap + i * (dclW + gap), top, dclW, boxH, isDark, panel)
        );
      }
    }
  }, [activeFigure, fbdMode, viewMode, massA, massB, pA, pB, redrawTick]);

  return (
    <div className="space-y-4">
      {/* Selector de Casos oficiales y vistas de Cátedra */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-slate-100 dark:bg-[#161b22] border border-slate-200 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold uppercase text-slate-500 dark:text-neutral-400">
            Figura Oficial:
          </span>
          <div className="inline-flex rounded-xl p-1 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-xs gap-1">
            {(['a', 'b', 'c', 'd'] as const).map((fig) => (
              <button
                key={fig}
                onClick={() => setActiveFigure(fig)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  activeFigure === fig
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-neutral-400 hover:text-blue-600'
                }`}
              >
                Fig. {fig}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Toggle de Vista: Diagrama General vs Cuerpos Aislados */}
          <div className="inline-flex rounded-xl p-1 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-xs">
            <button
              onClick={() => setViewMode('general')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                viewMode === 'general'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-neutral-400 hover:text-blue-600'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Diagrama General</span>
            </button>
            <button
              onClick={() => setViewMode('isolated')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                viewMode === 'isolated'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-neutral-400 hover:text-blue-600'
              }`}
            >
              <Split className="w-3.5 h-3.5" />
              <span>Cuerpos Aislados</span>
            </button>
          </div>

          {/* Toggle de Modo: Equilibrio vs Acción-Reacción */}
          <div className="inline-flex rounded-xl p-1 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 shadow-xs">
            <button
              onClick={() => setFbdMode('equilibrium')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                fbdMode === 'equilibrium'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-neutral-400 hover:text-emerald-500'
              }`}
            >
              DCL Equilibrio (Σ F = 0)
            </button>
            <button
              onClick={() => setFbdMode('action-reaction')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                fbdMode === 'action-reaction'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-neutral-400 hover:text-amber-500'
              }`}
            >
              Pares 3ra Ley (Acción-Reacc.)
            </button>
          </div>

          {/* Botón de Reiniciar Simulación */}
          <button
            onClick={handleResetAll}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold font-mono text-slate-600 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-neutral-100 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors shadow-xs"
            title="Restablecer simulación a valores y vistas por defecto de cátedra"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500 dark:text-neutral-400" />
            <span className="hidden sm:inline">Reiniciar</span>
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-neutral-800 shadow-inner bg-slate-900">
        <canvas ref={canvasRef} className="w-full h-[450px] sm:h-[500px] lg:h-[520px] block" />
      </div>

      {/* Panel de Control de Masas con Botón de Reset Canónico */}
      <div className="p-3.5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-blue-600 dark:text-amber-400" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-neutral-200">
              Control de Masas de Cátedra
            </span>
            {isCustomMass && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold font-mono bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 border border-amber-300 dark:border-amber-800/80">
                Personalizado
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleResetMasses}
            disabled={!isCustomMass}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold font-mono transition-all ${
              isCustomMass
                ? 'bg-blue-50 text-blue-700 hover:bg-blue-100 dark:bg-neutral-800 dark:text-amber-400 dark:hover:bg-neutral-700 border border-blue-200 dark:border-neutral-700 cursor-pointer shadow-xs active:scale-95'
                : 'text-slate-400 dark:text-neutral-600 cursor-not-allowed opacity-50 border border-transparent'
            }`}
            title={`Restablecer masas a los valores de cátedra por defecto (${defaultMassA} kg${activeFigureHasB ? ` y ${defaultMassB} kg` : ''})`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restablecer por Defecto ({defaultMassA} kg{activeFigureHasB ? ` / ${defaultMassB} kg` : ''})</span>
          </button>
        </div>

        <div className={`grid grid-cols-1 ${activeFigureHasB ? 'sm:grid-cols-2' : 'max-w-md'} gap-3`}>
          {/* Slider Bloque A */}
          <div className="space-y-1.5 p-2.5 rounded-xl bg-slate-50 dark:bg-[#1a1e24] border border-slate-100 dark:border-neutral-800/80">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-slate-600 dark:text-neutral-300 font-bold">Masa Bloque A (mA):</span>
              <span className="text-blue-600 dark:text-blue-400 font-bold">
                {massA} kg <span className="text-[10px] text-slate-400 dark:text-neutral-500 font-normal">({pA} N)</span>
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={20}
              value={massA}
              onChange={(e) => setMassA(parseInt(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400 dark:text-neutral-500">
              <span>1 kg</span>
              <button
                type="button"
                onClick={() => setMassA(defaultMassA)}
                className="text-blue-600 dark:text-blue-400 hover:underline font-bold"
                title="Restablecer masa A al valor por defecto"
              >
                default: {defaultMassA} kg
              </button>
              <span>20 kg</span>
            </div>
          </div>

          {/* Slider Bloque B */}
          {activeFigureHasB && (
            <div className="space-y-1.5 p-2.5 rounded-xl bg-slate-50 dark:bg-[#1a1e24] border border-slate-100 dark:border-neutral-800/80">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-600 dark:text-neutral-300 font-bold">Masa Bloque B (mB):</span>
                <span className="text-amber-600 dark:text-amber-400 font-bold">
                  {massB} kg <span className="text-[10px] text-slate-400 dark:text-neutral-500 font-normal">({pB} N)</span>
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                value={massB}
                onChange={(e) => setMassB(parseInt(e.target.value))}
                className="w-full accent-amber-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-400 dark:text-neutral-500">
                <span>1 kg</span>
                <button
                  type="button"
                  onClick={() => setMassB(defaultMassB)}
                  className="text-amber-600 dark:text-amber-400 hover:underline font-bold"
                  title="Restablecer masa B al valor por defecto"
                >
                  default: {defaultMassB} kg
                </button>
                <span>30 kg</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
