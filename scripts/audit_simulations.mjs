import fs from 'fs';
import path from 'path';

const SIM_DIR = path.resolve('./src/components/simulations');
const files = fs.readdirSync(SIM_DIR).filter(f => f.endsWith('.tsx') && !f.includes('charts'));

console.log(`Analizando ${files.length} componentes de simulación en src/components/simulations/...\n`);

const results = [];

for (const file of files) {
  const content = fs.readFileSync(path.join(SIM_DIR, file), 'utf-8');
  
  const hasCanvasOrSvg = content.includes('<canvas') || content.includes('<svg');
  const hasPlayPause = /isPlaying|togglePlay|handlePlay|Play|Pause/i.test(content);
  const hasReset = /reset|handleReset|RotateCcw/i.test(content);
  const hasScrubber = /type="range"|slider|scrubber/i.test(content);
  const hasJumpButton = /saltar|salto|jump|vértice|encuentro|impacto|máxima/i.test(content);
  const hasTelemetry = /telemetr|panel|badge|m\/s|km\/h|rad\/s|dioptr|cm|m\b/i.test(content);
  const hasPhysicsMath = /Math\.(sin|cos|tan|asin|acos|atan|sqrt|pow)|1\/2 \* a|v0 \* t/i.test(content);

  results.push({
    file,
    hasCanvasOrSvg,
    hasPlayPause,
    hasReset,
    hasScrubber,
    hasJumpButton,
    hasTelemetry,
    hasPhysicsMath
  });
}

console.log('--- REPORTE DE CARACTERÍSTICAS POR SIMULACIÓN ---');
let missingJump = [];
let missingScrubber = [];
let missingPlay = [];
let missingReset = [];

for (const r of results) {
  const checks = [
    r.hasCanvasOrSvg ? 'Canvas/SVG: ✓' : 'Canvas/SVG: ✗',
    r.hasPlayPause ? 'Play/Pausa: ✓' : 'Play/Pausa: ✗',
    r.hasReset ? 'Reset: ✓' : 'Reset: ✗',
    r.hasScrubber ? 'Scrubber: ✓' : 'Scrubber: ✗',
    r.hasJumpButton ? 'Salto Clave: ✓' : 'Salto Clave: ✗',
    r.hasTelemetry ? 'Telemetría: ✓' : 'Telemetría: ✗',
    r.hasPhysicsMath ? 'Física 1:1: ✓' : 'Física 1:1: ✗'
  ];
  console.log(`${r.file.padEnd(38)} | ${checks.join(' | ')}`);

  if (!r.hasJumpButton) missingJump.push(r.file);
  if (!r.hasScrubber) missingScrubber.push(r.file);
  if (!r.hasPlayPause) missingPlay.push(r.file);
  if (!r.hasReset) missingReset.push(r.file);
}

console.log('\n' + '='.repeat(80));
console.log(`Total componentes analizados: ${results.length}`);
console.log(`Sin Play/Pausa: ${missingPlay.length}`);
console.log(`Sin Reset: ${missingReset.length}`);
console.log(`Sin Scrubber: ${missingScrubber.length}`);
console.log(`Sin Salto Clave: ${missingJump.length} ->`, missingJump);
