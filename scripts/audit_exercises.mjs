import { createServer } from 'vite';
import katex from 'katex';

async function runAudit() {
  const server = await createServer({ server: { middlewareMode: true } });
  
  const { OPTICA_EXERCISES } = await server.ssrLoadModule('/src/data/exercises/optica.ts');
  const { CINEMATICA_EXERCISES } = await server.ssrLoadModule('/src/data/exercises/cinematica.ts');
  
  console.log('='.repeat(80));
  console.log('AUDITORÍA MATEMÁTICA Y DE CÁTEDRA - SALVAPARCIALES (REGLA #0 & REGLA #2)');
  console.log('='.repeat(80));
  console.log(`Óptica Geométrica: ${OPTICA_EXERCISES.length} ejercicios.`);
  console.log(`Cinemática del Punto Material: ${CINEMATICA_EXERCISES.length} ejercicios.`);
  console.log(`Total a auditar: ${OPTICA_EXERCISES.length + CINEMATICA_EXERCISES.length} ejercicios.\n`);

  const allExercises = [
    ...OPTICA_EXERCISES.map(e => ({ ...e, unit: 'optica' })),
    ...CINEMATICA_EXERCISES.map(e => ({ ...e, unit: 'cinematica' }))
  ];

  let katexErrors = [];
  let canonErrors = [];
  let consistencyWarnings = [];

  // Helper to extract math expressions from strings
  function extractMath(str) {
    if (!str || typeof str !== 'string') return [];
    const matches = [];
    // Match $$...$$
    const displayRegex = /\$\$([\s\S]*?)\$\$/g;
    let m;
    while ((m = displayRegex.exec(str)) !== null) {
      matches.push({ type: 'display', math: m[1] });
    }
    // Match $...$ (not preceded or followed by $)
    const inlineRegex = /(?<!\$)\$([^\$\n]+?)\$(?!\$)/g;
    while ((m = inlineRegex.exec(str)) !== null) {
      matches.push({ type: 'inline', math: m[1] });
    }
    return matches;
  }

  function testKatex(mathStr, context, displayMode = false) {
    if (!mathStr || typeof mathStr !== 'string') return;
    try {
      katex.renderToString(mathStr, { displayMode, throwOnError: true });
    } catch (err) {
      katexErrors.push({
        context,
        math: mathStr,
        error: err.message
      });
    }
  }

  function checkTextKatex(text, context) {
    if (!text) return;
    const maths = extractMath(text);
    for (const item of maths) {
      testKatex(item.math, `${context} (${item.type})`, item.type === 'display');
    }
  }

  // Audit each exercise
  for (const ex of allExercises) {
    const id = ex.id;
    const prefix = `[${ex.unit.toUpperCase()} #${ex.number} - ${ex.title}]`;

    // 1. Validate Required Fields
    if (!ex.referenceFormula) {
      canonErrors.push(`${prefix}: Falta referenceFormula obligatoria de cátedra.`);
    } else {
      if (!ex.referenceFormula.formula) canonErrors.push(`${prefix}: referenceFormula no tiene campo 'formula'.`);
      if (!ex.referenceFormula.title) canonErrors.push(`${prefix}: referenceFormula no tiene campo 'title'.`);
      if (!ex.referenceFormula.canonPage) canonErrors.push(`${prefix}: referenceFormula no cita número de página de cátedra.`);
      if (!ex.referenceFormula.canonDoc) consistencyWarnings.push(`${prefix}: referenceFormula no especifica canonDoc.`);

      testKatex(ex.referenceFormula.formula, `${prefix} referenceFormula.formula`);
    }

    if (!ex.statement) {
      canonErrors.push(`${prefix}: Falta statement oficial.`);
    } else {
      checkTextKatex(ex.statement, `${prefix} statement`);
    }

    if (!ex.finalAnswer || !ex.finalAnswer.katex) {
      canonErrors.push(`${prefix}: Falta finalAnswer o finalAnswer.katex.`);
    } else {
      testKatex(ex.finalAnswer.katex, `${prefix} finalAnswer.katex`);
      checkTextKatex(ex.finalAnswer.text, `${prefix} finalAnswer.text`);
    }

    // 2. Validate InitialData
    if (!ex.initialData || !Array.isArray(ex.initialData) || ex.initialData.length === 0) {
      canonErrors.push(`${prefix}: Falta initialData array.`);
    } else {
      for (const d of ex.initialData) {
        testKatex(d.symbol, `${prefix} initialData.symbol (${d.label})`);
        if (d.value) checkTextKatex(d.value, `${prefix} initialData.value (${d.label})`);
        if (d.whyThisData) checkTextKatex(d.whyThisData, `${prefix} initialData.whyThisData (${d.label})`);
      }
    }

    // 3. Validate Sections and Steps
    const sections = ex.sections || [];
    if (sections.length === 0 && (!ex.steps || ex.steps.length === 0)) {
      canonErrors.push(`${prefix}: No tiene neither sections ni steps.`);
    }

    for (const sec of sections) {
      if (sec.questionPrompt) checkTextKatex(sec.questionPrompt, `${prefix} sec[${sec.letter}].questionPrompt`);
      for (const step of (sec.steps || [])) {
        const stepCtx = `${prefix} sec[${sec.letter}] step[${step.stepNumber}]`;
        if (step.formulaKatex) testKatex(step.formulaKatex, `${stepCtx} formulaKatex`, true);
        if (step.substitutionKatex) testKatex(step.substitutionKatex, `${stepCtx} substitutionKatex`, true);
        if (step.resultKatex) testKatex(step.resultKatex, `${stepCtx} resultKatex`, true);
        if (step.explanation) checkTextKatex(step.explanation, `${stepCtx} explanation`);
        if (step.keyTakeaway) checkTextKatex(step.keyTakeaway, `${stepCtx} keyTakeaway`);
        if (step.didacticNotes) {
          for (const note of step.didacticNotes) {
            checkTextKatex(note, `${stepCtx} didacticNote`);
          }
        }
      }
    }

    if (ex.steps) {
      for (const step of ex.steps) {
        const stepCtx = `${prefix} top-level step[${step.stepNumber}]`;
        if (step.formulaKatex) testKatex(step.formulaKatex, `${stepCtx} formulaKatex`, true);
        if (step.substitutionKatex) testKatex(step.substitutionKatex, `${stepCtx} substitutionKatex`, true);
        if (step.resultKatex) testKatex(step.resultKatex, `${stepCtx} resultKatex`, true);
        if (step.explanation) checkTextKatex(step.explanation, `${stepCtx} explanation`);
        if (step.keyTakeaway) checkTextKatex(step.keyTakeaway, `${stepCtx} keyTakeaway`);
      }
    }

    // 4. Validate Glossary
    if (ex.glossary) {
      for (const g of ex.glossary) {
        testKatex(g.symbol, `${prefix} glossary.symbol (${g.name})`);
        if (g.description) checkTextKatex(g.description, `${prefix} glossary.desc (${g.name})`);
        if (g.value) checkTextKatex(g.value, `${prefix} glossary.value (${g.name})`);
      }
    }

    // 5. Validate ExamTraps
    if (ex.examTraps) {
      for (const trap of ex.examTraps) {
        checkTextKatex(trap.title, `${prefix} examTrap.title`);
        checkTextKatex(trap.explanation, `${prefix} examTrap.explanation`);
      }
    }

    // 6. Validate CatedraAdvice
    const advice = ex.cátedraAdvice || ex.catedraAdvice;
    if (advice) {
      checkTextKatex(advice.text, `${prefix} catedraAdvice.text`);
    }

    // 7. Validate Q&A
    if (ex.qaDiscussion) {
      for (const qa of ex.qaDiscussion) {
        checkTextKatex(qa.question, `${prefix} qa.question`);
        for (const ans of (qa.answers || [])) {
          checkTextKatex(ans.text, `${prefix} qa.answer`);
        }
      }
    }

    // 8. Validate Simulation Config
    if (!ex.simulation) {
      canonErrors.push(`${prefix}: Falta simulación en el ejercicio.`);
    } else {
      if (!ex.simulation.type) {
        canonErrors.push(`${prefix}: La configuración de simulación no tiene propiedad 'type'.`);
      }
    }
  }

  console.log(`Auditoría de sintaxis KaTeX: ${katexErrors.length} errores encontrados.`);
  if (katexErrors.length > 0) {
    console.error('\n--- DETALLE DE ERRORES KATEX ---');
    katexErrors.forEach((err, i) => {
      console.error(`[${i + 1}] Contexto: ${err.context}`);
      console.error(`    Fórmula: ${err.math}`);
      console.error(`    Error: ${err.error}\n`);
    });
  }

  console.log(`Auditoría de Canon y Campos Obligatorios: ${canonErrors.length} errores encontrados.`);
  if (canonErrors.length > 0) {
    console.error('\n--- DETALLE DE ERRORES DE CANON ---');
    canonErrors.forEach((err, i) => {
      console.error(`[${i + 1}] ${err}`);
    });
  }

  if (consistencyWarnings.length > 0) {
    console.log(`\nAdvertencias de consistencia: ${consistencyWarnings.length}`);
    consistencyWarnings.slice(0, 10).forEach(w => console.log(' - ' + w));
  }

  await server.close();
}

runAudit().catch(console.error);
