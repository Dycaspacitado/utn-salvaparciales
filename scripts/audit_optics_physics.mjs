import { createServer } from 'vite';

async function auditOptics() {
  const server = await createServer({ server: { middlewareMode: true } });
  const { OPTICA_EXERCISES } = await server.ssrLoadModule('/src/data/exercises/optica.ts');

  console.log('AUDITORÍA DE LOS 16 EJERCICIOS DE ÓPTICA GEOMÉTRICA (UNIDAD 0)\n');

  for (const ex of OPTICA_EXERCISES) {
    console.log(`================================================================`);
    console.log(`[Problema ${ex.number}] ${ex.title}`);
    console.log(`Referencia Oficial: ${ex.officialExerciseRef}`);
    console.log(`Fórmula Canónica: ${ex.referenceFormula.title} -> ${ex.referenceFormula.formula}`);
    console.log(`Página: ${ex.referenceFormula.canonPage}`);
    console.log(`Respuesta Final: ${ex.finalAnswer.text}`);
    console.log(`Respuesta KaTeX: ${ex.finalAnswer.katex}`);
    console.log(`Datos Iniciales:`);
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

auditOptics().catch(console.error);
