import { createServer } from 'vite';
import katex from 'katex';

async function runAudit() {
  const server = await createServer({
    server: { middlewareMode: true, hmr: false, ws: false },
    optimizeDeps: { noDiscovery: true },
    appType: 'custom',
    logLevel: 'silent',
  });
  
  const { KATEX_MACROS } = await server.ssrLoadModule('/src/constants/katexMacros.ts');
  const { splitLinearMathLines } = await server.ssrLoadModule('/src/utils/splitEquations.ts');
  const { OPTICA_EXERCISES } = await server.ssrLoadModule('/src/data/exercises/optica.ts');
  const { CINEMATICA_EXERCISES } = await server.ssrLoadModule('/src/data/exercises/cinematica.ts');
  const { DINAMICA_EXERCISES } = await server.ssrLoadModule('/src/data/exercises/dinamica.ts');
  const { CINEMATICA_RIGIDO_EXERCISES } = await server.ssrLoadModule('/src/data/exercises/cinematica_rigido.ts');
  const { DINAMICA_RIGIDO_1_EXERCISES } = await server.ssrLoadModule('/src/data/exercises/dinamica_rigido_1.ts');
  const { DINAMICA_RIGIDO_2_EXERCISES } = await server.ssrLoadModule('/src/data/exercises/dinamica_rigido_2.ts');
  const { MOA_EXERCISES } = await server.ssrLoadModule('/src/data/exercises/moa.ts');
  const { FLUIDOS_EXERCISES } = await server.ssrLoadModule('/src/data/exercises/fluidos.ts');
  const { AM1_ALL_EXERCISES } = await server.ssrLoadModule('/src/data/exercises/am1/index.ts');
  
  console.log('='.repeat(80));
  console.log('AUDITORÍA MATEMÁTICA Y DE CÁTEDRA - SALVAPARCIALES (REGLA #0 & REGLA #2)');
  console.log('='.repeat(80));
  console.log(`Óptica Geométrica: ${OPTICA_EXERCISES.length} ejercicios.`);
  console.log(`Cinemática del Punto Material: ${CINEMATICA_EXERCISES.length} ejercicios.`);
  console.log(`Dinámica del Punto Material: ${DINAMICA_EXERCISES.length} ejercicios.`);
  console.log(`Cinemática del Cuerpo Rígido: ${CINEMATICA_RIGIDO_EXERCISES.length} ejercicios.`);
  console.log(`Dinámica del Cuerpo Rígido I: ${DINAMICA_RIGIDO_1_EXERCISES.length} ejercicios.`);
  console.log(`Dinámica del Cuerpo Rígido II: ${DINAMICA_RIGIDO_2_EXERCISES.length} ejercicios.`);
  console.log(`Movimiento Oscilatorio Armónico (MOA): ${MOA_EXERCISES.length} ejercicios.`);
  console.log(`Fluidos (Hidrostática e Hidrodinámica): ${FLUIDOS_EXERCISES.length} ejercicios.`);
  console.log(`Análisis Matemático I (AM1): ${AM1_ALL_EXERCISES.length} ejercicios.`);
  const totalExercises =
    OPTICA_EXERCISES.length +
    CINEMATICA_EXERCISES.length +
    DINAMICA_EXERCISES.length +
    CINEMATICA_RIGIDO_EXERCISES.length +
    DINAMICA_RIGIDO_1_EXERCISES.length +
    DINAMICA_RIGIDO_2_EXERCISES.length +
    MOA_EXERCISES.length +
    FLUIDOS_EXERCISES.length +
    AM1_ALL_EXERCISES.length;
  console.log(`Total a auditar: ${totalExercises} ejercicios.\n`);

  const allExercises = [
    ...OPTICA_EXERCISES.map(e => ({ ...e, unit: 'optica' })),
    ...CINEMATICA_EXERCISES.map(e => ({ ...e, unit: 'cinematica' })),
    ...DINAMICA_EXERCISES.map(e => ({ ...e, unit: 'dinamica-punto' })),
    ...CINEMATICA_RIGIDO_EXERCISES.map(e => ({ ...e, unit: 'cinematica-rigido' })),
    ...DINAMICA_RIGIDO_1_EXERCISES.map(e => ({ ...e, unit: 'dinamica-rigido-1' })),
    ...DINAMICA_RIGIDO_2_EXERCISES.map(e => ({ ...e, unit: 'dinamica-rigido-2' })),
    ...MOA_EXERCISES.map(e => ({ ...e, unit: 'moa' })),
    ...FLUIDOS_EXERCISES.map(e => ({ ...e, unit: 'fluidos' })),
    ...AM1_ALL_EXERCISES.map(e => ({ ...e, unit: e.unitId })),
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
      katex.renderToString(mathStr, { displayMode, throwOnError: true, trust: true, macros: KATEX_MACROS });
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
    if (sections.length === 0 && (!ex.steps || ex.steps.length === 0) && !ex.linearResolution) {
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
        if (step.hypotheses) {
          for (const hyp of step.hypotheses) {
            if (hyp.conditionKatex) testKatex(hyp.conditionKatex, `${stepCtx} hypothesis.conditionKatex`);
            if (hyp.label) checkTextKatex(hyp.label, `${stepCtx} hypothesis.label`);
            if (hyp.justification) checkTextKatex(hyp.justification, `${stepCtx} hypothesis.justification`);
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
      } else if (ex.simulation.type === 'am1-math-lab') {
        const sim = ex.simulation;
        const xr = sim.xRange;
        const yr = sim.yRange;
        if (!Array.isArray(xr) || xr.length !== 2 || !Number.isFinite(xr[0]) || !Number.isFinite(xr[1]) || !(xr[0] < xr[1])) {
          canonErrors.push(`${prefix} (${id}): am1-math-lab xRange inválido (${JSON.stringify(xr)}).`);
        }
        if (!Array.isArray(yr) || yr.length !== 2 || !Number.isFinite(yr[0]) || !Number.isFinite(yr[1]) || !(yr[0] < yr[1])) {
          canonErrors.push(`${prefix} (${id}): am1-math-lab yRange inválido (${JSON.stringify(yr)}).`);
        }

        // Verificar que ninguna expresión JS de am1-math-lab use '^' (bitwise XOR) en vez de '**' o 'pow()'
        const exprEntries = [];
        for (const [ci, c] of (sim.curves || []).entries()) {
          if (typeof c?.expr === 'string') exprEntries.push([`curves[${ci}].expr`, c.expr]);
        }
        if (sim.shadedRegion) {
          if (typeof sim.shadedRegion.upperExpr === 'string') exprEntries.push(['shadedRegion.upperExpr', sim.shadedRegion.upperExpr]);
          if (typeof sim.shadedRegion.lowerExpr === 'string') exprEntries.push(['shadedRegion.lowerExpr', sim.shadedRegion.lowerExpr]);
        }
        if (typeof sim.limitConfig?.expr === 'string') exprEntries.push(['limitConfig.expr', sim.limitConfig.expr]);
        if (typeof sim.derivativeConfig?.expr === 'string') exprEntries.push(['derivativeConfig.expr', sim.derivativeConfig.expr]);
        if (sim.taylorConfig) {
          if (typeof sim.taylorConfig.targetExpr === 'string') exprEntries.push(['taylorConfig.targetExpr', sim.taylorConfig.targetExpr]);
          if (typeof sim.taylorConfig.baseExpr === 'string') exprEntries.push(['taylorConfig.baseExpr', sim.taylorConfig.baseExpr]);
          for (const [pi, p] of (sim.taylorConfig.polyExprs || []).entries()) {
            if (typeof p?.expr === 'string') exprEntries.push([`taylorConfig.polyExprs[${pi}].expr`, p.expr]);
          }
          for (const [ti, te] of (sim.taylorConfig.termsExprs || sim.taylorConfig.termExprs || []).entries()) {
            if (typeof te === 'string') exprEntries.push([`taylorConfig.termsExprs[${ti}]`, te]);
          }
        }
        if (sim.parametricConfig) {
          if (typeof sim.parametricConfig.xExpr === 'string') exprEntries.push(['parametricConfig.xExpr', sim.parametricConfig.xExpr]);
          if (typeof sim.parametricConfig.yExpr === 'string') exprEntries.push(['parametricConfig.yExpr', sim.parametricConfig.yExpr]);
          if (typeof sim.parametricConfig.rExpr === 'string') exprEntries.push(['parametricConfig.rExpr', sim.parametricConfig.rExpr]);
        }
        if (sim.sequenceSeriesConfig) {
          if (typeof sim.sequenceSeriesConfig.termExpr === 'string') exprEntries.push(['sequenceSeriesConfig.termExpr', sim.sequenceSeriesConfig.termExpr]);
          if (typeof sim.sequenceSeriesConfig.partialSumExpr === 'string') exprEntries.push(['sequenceSeriesConfig.partialSumExpr', sim.sequenceSeriesConfig.partialSumExpr]);
          if (typeof sim.sequenceSeriesConfig.sumExpr === 'string') exprEntries.push(['sequenceSeriesConfig.sumExpr', sim.sequenceSeriesConfig.sumExpr]);
        }
        for (const [efield, evalStr] of exprEntries) {
          if (evalStr.includes('^')) {
            canonErrors.push(`${prefix} (${id}) simulation.${efield}: Uso de '^' (XOR bitwise en JS) en '${evalStr}' — usar '**' o 'pow(...)'.`);
          }
        }
      }
    }

    // 8b. Validate Strategy (Plan de Ataque)
    if (!ex.strategy) {
      canonErrors.push(`${prefix} (${id}): Falta objeto obligatorio 'strategy'.`);
    } else {
      for (const sf of ['phenomenon', 'referenceSystem', 'roadmap']) {
        const sval = ex.strategy[sf];
        if (typeof sval !== 'string' || !sval.trim()) {
          canonErrors.push(`${prefix} (${id}): Falta strategy.${sf} no vacío.`);
        } else {
          checkTextKatex(sval, `${prefix} strategy.${sf}`);
        }
      }
    }

    // 9. Regla #0 — Canon estricto de simbología y fórmulas del Resumen UTN FRBA
    const textEntries = [];
    const pushStr = (field, val) => {
      if (typeof val === 'string' && val.trim()) textEntries.push({ field, val });
    };
    pushStr('statement', ex.statement);
    if (ex.referenceFormula) {
      pushStr('referenceFormula.title', ex.referenceFormula.title);
      pushStr('referenceFormula.formula', ex.referenceFormula.formula);
      pushStr('referenceFormula.canonPage', ex.referenceFormula.canonPage);
    }
    if (ex.finalAnswer) {
      pushStr('finalAnswer.text', ex.finalAnswer.text);
      pushStr('finalAnswer.katex', ex.finalAnswer.katex);
    }
    for (const d of (ex.initialData || [])) {
      pushStr(`initialData[${d.label}].symbol`, d.symbol);
      pushStr(`initialData[${d.label}].value`, d.value);
      pushStr(`initialData[${d.label}].whyThisData`, d.whyThisData);
    }
    for (const sec of sections) {
      pushStr(`sec[${sec.letter}].questionPrompt`, sec.questionPrompt);
      for (const st of (sec.steps || [])) {
        const sp = `sec[${sec.letter}].step[${st.stepNumber}]`;
        pushStr(`${sp}.title`, st.title);
        pushStr(`${sp}.explanation`, st.explanation);
        pushStr(`${sp}.formulaKatex`, st.formulaKatex);
        pushStr(`${sp}.substitutionKatex`, st.substitutionKatex);
        pushStr(`${sp}.resultKatex`, st.resultKatex);
        pushStr(`${sp}.keyTakeaway`, st.keyTakeaway);
        for (const note of (st.didacticNotes || [])) pushStr(`${sp}.didacticNote`, note);
        for (const hyp of (st.hypotheses || [])) {
          pushStr(`${sp}.hyp.label`, hyp.label);
          pushStr(`${sp}.hyp.justification`, hyp.justification);
          pushStr(`${sp}.hyp.conditionKatex`, hyp.conditionKatex);
        }
      }
    }
    for (const st of (ex.steps || [])) {
      const sp = `step[${st.stepNumber}]`;
      pushStr(`${sp}.title`, st.title);
      pushStr(`${sp}.explanation`, st.explanation);
      pushStr(`${sp}.formulaKatex`, st.formulaKatex);
      pushStr(`${sp}.substitutionKatex`, st.substitutionKatex);
      pushStr(`${sp}.resultKatex`, st.resultKatex);
      pushStr(`${sp}.keyTakeaway`, st.keyTakeaway);
      for (const note of (st.didacticNotes || [])) pushStr(`${sp}.didacticNote`, note);
    }
    for (const g of (ex.glossary || [])) {
      pushStr(`glossary[${g.name}].symbol`, g.symbol);
      pushStr(`glossary[${g.name}].description`, g.description);
      pushStr(`glossary[${g.name}].value`, g.value);
    }
    for (const tr of (ex.examTraps || [])) {
      pushStr('examTrap.title', tr.title);
      pushStr('examTrap.explanation', tr.explanation);
    }
    if (advice) pushStr('catedraAdvice.text', advice.text);
    for (const qa of (ex.qaDiscussion || [])) {
      pushStr('qa.question', qa.question);
      for (const ans of (qa.answers || [])) pushStr('qa.answer', ans.text);
    }
    if (ex.strategy) {
      pushStr('strategy.phenomenon', ex.strategy.phenomenon);
      pushStr('strategy.referenceSystem', ex.strategy.referenceSystem);
      pushStr('strategy.roadmap', ex.strategy.roadmap);
    }

    if (ex.linearResolution) {
      const lr = ex.linearResolution;
      if (lr.subtitle) {
        checkTextKatex(lr.subtitle, `${prefix} linear.subtitle`);
        pushStr('linear.subtitle', lr.subtitle);
      }
      for (const [lIdx, leg] of (lr.overviewLegend || []).entries()) {
        if (leg?.label) {
          checkTextKatex(leg.label, `${prefix} linear.overviewLegend[${lIdx}].label`);
          pushStr(`linear.overviewLegend[${lIdx}].label`, leg.label);
        }
      }
      if (!Array.isArray(lr.incisos) || lr.incisos.length < 1) {
        canonErrors.push(`${prefix} (${id}): linearResolution debe tener incisos.length >= 1.`);
      } else {
        for (const [iIdx, inc] of lr.incisos.entries()) {
          const ip = `linear.inciso[${inc.letter || iIdx}]`;
          if (inc.title) {
            checkTextKatex(inc.title, `${prefix} ${ip}.title`);
            pushStr(`${ip}.title`, inc.title);
          }
          if (inc.statementPrompt) {
            checkTextKatex(inc.statementPrompt, `${prefix} ${ip}.statementPrompt`);
            pushStr(`${ip}.statementPrompt`, inc.statementPrompt);
          }
          if (!Array.isArray(inc.colorLegend) || inc.colorLegend.length < 1) {
            canonErrors.push(`${prefix} (${id}) ${ip}: colorLegend debe tener al menos 1 ítem.`);
          } else {
            for (const [lIdx, leg] of inc.colorLegend.entries()) {
              if (leg?.label) {
                checkTextKatex(leg.label, `${prefix} ${ip}.colorLegend[${lIdx}].label`);
                pushStr(`${ip}.colorLegend[${lIdx}].label`, leg.label);
              }
            }
          }
          if (!Array.isArray(inc.steps) || inc.steps.length < 1 || inc.steps[0]?.stepNumber !== 0) {
            canonErrors.push(`${prefix} (${id}) ${ip}: el primer paso debe tener stepNumber === 0.`);
          }
          for (const [sIdx, st] of (inc.steps || []).entries()) {
            const sp = `${ip}.step[${st.stepNumber ?? sIdx}]`;
            if (st.title) {
              checkTextKatex(st.title, `${prefix} ${sp}.title`);
              pushStr(`${sp}.title`, st.title);
            }
            for (const [bIdx, blk] of (st.blocks || []).entries()) {
              if (!blk || !blk.kind) continue;
              const bp = `${sp}.block[${bIdx}].${blk.kind}`;
              if (blk.kind === 'prose') {
                checkTextKatex(blk.text, `${prefix} ${bp}`);
                pushStr(bp, blk.text);
                if (/\b(?:sumamos|restamos|multiplicamos|dividimos)\b[^.\n]*\b(?:ambos\s+(?:miembros|lados)|los\s+dos\s+lados)\b/i.test(blk.text)) {
                  const subsequentMaths = (st.blocks || [])
                    .slice(bIdx + 1)
                    .filter((nb) => nb && nb.kind === 'math' && nb.katex);
                  if (subsequentMaths.length === 0) {
                    canonErrors.push(`${prefix} (${id}) ${bp}: Anuncia operación en ambos miembros pero no sigue ningún bloque math (álgebra explícita).`);
                  } else {
                    const joinedMath = subsequentMaths.map((nb) => nb.katex).join('\n');
                    if (!/\\cancel\b/.test(joinedMath) && !/[+\-]|\\cdot|\\frac/.test(joinedMath)) {
                      canonErrors.push(`${prefix} (${id}) ${bp}: Anuncia operación en ambos miembros pero falta la operación explícita (+, -, \\cdot, \\frac o \\cancel) en el bloque math.`);
                    }
                    if (/\bcancel|\btach/i.test(blk.text) && !/\\cancel\b/.test(joinedMath)) {
                      canonErrors.push(`${prefix} (${id}) ${bp}: Menciona cancelar/tachar pero falta \\cancel{...} en el bloque math siguiente.`);
                    }
                  }
                }
              } else if (blk.kind === 'math') {
                testKatex(blk.katex, `${prefix} ${bp}.katex`, true);
                for (const [lnIdx, ln] of splitLinearMathLines(blk.katex).entries()) {
                  testKatex(ln, `${prefix} ${bp}.katex.split[${lnIdx}]`, true);
                }
                pushStr(`${bp}.katex`, blk.katex);
              } else if (blk.kind === 'planList') {
                if (blk.intro) {
                  checkTextKatex(blk.intro, `${prefix} ${bp}.intro`);
                  pushStr(`${bp}.intro`, blk.intro);
                }
                for (const [itIdx, item] of (blk.items || []).entries()) {
                  checkTextKatex(item, `${prefix} ${bp}.item[${itIdx}]`);
                  pushStr(`${bp}.item[${itIdx}]`, item);
                }
              } else if (blk.kind === 'subhead') {
                checkTextKatex(blk.title, `${prefix} ${bp}.title`);
                pushStr(`${bp}.title`, blk.title);
              } else if (blk.kind === 'bullets') {
                for (const [itIdx, item] of (blk.items || []).entries()) {
                  checkTextKatex(item, `${prefix} ${bp}.item[${itIdx}]`);
                  pushStr(`${bp}.item[${itIdx}]`, item);
                }
              } else if (blk.kind === 'callout') {
                if (blk.title) {
                  checkTextKatex(blk.title, `${prefix} ${bp}.title`);
                  pushStr(`${bp}.title`, blk.title);
                }
                if (blk.text) {
                  checkTextKatex(blk.text, `${prefix} ${bp}.text`);
                  pushStr(`${bp}.text`, blk.text);
                }
                for (const [itIdx, item] of (blk.items || []).entries()) {
                  checkTextKatex(item, `${prefix} ${bp}.item[${itIdx}]`);
                  pushStr(`${bp}.item[${itIdx}]`, item);
                }
                if (blk.katex) {
                  testKatex(blk.katex, `${prefix} ${bp}.katex`, true);
                  for (const [lnIdx, ln] of splitLinearMathLines(blk.katex).entries()) {
                    testKatex(ln, `${prefix} ${bp}.katex.split[${lnIdx}]`, true);
                  }
                  pushStr(`${bp}.katex`, blk.katex);
                }
              } else if (blk.kind === 'hypotheses') {
                if (blk.theoremName) {
                  checkTextKatex(blk.theoremName, `${prefix} ${bp}.theoremName`);
                  pushStr(`${bp}.theoremName`, blk.theoremName);
                }
                for (const [hIdx, hyp] of (blk.items || []).entries()) {
                  if (hyp.conditionKatex) {
                    testKatex(hyp.conditionKatex, `${prefix} ${bp}.hyp[${hIdx}].conditionKatex`);
                    pushStr(`${bp}.hyp[${hIdx}].conditionKatex`, hyp.conditionKatex);
                  }
                  if (hyp.label) {
                    checkTextKatex(hyp.label, `${prefix} ${bp}.hyp[${hIdx}].label`);
                    pushStr(`${bp}.hyp[${hIdx}].label`, hyp.label);
                  }
                  if (hyp.justification) {
                    checkTextKatex(hyp.justification, `${prefix} ${bp}.hyp[${hIdx}].justification`);
                    pushStr(`${bp}.hyp[${hIdx}].justification`, hyp.justification);
                  }
                }
              } else if (blk.kind === 'verdictPill') {
                checkTextKatex(blk.text, `${prefix} ${bp}.text`);
                pushStr(`${bp}.text`, blk.text);
              }
            }
          }
          if (!inc.finalAnswer || !Array.isArray(inc.finalAnswer.lines) || inc.finalAnswer.lines.length < 1) {
            canonErrors.push(`${prefix} (${id}) ${ip}: finalAnswer.lines debe tener al menos 1 línea.`);
          } else {
            if (inc.finalAnswer.title) {
              checkTextKatex(inc.finalAnswer.title, `${prefix} ${ip}.finalAnswer.title`);
              pushStr(`${ip}.finalAnswer.title`, inc.finalAnswer.title);
            }
            for (const [lIdx, line] of inc.finalAnswer.lines.entries()) {
              if (line?.text) {
                checkTextKatex(line.text, `${prefix} ${ip}.finalAnswer.line[${lIdx}]`);
                pushStr(`${ip}.finalAnswer.line[${lIdx}]`, line.text);
              }
            }
          }
        }
      }
      if (lr.globalFinalAnswer) {
        if (lr.globalFinalAnswer.title) {
          checkTextKatex(lr.globalFinalAnswer.title, `${prefix} linear.globalFinalAnswer.title`);
          pushStr('linear.globalFinalAnswer.title', lr.globalFinalAnswer.title);
        }
        for (const [lIdx, line] of (lr.globalFinalAnswer.lines || []).entries()) {
          if (line?.text) {
            checkTextKatex(line.text, `${prefix} linear.globalFinalAnswer.line[${lIdx}]`);
            pushStr(`linear.globalFinalAnswer.line[${lIdx}]`, line.text);
          }
        }
      }
    }

    const extractMathChunks = (field, val) => {
      if (
        field.endsWith('.formula') ||
        field.endsWith('.katex') ||
        field.endsWith('.symbol') ||
        field.endsWith('.formulaKatex') ||
        field.endsWith('.substitutionKatex') ||
        field.endsWith('.resultKatex') ||
        field.endsWith('.conditionKatex')
      ) {
        return [val];
      }
      return extractMath(val).map(m => m.math);
    };

    // Pre-evaluar si el ejercicio de fluidos define explícitamente peso específico ρ = δ·g
    const unitId = ex.unitId || ex.unit || '';
    const isAm1 = unitId.startsWith('am1-');
    const exerciseFullText = textEntries.map(t => t.val).join('\n');
    const fluidosClarifiesPesoEsp =
      ex.unitId === 'fluidos' && /peso\s+espec[ií]fico[^.\n]*\\rho|\\rho\s*=\s*\\delta\\,?g/i.test(exerciseFullText);

    const noLhopitalUnits = new Set(['am1-tp0', 'am1-tp1', 'am1-tp2', 'am1-tp3', 'am1-tp4-1']);
    const noDerivativesUnits = new Set(['am1-tp0', 'am1-tp1', 'am1-tp2', 'am1-tp3']);
    const lhopitalRx = /L'H[oô]pital|L´H[oô]pital|Regla de L'H|\bHospital\b/i;
    const derivRx = /derivada|derivando|f'\(x\)/i;
    const iaSlopRx = /expl[ií]citamente|de manera literal|literalmente|mostrando cada|sin saltear|cuentas (?:num[eé]ricas )?completas|inversi[oó]n de lectura|tachado expl[ií]cito|con todos los pasos|paso a paso sumando|paso a paso hasta|desglose de signos/i;

    for (const { field, val } of textEntries) {
      if (isAm1) {
        const isResolutionOrStrategyOrAnswer =
          field.startsWith('sec[') ||
          field.startsWith('step[') ||
          field.startsWith('linear.') ||
          field.startsWith('strategy.') ||
          field.startsWith('referenceFormula.') ||
          field.startsWith('finalAnswer.');

        if (noLhopitalUnits.has(unitId) && isResolutionOrStrategyOrAnswer && lhopitalRx.test(val)) {
          canonErrors.push(`${prefix} (${id}) ${field}: Uso prohibido de L'Hôpital en ${unitId}.`);
        }

        const isStepsOrStrategy =
          field.startsWith('sec[') ||
          field.startsWith('step[') ||
          field.startsWith('linear.') ||
          field.startsWith('strategy.');
        if (noDerivativesUnits.has(unitId) && isStepsOrStrategy && derivRx.test(val)) {
          canonErrors.push(`${prefix} (${id}) ${field}: Uso prohibido de derivadas en ${unitId}.`);
        }
      }

      if (!isAm1) {
        // 9a. \tau prohibido (solo versor tangente intrínseco \hat{\tau} en cinematica-22/23 por pág. 7 del Resumen)
        const hasForbiddenTau = (id === 'cinematica-22' || id === 'cinematica-23')
          ? /(?<!\\hat\{)\\tau(?![a-zA-Z])/.test(val)
          : /\\tau(?![a-zA-Z])/.test(val);
        if (hasForbiddenTau) {
          canonErrors.push(`${prefix} (${id}) ${field}: Uso no canónico de \\tau (usar M_F; \\hat{\\tau} permitido solo en cinematica-22/23).`);
        }

        // 9b. \hat{i}, \hat{j}, \hat{k} prohibidos -> usar \check{i}, \check{j}, \check{k}
        if (/\\hat\{\s*(?:i|j|k|\\imath|\\jmath)\s*\}/.test(val)) {
          canonErrors.push(`${prefix} (${id}) ${field}: Versor cartesiano con \\hat{...} (unificar a \\check{i}, \\check{j}, \\check{k}).`);
        }

        // 9c. \alpha usado como aceleración angular (excluir ángulos y desplazamientos angulares \Delta\alpha)
        if (/\\alpha(?![a-zA-Z])/.test(val)) {
          const valSinAngulos = val
            .replace(/\\Delta\s*\\alpha/g, '')
            .replace(/\\alpha_(?:c|1|2|m[aá]x)/g, '')
            .replace(/\\alpha\s*=\s*-?\d+(?:[.,]|\{,\})?\d*\s*\^\\circ/g, '')
            .replace(/(?:\\sin|\\sen|\\cos|\\tan|\\arctan)\s*\(?\\alpha\)?/g, '')
            .replace(/[áa]ngulo\s*\$?\\alpha/gi, '');
          if (
            /\\alpha(?![a-zA-Z])/.test(valSinAngulos) &&
            (
              /aceleraci[oó]n\s+angular[^.\n]*\\alpha|\\alpha[^.\n]*(?:s\^\{?-2\}?|rad\/s\^2)/i.test(valSinAngulos) ||
              /I_?\{?[^}\s]*\}?\s*(?:\\cdot|·|\*)?\s*\\alpha|\\alpha\s*=\s*\\frac\{[^}]*(?:M|F)/.test(valSinAngulos)
            )
          ) {
            canonErrors.push(`${prefix} (${id}) ${field}: Posible uso de \\alpha como aceleración angular (usar \\gamma).`);
          }
        }

        // 9d. \rho como densidad de masa en fluidos (solo \delta, o \rho = \delta g si se aclara peso específico)
        if (ex.unitId === 'fluidos' && /\\rho(?![a-zA-Z])/.test(val) && !fluidosClarifiesPesoEsp) {
          canonErrors.push(`${prefix} (${id}) ${field}: Uso de \\rho como densidad en Fluidos (usar \\delta).`);
        }

        // 9e. W (trabajo), K (energía cinética), U (energía potencial) en expresiones matemáticas
        for (const mth of extractMathChunks(field, val)) {
          const stripped = mth
            .replace(/\\text\{[^}]*\}/g, ' ')
            .replace(/\\mathrm\{[^}]*\}/g, ' ');
          // W de trabajo: W_{...} o W solo como variable física (excluyendo unidad Watt tras número y ángulo/frecuencia)
          if (/(?<![a-zA-Z\\])W(?:_\{?[^}\s]+\}?|\s*(?:=|[+\-]|\\ge|\\le|<|>))/.test(stripped)) {
            if (!/\d(?:\s*|\\,)*W(?![a-zA-Z_])/.test(stripped)) {
              canonErrors.push(`${prefix} (${id}) ${field}: Posible W para trabajo mecánico en '${mth}' (usar L).`);
            }
          }
          // K de energía cinética: K_0, K_f, K_1, K_{...}, o K = ... (excluyendo \text{K} Kelvin, k constante)
          if (/(?<![a-zA-Z\\])K(?:_\{?[0-9a-zA-Z,]+\}?|\s*(?:=|[+\-]))/.test(stripped)) {
            canonErrors.push(`${prefix} (${id}) ${field}: Posible K para energía cinética en '${mth}' (usar E_c).`);
          }
          // U de energía potencial: U_0, U_g, U_e, U_p, U_{...}, o U = ...
          if (/(?<![a-zA-Z\\])U(?:_\{?[0-9a-zA-Z,]+\}?|\s*(?:=|[+\-]))/.test(stripped)) {
            canonErrors.push(`${prefix} (${id}) ${field}: Posible U para energía potencial en '${mth}' (usar E_p / E_{PG} / E_{PE}).`);
          }
        }
      }

      // 9g. Sin '_' literales fuera de $...$ ni nombres '.pdf' en ex.strategy / linearResolution
      if (field.startsWith('strategy.')) {
        const outsideMath = val
          .replace(/\$\$[\s\S]*?\$\$/g, ' ')
          .replace(/(?<!\$)\$([^\$\n]+?)\$(?!\$)/g, ' ');
        if (/_/.test(outsideMath)) {
          canonErrors.push(`${prefix} (${id}) ${field}: Guión bajo '_' literal fuera de $...$ -> "${outsideMath.trim()}"`);
        }
        if (/\.pdf\b/i.test(val)) {
          canonErrors.push(`${prefix} (${id}) ${field}: Referencia a archivo '.pdf' prohibida en strategy.`);
        }
      }
      if (field.startsWith('linear.') && /\.pdf\b/i.test(val)) {
        canonErrors.push(`${prefix} (${id}) ${field}: Referencia a archivo '.pdf' prohibida en linearResolution.`);
      }
      if (field.startsWith('linear.') && !field.endsWith('.katex') && !field.endsWith('.conditionKatex')) {
        const slopMatch = val.match(iaSlopRx);
        if (slopMatch) {
          canonErrors.push(`${prefix} (${id}) ${field}: Meta-lenguaje / IA slop prohibido ("${slopMatch[0]}") en linearResolution.`);
        }
        if (field.includes('.step[')) {
          for (const m of val.matchAll(/(?<!\$)\$([^$\n]+)\$(?!\$)/g)) {
            const inlineExpr = m[1];
            const cleanedInline = inlineExpr.replace(/\\(?:ne|neq|le|leq|ge|geq)(?![A-Za-z])/g, '');
            const eqCount = (cleanedInline.match(/=/g) || []).length;
            const hasArrow = /\\(?:implies|Longrightarrow)(?![A-Za-z])/.test(inlineExpr);
            if (eqCount >= 2 || hasArrow) {
              canonErrors.push(`${prefix} (${id}) ${field}: Cadena horizontal en línea prohibida ($${inlineExpr}$); usar bloque math vertical (Canon AM1 §6.3).`);
            }
          }
        }
      }
    }

    // 9f. Fórmulas atajo sin deducir en referenceFormula
    if (!isAm1 && ex.referenceFormula && ex.referenceFormula.formula) {
      const rf = `${ex.referenceFormula.title || ''} || ${ex.referenceFormula.formula}`;
      const shortcutRules = [
        ['Torricelli lineal', /v_?f?\^2\s*[-=]\s*v_?0\^2\s*[=+]\s*2\s*[ag]|v\^2\s*=\s*v_0\^2\s*[+\-]\s*2\s*[ag]/i],
        ['Torricelli angular', /\\omega_?f?\^2\s*-\s*\\omega_?0\^2\s*=\s*2\s*\\gamma/],
        ['Choque elástico 1D pre-despejado', /\(m_1\s*-\s*m_2\)\s*\/\s*\(m_1\s*\+\s*m_2\)|\\frac\{m_1\s*-\s*m_2\}\{m_1\s*\+\s*m_2\}|\\frac\{2\s*m_1\}\{m_1\s*\+\s*m_2\}/],
        ['Masa reducida', /\\mu\s*=\s*\\frac\{m_1\s*m_2\}\{m_1\s*\+\s*m_2\}|m_A\s*m_B\s*\/\s*\(m_A\s*\+\s*m_B\)|masa\s+reducida/i],
        ['Teorema de König relativo', /K[oö]nig|v_i\s*-\s*v_\{?CM\}?/i],
        ['Rodadura pre-despejada', /\\frac\{g\s*\\?(?:sin|sen)\s*\\?alpha\}\{1\s*\+|g\s*\\?(?:sin|sen)\s*\\?alpha\s*\/\s*\(1\s*\+/],
        ['Venturi cerrado', /1\s*-\s*\(\s*(?:A_2\/A_1|D_2\/D_1|\\frac\{A_2\}\{A_1\}|\\frac\{D_2\}\{D_1\})\s*\)\s*\^[24]/],
        ['Alcance cerrado', /v_0\^2\s*\\?(?:sin|sen)\s*\(\s*2\s*\\?(?:theta|alpha)/],
      ];
      for (const [label, rx] of shortcutRules) {
        if (rx.test(rf)) {
          canonErrors.push(`${prefix} (${id}) referenceFormula: Fórmula atajo prohibida (${label}) -> ${ex.referenceFormula.formula}`);
        }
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
  if (katexErrors.length > 0 || canonErrors.length > 0) {
    process.exitCode = 1;
  }
}

runAudit().catch(console.error);
