import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { createServer } from 'vite';

const BROWSER_CANDIDATES = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
];
const BROWSER_PATH = BROWSER_CANDIDATES.find((p) => fs.existsSync(p));
const PORT = 3000;
const BASE_URL = `http://localhost:${PORT}/`;
const DEBUG_PORT = Number(process.env.AUDIT_DEBUG_PORT) || (9300 + (process.pid % 500));

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function loadAm1Routes() {
  const server = await createServer({
    server: { middlewareMode: true, hmr: false, ws: false },
    optimizeDeps: { noDiscovery: true },
    appType: 'custom',
    logLevel: 'silent',
  });
  try {
    const { AM1_ALL_EXERCISES } = await server.ssrLoadModule('/src/data/exercises/am1/index.ts');
    return AM1_ALL_EXERCISES.map((ex) => ({
      id: ex.id,
      unit: ex.unitId,
      subject: 'am1',
      hash: `#/am1/${ex.unitId}/${ex.id}`,
    }));
  } finally {
    await server.close();
  }
}

async function buildRoutes(filterArgs) {
  const all = [];
  for (let i = 1; i <= 152; i++) {
    const id = `dinamica-${String(i).padStart(2, '0')}`;
    all.push({ id, unit: 'dinamica-punto', subject: 'fisica1', hash: `#/fisica1/dinamica-punto/${id}` });
  }
  for (let i = 1; i <= 16; i++) {
    const id = `optica-${String(i).padStart(2, '0')}`;
    all.push({ id, unit: 'optica', subject: 'fisica1', hash: `#/fisica1/optica/${id}` });
  }
  for (let i = 1; i <= 31; i++) {
    const id = `cinematica-${String(i).padStart(2, '0')}`;
    all.push({ id, unit: 'cinematica', subject: 'fisica1', hash: `#/fisica1/cinematica/${id}` });
  }
  all.push({ id: 'cinematica-ferroviario', unit: 'cinematica', subject: 'fisica1', hash: '#/fisica1/cinematica/cinematica-ferroviario' });
  for (let i = 1; i <= 12; i++) {
    const id = `cinematica-rigido-${String(i).padStart(2, '0')}`;
    all.push({ id, unit: 'cinematica-rigido', subject: 'fisica1', hash: `#/fisica1/cinematica-rigido/${id}` });
  }
  for (let i = 1; i <= 32; i++) {
    const id = `dinamica-rigido-${String(i).padStart(2, '0')}`;
    all.push({ id, unit: 'dinamica-rigido-1', subject: 'fisica1', hash: `#/fisica1/dinamica-rigido-1/${id}` });
  }
  for (let i = 33; i <= 62; i++) {
    const id = `dinamica-rigido-${String(i).padStart(2, '0')}`;
    all.push({ id, unit: 'dinamica-rigido-2', subject: 'fisica1', hash: `#/fisica1/dinamica-rigido-2/${id}` });
  }
  for (let i = 1; i <= 17; i++) {
    const id = `moa-${String(i).padStart(2, '0')}`;
    all.push({ id, unit: 'moa', subject: 'fisica1', hash: `#/fisica1/moa/${id}` });
  }
  for (let i = 1; i <= 14; i++) {
    const id = `fluidos-${String(i).padStart(2, '0')}`;
    all.push({ id, unit: 'fluidos', subject: 'fisica1', hash: `#/fisica1/fluidos/${id}` });
  }

  let unitFilter = null;
  let subjectFilter = null;
  const cleanArgs = [];
  for (let i = 0; i < filterArgs.length; i++) {
    if (filterArgs[i] === '--report') {
      i++;
      continue;
    }
    if (filterArgs[i] === '--unit') {
      unitFilter = (filterArgs[i + 1] || '').toLowerCase();
      i++;
      continue;
    }
    if (filterArgs[i] === '--subject') {
      subjectFilter = (filterArgs[i + 1] || '').toLowerCase();
      i++;
      continue;
    }
    if (!filterArgs[i].startsWith('--')) cleanArgs.push(filterArgs[i]);
  }

  const needAm1 =
    subjectFilter === 'am1' ||
    (unitFilter && unitFilter.startsWith('am1-')) ||
    cleanArgs.some((a) => a.startsWith('am1-')) ||
    (!subjectFilter && !unitFilter && filterArgs.includes('--all'));

  if (needAm1) {
    const am1Routes = await loadAm1Routes();
    all.push(...am1Routes);
  }

  let selected = all;
  if (subjectFilter) {
    selected = selected.filter((r) => r.subject === subjectFilter);
  }
  if (unitFilter) {
    const normalizedUnit = unitFilter === 'dinamica' ? 'dinamica-punto' : unitFilter;
    selected = selected.filter((r) => r.unit === normalizedUnit);
  }
  if (!cleanArgs.length || filterArgs.includes('--all')) return selected;
  return selected.filter((r) => cleanArgs.includes(r.id));
}

