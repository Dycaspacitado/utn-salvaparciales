import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';

const BROWSER_CANDIDATES = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
];
const BROWSER_PATH = BROWSER_CANDIDATES.find((p) => fs.existsSync(p));
const PORT = 3000;
const BASE_URL = `http://localhost:${PORT}/`;
const DEBUG_PORT = 9231;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function buildRoutes(filterArgs) {
  const all = [];
  for (let i = 1; i <= 79; i++) {
    const id = `dinamica-${String(i).padStart(2, '0')}`;
    all.push({ id, hash: `#/fisica1/dinamica-punto/${id}` });
  }
  for (let i = 1; i <= 16; i++) {
    const id = `optica-${String(i).padStart(2, '0')}`;
    all.push({ id, hash: `#/fisica1/optica/${id}` });
  }
  for (let i = 1; i <= 31; i++) {
    const id = `cinematica-${String(i).padStart(2, '0')}`;
    all.push({ id, hash: `#/fisica1/cinematica/${id}` });
  }
  const cleanArgs = [];
  for (let i = 0; i < filterArgs.length; i++) {
    if (filterArgs[i] === '--report') {
      i++;
      continue;
    }
    if (!filterArgs[i].startsWith('--')) cleanArgs.push(filterArgs[i]);
  }
  if (!cleanArgs.length || filterArgs.includes('--all')) return all;
  return all.filter((r) => cleanArgs.includes(r.id));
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
        const page = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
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

    window.location.hash = '#/';
    await wait(50);
    window.location.hash = ${JSON.stringify(routeHash)};
    let canvases = [];
    for (let i = 0; i < 60; i++) {
      await wait(45);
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

    const collectIssues = (viewLabel) => {
      const out = [];
      const curCanvases = [...document.querySelectorAll('canvas')].filter((cv) => cv.clientWidth > 100 && cv.clientHeight > 100);
      curCanvases.forEach((cv, idx) => {
        const res = c.analyze(cv);
        if (res.issues.length) {
          out.push({
            view: viewLabel + (curCanvases.length > 1 ? ' [canvas#' + idx + ']' : ''),
            canvas: cv.clientWidth + 'x' + cv.clientHeight,
            issues: res.issues,
          });
        }
      });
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
      issues: findings,
    };
  })()`);
}

async function main() {
  if (!BROWSER_PATH) {
    throw new Error('No se encontró Chrome ni Edge instalado en Windows para ejecutar la prueba de canvas.');
  }

  const args = process.argv.slice(2);
  const routes = buildRoutes(args);
  const wantResponsive =
    args.includes('--responsive') ||
    (Boolean(process.env.npm_config_responsive) && process.env.npm_config_responsive !== 'false');
  const responsiveRoutes = wantResponsive
    ? routes
    : routes.filter((r) => ['dinamica-31', 'dinamica-36', 'dinamica-55'].includes(r.id));

  let ownVite = null;
  if (!(await isServerUp(BASE_URL))) {
    ownVite = spawn('npx', ['vite', '--port', String(PORT)], {
      shell: true,
      stdio: 'ignore',
    });
    for (let i = 0; i < 40; i++) {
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

    for (let i = 0; i < 40; i++) {
      const ready = await cdp.eval(`document.readyState === 'complete' && document.body.innerText.length > 50`);
      if (ready) break;
      await wait(250);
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
          const rr = await auditOneRoute(cdp, hash, `${id}@${vw}px-${dark ? 'dark' : 'light'}`);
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

    const summary = {
      timestamp: new Date().toISOString(),
      selfTest,
      totalRoutes: results.length,
      routesWithCanvas: results.filter((r) => !r.skippedNoCanvas).length,
      flaggedRoutes: results.filter((r) => r.issues.length > 0),
      responsiveFlagged: responsiveResults.filter((r) => r.issues.length > 0),
    };

    fs.writeFileSync(outPath, JSON.stringify(summary, null, 2), 'utf8');
    console.log('REPORT:', outPath);
    console.log(
      `TOTAL: ${summary.totalRoutes} rutas, conCanvas=${summary.routesWithCanvas}, flagged=${summary.flaggedRoutes.length}, responsiveFlagged=${summary.responsiveFlagged.length}`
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
