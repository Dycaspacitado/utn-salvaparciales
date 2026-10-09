import { createServer } from 'vite';

async function auditCinematica() {
  const server = await createServer({ server: { middlewareMode: true } });
  const { CINEMATICA_EXERCISES } = await server.ssrLoadModule('/src/data/exercises/cinematica.ts');

  console.log('AUDITORÍA DE LOS 32 EJERCICIOS DE CINEMÁTICA DEL PUNTO MATERIAL (UNIDAD 1)\n');

  for (const ex of CINEMATICA_EXERCISES) {
    console.log(`================================================================`);
    console.log(`[Problema ${ex.number}] ${ex.title}`);
    console.log(`Referencia Oficial: ${ex.officialExerciseRef}`);
    console.log(`Fórmula Canónica: ${ex.referenceFormula.title} -> ${ex.referenceFormula.formula}`);
    console.log(`Página: ${ex.referenceFormula.canonPage}`);
    console.log(`Respuesta Final: ${ex.finalAnswer.text}`);
    console.log(`Respuesta KaTeX: ${ex.finalAnswer.katex}`);
    console.log(`Datos Iniciales (${ex.initialData.length}):`);
    for (const d of ex.initialData) {
      console.log(`  - ${d.label} (${d.symbol}): ${d.value} ${d.unit}`);
    }
    console.log(`Trampas de Examen (${ex.examTraps?.length || 0}):`);
    if (ex.examTraps) {
      for (const t of ex.examTraps) {
        console.log(`  * [${t.mistakeType}] ${t.title}`);
      }
    }
    console.log(`Simulación: ${ex.simulation.type}`);
  }

  await server.close();
}

auditCinematica().catch(console.error);