async function isServerUp(url) {
  try {
    const res = await fetch(url);
    return res.ok;
  } catch {
    return false;
  }
}

async function waitForDebugger(port) {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json`);
      if (res.ok) {
        const list = await res.json();
        const page = list.find(
          (t) =>
            t.type === 'page' &&
            t.webSocketDebuggerUrl &&
            /^https?:\/\/(localhost|127\.0\.0\.1):\d+\//.test(t.url || '')
        );
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch {
      // retry
    }
    await wait(250);
  }
  throw new Error('No se pudo conectar con Chrome/Edge CDP en el puerto ' + port);
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve);
      this.ws.addEventListener('error', reject);
    });
    const rejectAll = (reason) => {
      const err = reason instanceof Error ? reason : new Error(String(reason));
      for (const { reject, timer } of this.pending.values()) {
        if (timer) clearTimeout(timer);
        reject(err);
      }
      this.pending.clear();
    };
    this.ws.addEventListener('close', () => rejectAll('CDP WebSocket closed unexpectedly'));
    this.ws.addEventListener('error', (e) => rejectAll(e?.message || 'CDP WebSocket error'));
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data.toString());
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject, timer } = this.pending.get(msg.id);
        if (timer) clearTimeout(timer);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    });
  }

  async send(method, params = {}, timeoutMs = 15000) {
    await this.ready;
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = timeoutMs > 0
        ? setTimeout(() => {
            if (this.pending.has(id)) {
              this.pending.delete(id);
              reject(new Error(`CDP timeout after ${timeoutMs}ms (${method})`));
            }
          }, timeoutMs)
        : null;
      this.pending.set(id, { resolve, reject, timer });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression, timeoutMs = 15000) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    }, timeoutMs);
    if (res.exceptionDetails) {
      throw new Error(
        res.exceptionDetails.exception?.description ||
          res.exceptionDetails.text ||
          'CDP evaluation error'
      );
    }
    return res.result?.value;
  }

  close() {
    this.ws.close();
  }
}

async function setViewport(cdp, width, height = 900) {
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 500,
  });
  await cdp.eval(`new Promise(r => setTimeout(r, 180))`);
}

async function setTheme(cdp, dark) {
  await cdp.eval(`(async () => {
    const isCurrentlyDark = document.documentElement.classList.contains('dark');
    if (isCurrentlyDark !== ${dark}) {
      const btn = [...document.querySelectorAll('button')].find((b) => {
        const title = (b.title || '').trim();
        return title === 'Modo Claro' || title === 'Modo Oscuro';
      });
      if (btn) btn.click();
      else document.documentElement.classList.toggle('dark', ${dark});
      await new Promise(r => setTimeout(r, 220));
    }
    return document.documentElement.classList.contains('dark');
  })()`);
}

async function auditOneRoute(cdp, routeHash, routeId) {
  return await cdp.eval(`(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const c = window.__auditLib;
    if (!c) throw new Error('__auditLib not initialized');

    const targetHash = ${JSON.stringify(routeHash)};
    const prevH1 = (document.querySelector('h1')?.innerText || '').trim();
    const isSameHash = window.location.hash === targetHash;
    const wasOnDifferentExercise = !isSameHash && (window.location.hash.startsWith('#/fisica1/') || window.location.hash.startsWith('#/am1/')) && window.location.hash.split('/').length >= 4;
    if (isSameHash) {
      window.location.hash = '#/';
      await wait(50);
    }
    window.location.hash = targetHash;
    let canvases = [];
    for (let i = 0; i < 160; i++) {
      await wait(50);
      const curH1 = (document.querySelector('h1')?.innerText || '').trim();
      if (wasOnDifferentExercise && (!curH1 || curH1 === prevH1)) continue;
      canvases = [...document.querySelectorAll('canvas')].filter((cv) => cv.clientWidth > 100 && cv.clientHeight > 100);
      if (canvases.length) break;
    }
    if (!canvases.length) {
      return { route: ${JSON.stringify(routeId)}, skippedNoCanvas: true, states: 0, issues: [] };
    }
    await wait(110);

    const simCanvas = canvases[0];
    const simRoot = simCanvas.closest('[data-sim-container]') || simCanvas.closest('.flex.flex-col')?.parentElement || simCanvas.parentElement;

    const isTransportOrHud = (btn) => {
      if (btn.disabled) return true;
      const txt = (btn.innerText || '').trim();
      const title = (btn.title || '').trim();
      if (!txt) return true;
      // NUNCA filtrar botones "Ver DCL..." / "Ver Montaje..." / "Ver Vista..." / "Ver Caída..." / "Ver Órbita..."
      if (/^(Iniciar|Simular|Reproducir|Play|Pausar|Pausa|Reiniciar|Reset|Saltar|Lanzar|Disparar|Soltar|Aplicar|Animar|Detener|Ocultar|Mostrar|Subir|Descargar|Paso|Siguiente|Anterior|Volver)/i.test(txt)) return true;
      if (/^(×|1x|2x|0\\.5x|\\+|\\-)$/i.test(txt)) return true;
      if (/Telemetría|HUD|tema|oscuro|claro/i.test(title)) return true;
      return false;
    };

    const allBtns = simRoot ? [...simRoot.querySelectorAll('button')].filter((b) => !isTransportOrHud(b)) : [];
    const groupMap = new Map();
    for (const b of allBtns) {
      const key = b.parentElement;
      if (!groupMap.has(key)) groupMap.set(key, []);
      groupMap.get(key).push(b);
    }
    const rawGroups = [...groupMap.values()];
    const multiGroups = rawGroups.filter((g) => g.length >= 2 && g.length <= 8);
    const viewToggles = rawGroups
      .filter((g) => g.length === 1)
      .map((g) => g[0])
      .filter((b) => /DCL|Montaje|Vista|Órbita|Caída|Aislad|Diagrama|Modo|Ejes/i.test((b.innerText || '').trim()));

    const collectDomCardIssues = () => {
      const domIssues = new Set();
      const cards = [...document.querySelectorAll('[data-audit-card]')];
      for (const card of cards) {
        const cr = card.getBoundingClientRect();
        if (cr.width < 40 || cr.height < 10) continue;
        const kids = [...card.querySelectorAll('span, div, p, h3, h4, button')];
        for (const el of kids) {
          if (el.closest('.katex-mathml, .katex-html, [aria-hidden="true"]')) continue;
          const st = getComputedStyle(el);
          if (st.pointerEvents === 'none') continue;
          if (st.overflowX === 'auto' || st.overflowX === 'scroll') continue;
          let scrollableAncestor = false;
          for (let p = el.parentElement; p && p !== card; p = p.parentElement) {
            const pst = getComputedStyle(p);
            if (pst.overflowX === 'auto' || pst.overflowX === 'scroll') {
              scrollableAncestor = true;
              break;
            }
          }
          if (scrollableAncestor) continue;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          if (r.right > cr.right + 3 || r.left < cr.left - 3) {
            const txt = (el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 40);
            domIssues.add('desborde DOM en tarjeta: "' + (txt || card.getAttribute('data-audit-card')) + '"');
          }
        }
      }
      const mainEl = document.querySelector('main');
      if ((mainEl?.innerText || '').includes('**')) {
        domIssues.add('markdown ** sin renderizar en el visor');
      }
      if (mainEl) {
        const walker = document.createTreeWalker(mainEl, NodeFilter.SHOW_TEXT);
        let visText = '';
        let tNode;
        while ((tNode = walker.nextNode())) {
          if (tNode.parentElement && tNode.parentElement.closest('.katex-mathml')) continue;
          visText += tNode.nodeValue || '';
        }
        const badComb = visText.match(/.{0,6}[\\u20D0-\\u20FF\\u030C].{0,6}/);
        if (badComb) {
          domIssues.add('glifo roto / marca combinante en DOM: "' + badComb[0].trim() + '"');
        }
      }
      const pdfMatch = (document.body.innerText || '').match(/[^\\s]+\\.pdf\\b/i);
      if (pdfMatch) {
        domIssues.add('nombre de archivo .pdf visible en el DOM: "' + pdfMatch[0] + '"');
      }
      const inlineMaths = [...document.querySelectorAll('.sp-math-inline')];
      const isTransparentBg = (bg) => !bg || bg === 'transparent' || bg === 'rgba(0, 0, 0, 0)' || /^rgba\\([^)]*,\\s*0(?:\\.0+)?\\)$/.test(bg);
      let baselineChecks = 0;
      for (const el of inlineMaths) {
        const er = el.getBoundingClientRect();
        if (er.width === 0 || er.height === 0) continue;
        const st = getComputedStyle(el);
        if (!isTransparentBg(st.backgroundColor)) {
          domIssues.add('recuadro de fondo prohibido en .sp-math-inline: ' + st.backgroundColor);
        }
        const bw =
          parseFloat(st.borderTopWidth || '0') +
          parseFloat(st.borderRightWidth || '0') +
          parseFloat(st.borderBottomWidth || '0') +
          parseFloat(st.borderLeftWidth || '0');
        if (bw > 0) {
          domIssues.add('borde/recuadro prohibido en .sp-math-inline');
        }
        if (st.boxShadow && st.boxShadow !== 'none') {
          domIssues.add('box-shadow de pastilla prohibido en .sp-math-inline');
        }
        const padV = parseFloat(st.paddingTop || '0') + parseFloat(st.paddingBottom || '0');
        if (padV > 0.5) {
          domIssues.add('padding vertical prohibido en .sp-math-inline');
        }
        if (st.display !== 'inline') {
          domIssues.add('display prohibido en .sp-math-inline (' + st.display + ', debe ser inline)');
        }
        if (st.verticalAlign !== 'baseline') {
          domIssues.add('vertical-align desnivelado en .sp-math-inline (' + st.verticalAlign + ')');
        }
        if (
          baselineChecks < 12 &&
          !el.querySelector('.mfrac, .msqrt, .vlist-t2, .delimsizing, .mop')
        ) {
          const prevNode = el.previousSibling;
          if (prevNode && prevNode.nodeType === 3) {
            const rawPrev = prevNode.nodeValue || '';
            const chMatch = /([a-fh-ik-or-uw-zA-Z0-9])(?=[^\\S\\r\\n]*$)/.exec(rawPrev);
            const mord = [...el.querySelectorAll('.katex-html .mord')].find((m) =>
              /^[a-fh-ik-or-uw-zA-Z0-9]+$/.test((m.textContent || '').trim())
            );
            if (chMatch && mord) {
              const range = document.createRange();
              range.setStart(prevNode, chMatch.index);
              range.setEnd(prevNode, chMatch.index + 1);
              const charRect = range.getBoundingClientRect();
              const mordRect = mord.getBoundingClientRect();
              if (
                charRect.width > 0 &&
                mordRect.width > 0 &&
                Math.abs(charRect.top - mordRect.top) < 10
              ) {
                baselineChecks++;
                const bottomDiff = Math.abs(charRect.bottom - mordRect.bottom);
                if (bottomDiff > 2.5) {
                  domIssues.add(
                    'formula .sp-math-inline desnivelada respecto al texto (' +
                      bottomDiff.toFixed(1) +
                      'px)'
                  );
                }
              }
            }
          }
        }
      }
      return [...domIssues];
    };

    let staleChecked = false;
    const collectStaleRouteIssues = () => {
      const baseRouteId = ${JSON.stringify(routeId)}.replace(/@.*$/, '');
      const h1 = (document.querySelector('h1')?.innerText || '').trim();
      const asideCards = [...(document.querySelector('aside')?.children || [])];
      const adviceCard = asideCards.find((el) => (el.innerText || '').includes('CONSEJO DE CÁTEDRA'));
      const advice = adviceCard ? adviceCard.innerText.replace(/\\s+/g, ' ').trim() : '';
      const formulaCard = document.querySelector('[data-audit-card="reference-formula"]');
      const formula = formulaCard ? formulaCard.innerText.replace(/\\s+/g, ' ').trim() : '';
      const traps = [...document.querySelectorAll('[data-audit-card="exam-trap"]')]
        .map((el) => (el.innerText || '').replace(/\\s+/g, ' ').trim())
        .join(' || ');
      const qa = [...document.querySelectorAll('[data-audit-card="qa-item"]')]
        .map((el) => (el.innerText || '').replace(/\\s+/g, ' ').trim())
        .join(' || ');

      const stale = [];
      const prev = window.__prevExerciseDomSig;
      if (prev && prev.baseId !== baseRouteId) {
        const checks = [
          ['h1', prev.h1, h1],
          ['Consejo de Cátedra', prev.advice, advice],
          ['Fórmula de Referencia', prev.formula, formula],
          ['Trampas de Examen', prev.traps, traps],
          ['Consultas y Discusión', prev.qa, qa],
        ];
        for (const [label, prevVal, curVal] of checks) {
          if (!curVal || curVal === prevVal) {
            stale.push('estado estancado tras cambio de ejercicio (' + prev.baseId + ' -> ' + baseRouteId + '): ' + label);
          }
        }
      }
      window.__prevExerciseDomSig = { baseId: baseRouteId, h1, advice, formula, traps, qa };
      return stale;
    };

    const canvasUnderscores = new Set();
    const collectIssues = (viewLabel) => {
      const out = [];
      const curCanvases = [...document.querySelectorAll('canvas')].filter((cv) => cv.clientWidth > 100 && cv.clientHeight > 100);
      curCanvases.forEach((cv, idx) => {
        const res = c.analyze(cv);
        if (res.literalUnderscoreTexts && res.literalUnderscoreTexts.length) {
          res.literalUnderscoreTexts.forEach((txt) => canvasUnderscores.add(txt));
        }
        if (res.issues.length) {
          out.push({
            view: viewLabel + (curCanvases.length > 1 ? ' [canvas#' + idx + ']' : ''),
            canvas: cv.clientWidth + 'x' + cv.clientHeight,
            issues: res.issues,
          });
        }
      });
      const domIssues = collectDomCardIssues();
      if (domIssues.length) {
        out.push({
          view: viewLabel + ' [DOM tarjetas]',
          canvas: curCanvases[0] ? curCanvases[0].clientWidth + 'x' + curCanvases[0].clientHeight : '0x0',
          issues: domIssues,
        });
      }
      if (!staleChecked) {
        staleChecked = true;
        const staleIssues = collectStaleRouteIssues();
        if (staleIssues.length) {
          out.push({
            view: viewLabel + ' [DOM transición]',
            canvas: curCanvases[0] ? curCanvases[0].clientWidth + 'x' + curCanvases[0].clientHeight : '0x0',
            issues: staleIssues,
          });
        }
      }
      return out;
    };

    const findings = [];
    let stateCount = 0;

    const runControlsPass = async (prefixLabel) => {
      findings.push(...collectIssues(prefixLabel ? prefixLabel + ' | inicial' : 'inicial'));
      stateCount++;

      if (multiGroups.length >= 2 && multiGroups.reduce((acc, g) => acc * g.length, 1) <= 20) {
        const combos = multiGroups.reduce((acc, g) => acc.flatMap((prev) => g.map((btn) => [...prev, btn])), [[]]);
        for (const combo of combos) {
          for (const btn of combo) {
            if (document.body.contains(btn) && !btn.disabled) btn.click();
          }
          await wait(110);
          const lbl = combo.map((b) => (b.innerText || '').trim().replace(/\\s+/g, ' ')).join(' | ');
          findings.push(...collectIssues(prefixLabel ? prefixLabel + ' | ' + lbl : lbl));
          stateCount++;
        }
      } else {
        const nonToggleBtns = allBtns.filter((b) => !viewToggles.includes(b));
        for (const btn of nonToggleBtns) {
          if (document.body.contains(btn) && !btn.disabled) {
            btn.click();
            await wait(110);
            const lbl = (btn.innerText || '').trim().replace(/\\s+/g, ' ');
            findings.push(...collectIssues(prefixLabel ? prefixLabel + ' | ' + lbl : lbl));
            stateCount++;
          }
        }
      }
    };

    await runControlsPass('');

    // Para toggles de vista única (p.ej. "Ver DCL Desacoplado" <-> "Ver Montaje 1:1"), alternar vista y recorrer todas las figuras/casos
    for (const tBtn of viewToggles) {
      if (document.body.contains(tBtn) && !tBtn.disabled) {
        const beforeText = (tBtn.innerText || '').trim().replace(/\\s+/g, ' ');
        tBtn.click();
        await wait(120);
        const afterText = (tBtn.innerText || '').trim().replace(/\\s+/g, ' ');
        await runControlsPass('tras [' + beforeText + ' -> ' + afterText + ']');
        // Restaurar vista original
        if (document.body.contains(tBtn) && !tBtn.disabled) {
          tBtn.click();
          await wait(80);
        }
      }
    }

    const finalCanvas = [...document.querySelectorAll('canvas')].find((cv) => cv.clientWidth > 100 && cv.clientHeight > 100) || simCanvas;
    return {
      route: ${JSON.stringify(routeId)},
      skippedNoCanvas: false,
      canvas: finalCanvas.clientWidth + 'x' + finalCanvas.clientHeight,
      states: stateCount,
      canvasUnderscores: [...canvasUnderscores],
      issues: findings,
    };
  })()`, 45000);
}

async function main() {
  if (!BROWSER_PATH) {
    throw new Error('No se encontró Chrome ni Edge instalado en Windows para ejecutar la prueba de canvas.');
  }

  const args = process.argv.slice(2);
  const routes = await buildRoutes(args);
  if (routes.length === 0) {
    console.log('TOTAL: 0 rutas coinciden con el filtro (nada para auditar).');
    return;
  }
  const hasExplicitRouteFilter =
    !args.includes('--all') &&
    (args.includes('--unit') ||
      args.includes('--subject') ||
      args.some((a, i) => !a.startsWith('--') && args[i - 1] !== '--report' && args[i - 1] !== '--unit' && args[i - 1] !== '--subject'));
  const noResponsive = args.includes('--no-responsive');
  const wantResponsive =
    !noResponsive &&
    (hasExplicitRouteFilter ||
      args.includes('--responsive') ||
      (Boolean(process.env.npm_config_responsive) && process.env.npm_config_responsive !== 'false'));
  const responsiveRoutes = noResponsive
    ? []
    : wantResponsive
      ? routes
      : routes.filter((r) => ['dinamica-31', 'dinamica-36', 'dinamica-55'].includes(r.id));

  let ownVite = null;
  if (!(await isServerUp(BASE_URL))) {
    ownVite = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--port', String(PORT)], {
      stdio: 'ignore',
    });
    for (let i = 0; i < 60; i++) {
      if (await isServerUp(BASE_URL)) break;
      await wait(250);
    }
    if (!(await isServerUp(BASE_URL))) {
      throw new Error('No respondió Vite en ' + BASE_URL);
    }
  }

  const tmpProfile = fs.mkdtempSync(path.join(os.tmpdir(), 'salva-canvas-test-'));
  const browser = spawn(
    BROWSER_PATH,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-sync',
      BROWSER_PATH.toLowerCase().includes('msedge') ? '--inprivate' : '--incognito',
      '--disable-background-timer-throttling',
      '--disable-backgrounding-occluded-windows',
      '--disable-renderer-backgrounding',
      '--disable-ipc-flooding-protection',
      '--disable-hang-monitor',
      `--remote-debugging-port=${DEBUG_PORT}`,
      '--window-size=1280,900',
      `--user-data-dir=${tmpProfile}`,
      BASE_URL,
    ],
    { stdio: 'ignore' }
  );

  let cdp;
  try {
    const wsUrl = await waitForDebugger(DEBUG_PORT);
    cdp = new CDPClient(wsUrl);
    await cdp.send('Runtime.enable');
    await cdp.send('Page.enable').catch(() => {});

    let appReady = false;
    let sawDep504 = false;
    await cdp.send('Log.enable').catch(() => {});
    const onLog = (ev) => {
      try {
        const m = JSON.parse(ev.data);
        if (m.method === 'Log.entryAdded' && /504|Outdated Optimize Dep/i.test(m.params?.entry?.text || '')) {
          sawDep504 = true;
        }
      } catch {}
    };
    cdp.ws.addEventListener('message', onLog);

    const maxWaitIters = ownVite ? 120 : 40;
    for (let i = 0; i < maxWaitIters; i++) {
      appReady = await cdp.eval(`document.readyState === 'complete' && document.body.innerText.length > 50`);
      if (appReady || sawDep504) break;
      await wait(250);
    }
    cdp.ws.removeEventListener('message', onLog);

    if (!appReady) {
      // Si el servidor externo en BASE_URL tiene deps obsoletas (504 Outdated Optimize Dep), levantar Vite propio limpio
      const fallbackPort = 3100 + (process.pid % 500);
      const fallbackUrl = `http://localhost:${fallbackPort}/`;
      if (!ownVite) {
        ownVite = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--port', String(fallbackPort), '--force'], {
          stdio: 'ignore',
        });
        for (let i = 0; i < 60; i++) {
          if (await isServerUp(fallbackUrl)) break;
          await wait(250);
        }
        if (!(await isServerUp(fallbackUrl))) {
          throw new Error('La app en ' + BASE_URL + ' no montó React y tampoco respondió Vite fallback en ' + fallbackUrl);
        }
        await cdp.send('Page.navigate', { url: fallbackUrl });
        for (let i = 0; i < 120; i++) {
          appReady = await cdp.eval(`document.readyState === 'complete' && document.body.innerText.length > 50`);
          if (appReady) break;
          await wait(250);
        }
      }
      if (!appReady) {
        throw new Error('La app React no se renderizó en el navegador (document.body.innerText vacío).');
      }
    }

    const selfTest = await cdp.eval(`(async () => {
      const c = await import('/scripts/audit/check_canvas.js?t=' + Date.now());
      c.install();
      window.__auditLib = c;
      return c.selfTest();
    })()`);

    console.log('selfTest:', JSON.stringify(selfTest));
    if (!selfTest?.ok) {
      throw new Error('check_canvas.js selfTest falló: ' + JSON.stringify(selfTest));
    }

    if (routes.length === 1) {
      const seedId = routes[0].id === 'dinamica-01' ? 'dinamica-02' : 'dinamica-01';
      const seedHash = `#/fisica1/dinamica-punto/${seedId}`;
      await cdp.eval(`(async () => {
        const wait = (ms) => new Promise((r) => setTimeout(r, ms));
        window.location.hash = ${JSON.stringify(seedHash)};
        for (let i = 0; i < 60; i++) {
          await wait(50);
          if (document.querySelector('h1') && document.querySelector('[data-audit-card="qa-item"]')) break;
        }
        await wait(120);
        const h1 = (document.querySelector('h1')?.innerText || '').trim();
        const asideCards = [...(document.querySelector('aside')?.children || [])];
        const adviceCard = asideCards.find((el) => (el.innerText || '').includes('CONSEJO DE CÁTEDRA'));
        const advice = adviceCard ? adviceCard.innerText.replace(/\\s+/g, ' ').trim() : '';
        const formulaCard = document.querySelector('[data-audit-card="reference-formula"]');
        const formula = formulaCard ? formulaCard.innerText.replace(/\\s+/g, ' ').trim() : '';
        const traps = [...document.querySelectorAll('[data-audit-card="exam-trap"]')]
          .map((el) => (el.innerText || '').replace(/\\s+/g, ' ').trim())
          .join(' || ');
        const qa = [...document.querySelectorAll('[data-audit-card="qa-item"]')]
          .map((el) => (el.innerText || '').replace(/\\s+/g, ' ').trim())
          .join(' || ');
        window.__prevExerciseDomSig = { baseId: ${JSON.stringify(seedId)}, h1, advice, formula, traps, qa };
      })()`);
    }

    const results = [];
    for (const r of routes) {
      let res;
      try {
        res = await auditOneRoute(cdp, r.hash, r.id);
      } catch (err) {
        res = {
          route: r.id,
          skippedNoCanvas: false,
          canvas: 'timeout/error',
          states: 0,
          issues: [{ view: 'error', canvas: 'timeout/error', issues: [err?.message || String(err)] }],
        };
      }
      results.push(res);
      if (res.issues.length) {
        console.log(`[FAIL] ${r.id} (${res.canvas}): ${res.issues.length} estados con hallazgos`);
      }
      if (results.length % 10 === 0 || results.length === routes.length) {
        console.log(`Progreso: ${results.length}/${routes.length} rutas...`);
      }
    }

    const responsiveResults = [];
    for (const item of responsiveRoutes) {
      const id = item.id;
      const hash = item.hash;
      for (const vw of [375, 800, 1400]) {
        await setViewport(cdp, vw, 900);
        for (const dark of [false, true]) {
          await setTheme(cdp, dark);
          let rr;
          try {
            rr = await auditOneRoute(cdp, hash, `${id}@${vw}px-${dark ? 'dark' : 'light'}`);
          } catch (err) {
            rr = {
              route: `${id}@${vw}px-${dark ? 'dark' : 'light'}`,
              skippedNoCanvas: false,
              canvas: 'timeout/error',
              states: 0,
              canvasUnderscores: [],
              issues: [{ view: 'error', canvas: 'timeout/error', issues: [err?.message || String(err)] }],
            };
          }
          responsiveResults.push(rr);
          if (rr.issues.length) {
            console.log(`[RESPONSIVE FAIL] ${rr.route} (${rr.canvas}): ${rr.issues.length} estados`);
          }
        }
      }
    }
    await setTheme(cdp, false);
    await setViewport(cdp, 1280, 900);

    const reportPathIdx = args.indexOf('--report');
    const defaultReportPath = path.join(os.tmpdir(), 'salva_canvas_audit_report.json');
    const outPath = reportPathIdx !== -1 && args[reportPathIdx + 1] ? args[reportPathIdx + 1] : defaultReportPath;

    const underscoreRoutes = [...results, ...responsiveResults]
      .filter((r) => r.canvasUnderscores && r.canvasUnderscores.length > 0)
      .map((r) => ({ route: r.route, canvasUnderscores: r.canvasUnderscores }));

    const summary = {
      timestamp: new Date().toISOString(),
      selfTest,
      totalRoutes: results.length,
      routesWithCanvas: results.filter((r) => !r.skippedNoCanvas).length,
      responsiveChecks: responsiveResults.length,
      flaggedRoutes: results.filter((r) => r.issues.length > 0),
      responsiveFlagged: responsiveResults.filter((r) => r.issues.length > 0),
      underscoreRoutes,
    };

    fs.writeFileSync(outPath, JSON.stringify(summary, null, 2), 'utf8');
    console.log('REPORT:', outPath);
    console.log(
      `TOTAL: ${summary.totalRoutes} rutas, conCanvas=${summary.routesWithCanvas}, responsiveChecks=${summary.responsiveChecks}, flagged=${summary.flaggedRoutes.length}, responsiveFlagged=${summary.responsiveFlagged.length}`
    );

    if (summary.flaggedRoutes.length > 0 || summary.responsiveFlagged.length > 0) {
      process.exitCode = 1;
    }
  } finally {
    if (cdp) cdp.close();
    if (browser.pid) {
      try {
        execFileSync('taskkill', ['/pid', String(browser.pid), '/T', '/F'], { stdio: 'ignore' });
      } catch {
        browser.kill('SIGKILL');
      }
    }
    if (ownVite?.pid) {
      try {
        execFileSync('taskkill', ['/pid', String(ownVite.pid), '/T', '/F'], { stdio: 'ignore' });
      } catch {
        ownVite.kill('SIGKILL');
      }
    }
    await wait(250);
    try {
      fs.rmSync(tmpProfile, { recursive: true, force: true });
    } catch {
      // Ignorar bloqueo temporal en Windows
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
