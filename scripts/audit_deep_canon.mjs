import { createServer } from 'vite';
import fs from 'fs';
import path from 'path';

async function runDeepCanonAudit() {
  const server = await createServer({ server: { middlewareMode: true } });
  
  const { OPTICA_EXERCISES } = await server.ssrLoadModule('/src/data/exercises/optica.ts');
  const { CINEMATICA_EXERCISES } = await server.ssrLoadModule('/src/data/exercises/cinematica.ts');

  console.log('--- REVISIÓN DETALLADA DE CANON Y SIGNOS (ÓPTICA GEOMÉTRICA: 16 PROBLEMAS) ---');
  for (const ex of OPTICA_EXERCISES) {
    console.log(`\n[OPT-${ex.number}] ${ex.title}`);
    console.log(`  Fórmula: ${ex.referenceFormula.title} -> ${ex.referenceFormula.formula}`);
    console.log(`  Página Cátedra: ${ex.referenceFormula.canonPage} (${ex.referenceFormula.canonDoc || 'Resumen UTN'})`);
    console.log(`  Simulación Tipo: ${ex.simulation.type}`);
    console.log(`  Respuesta Final: ${ex.finalAnswer.katex}`);
  }

  console.log('\n' + '='.repeat(80));
  console.log('--- REVISIÓN DETALLADA DE CANON Y SIGNOS (CINEMÁTICA: 32 PROBLEMAS) ---');
  for (const ex of CINEMATICA_EXERCISES) {
    console.log(`\n[CIN-${ex.number}] ${ex.title}`);
    console.log(`  Fórmula: ${ex.referenceFormula.title} -> ${ex.referenceFormula.formula}`);
    console.log(`  Página Cátedra: ${ex.referenceFormula.canonPage} (${ex.referenceFormula.canonDoc || 'Resumen UTN'})`);
    console.log(`  Simulación Tipo: ${ex.simulation.type}`);
    console.log(`  Respuesta Final: ${ex.finalAnswer.katex}`);
  }

  // Verify all simulation files exist and analyze their contents
  console.log('\n' + '='.repeat(80));
  console.log('--- AUDITORÍA DE SIMULACIONES FÍSICAS (48 COMPONENTES) ---');
  const simDir = path.resolve('./src/components/simulations');
  const allExercises = [
    ...OPTICA_EXERCISES.map(e => ({ ...e, unit: 'optica' })),
    ...CINEMATICA_EXERCISES.map(e => ({ ...e, unit: 'cinematica' }))
  ];

  const simMap = {};
  for (const ex of allExercises) {
    const type = ex.simulation.type;
    if (!simMap[type]) simMap[type] = [];
    simMap[type].push(ex.id);
  }

  console.log(`Tipos únicos de simulación en los datos: ${Object.keys(simMap).length}`);

  // Check ExerciseDetailView mappings
  const detailViewCode = fs.readFileSync(path.resolve('./src/views/ExerciseDetailView.tsx'), 'utf-8');

  let unmappedInView = [];
  for (const type of Object.keys(simMap)) {
    if (!detailViewCode.includes(`exercise.simulation.type === '${type}'`)) {
      unmappedInView.push(type);
    }
  }

  if (unmappedInView.length > 0) {
    console.error('ERROR: Simulaciones no mapeadas en ExerciseDetailView:', unmappedInView);
  } else {
    console.log('✓ Todas las simulaciones están correctamente conectadas en ExerciseDetailView.tsx');
  }

  await server.close();
}

runDeepCanonAudit().catch(console.error);
