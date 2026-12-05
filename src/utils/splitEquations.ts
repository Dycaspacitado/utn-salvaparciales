/**
 * Utilidades para dividir sistemas de ecuaciones y derivaciones KaTeX en líneas legibles,
 * respetando profundidad de llaves, paréntesis, corchetes y entornos \begin...\end / \left...\right.
 */

const RELATIONAL_OP_REGEX =
  /(?:=|\\le(?![A-Za-z])|\\ge(?![A-Za-z])|\\approx(?![A-Za-z])|\\neq(?![A-Za-z])|\\implies(?![A-Za-z])|\\Longrightarrow(?![A-Za-z])|\\Longleftrightarrow(?![A-Za-z]))/;

const EDGE_TRIM_REGEX = /^(?:\\qquad|\\quad|\\;|\\,|\s|;|,)+|(?:\\qquad|\\quad|\\;|\\,|\s|;|,)+$/g;

interface TopLevelMatch {
  start: number;
  end: number;
  kind: 'semi' | 'comma' | 'arrow';
  text: string;
}

function skipLeftRightDelimiter(input: string, idx: number): number {
  if (idx >= input.length) return idx;
  if (input[idx] === '\\') {
    const rest = input.slice(idx);
    const cmd = /^\\(?:[A-Za-z]+|.)/.exec(rest);
    return cmd ? idx + cmd[0].length : idx + 1;
  }
  return idx + 1;
}

function scanTopLevelSeparators(
  input: string,
  options: { allowComma: boolean; allowArrow: boolean }
): TopLevelMatch[] {
  const matches: TopLevelMatch[] = [];
  let braceDepth = 0;
  let parenDepth = 0;
  let bracketDepth = 0;
  let envDepth = 0;
  let leftRightDepth = 0;

  let i = 0;
  const n = input.length;

  while (i < n) {
    const ch = input[i];

    if (ch === '\\') {
      if (input.startsWith('\\\\', i)) {
        i += 2;
        continue;
      }
      if (input.startsWith('\\{', i) || input.startsWith('\\}', i) || input.startsWith('\\(', i) || input.startsWith('\\)', i) || input.startsWith('\\[', i) || input.startsWith('\\]', i)) {
        i += 2;
        continue;
      }
      if (input.startsWith('\\begin{', i)) {
        envDepth++;
        i += '\\begin'.length;
        continue;
      }
      if (input.startsWith('\\end{', i)) {
        envDepth = Math.max(0, envDepth - 1);
        i += '\\end'.length;
        continue;
      }
      if (/^\\left(?![A-Za-z])/.test(input.slice(i))) {
        leftRightDepth++;
        i = skipLeftRightDelimiter(input, i + '\\left'.length);
        continue;
      }
      if (/^\\right(?![A-Za-z])/.test(input.slice(i))) {
        leftRightDepth = Math.max(0, leftRightDepth - 1);
        i = skipLeftRightDelimiter(input, i + '\\right'.length);
        continue;
      }
    }

    const atTopLevel =
      braceDepth === 0 &&
      parenDepth === 0 &&
      bracketDepth === 0 &&
      envDepth === 0 &&
      leftRightDepth === 0;

    if (atTopLevel) {
      const rest = input.slice(i);

      // Arrows (\implies, \Longrightarrow, \Longleftrightarrow, \iff)
      if (options.allowArrow) {
        const arrowMatch = /^\\(?:implies|Longrightarrow|Longleftrightarrow|iff)(?![A-Za-z])/.exec(rest);
        if (arrowMatch) {
          matches.push({
            start: i,
            end: i + arrowMatch[0].length,
            kind: 'arrow',
            text: arrowMatch[0],
          });
          i += arrowMatch[0].length;
          continue;
        }
      }

      // Logical \land with \quad / \qquad spacing
      const landMatch = /^(?:\\qquad|\\quad)\s*\\land(?![A-Za-z])\s*(?:\\qquad|\\quad)+/.exec(rest);
      if (landMatch) {
        matches.push({
          start: i,
          end: i + landMatch[0].length,
          kind: 'comma',
          text: landMatch[0],
        });
        i += landMatch[0].length;
        continue;
      }

      // Semicolon with TeX or ASCII spacing around it
      const semiMatch = /^(?:\\qquad|\\quad|\\;|\\,|\s)*;(?:\s|\\qquad|\\quad|\\;|\\,)*/.exec(rest);
      if (semiMatch) {
        const raw = semiMatch[0];
        if (raw.length > 1) {
          matches.push({
            start: i,
            end: i + raw.length,
            kind: 'semi',
            text: raw,
          });
          i += raw.length;
          continue;
        }
      }

      // Comma with \quad or \qquad spacing (\quad , \quad or , \quad)
      if (options.allowComma) {
        const commaQuadMatch =
          /^(?:(?:\\qquad|\\quad)\s*,\s*(?:\\qquad|\\quad|\\;|\\,|\s)*|,\s*(?:\\qquad|\\quad)+)/.exec(rest);
        if (commaQuadMatch) {
          matches.push({
            start: i,
            end: i + commaQuadMatch[0].length,
            kind: 'comma',
            text: commaQuadMatch[0],
          });
          i += commaQuadMatch[0].length;
          continue;
        }
      }
    }

    // Track delimiters
    if (ch === '{') {
      braceDepth++;
      i++;
      continue;
    }
    if (ch === '}') {
      braceDepth = Math.max(0, braceDepth - 1);
      i++;
      continue;
    }
    if (ch === '(') {
      parenDepth++;
      i++;
      continue;
    }
    if (ch === ')') {
      parenDepth = Math.max(0, parenDepth - 1);
      i++;
      continue;
    }
    if (ch === '[') {
      bracketDepth++;
      i++;
      continue;
    }
    if (ch === ']') {
      bracketDepth = Math.max(0, bracketDepth - 1);
      i++;
      continue;
    }

    if (ch === '\\') {
      const cmdMatch = /^\\[A-Za-z]+/.exec(input.slice(i));
      if (cmdMatch) {
        i += cmdMatch[0].length;
        continue;
      }
      i += Math.min(2, n - i);
      continue;
    }

    i++;
  }

  return matches;
}

function cleanPart(raw: string): string {
  return raw.replace(EDGE_TRIM_REGEX, '').trim();
}

/**
 * Divide un sistema de ecuaciones KaTeX en ecuaciones individuales a nivel superior.
 * Nunca parte comas decimales `0{,}5` ni pares `(x; y)` entre paréntesis.
 */
export function splitKatexSystem(formulaKatex: string): string[] {
  const trimmed = formulaKatex?.trim();
  if (!trimmed) return [];
  if (/^\\begin\{array\}[\s\S]*\\end\{array\}$/.test(trimmed)) return [trimmed];

  const seps = scanTopLevelSeparators(trimmed, { allowComma: true, allowArrow: false });
  if (seps.length === 0) return [trimmed];

  const parts: string[] = [];
  let lastIndex = 0;

  for (const sep of seps) {
    const leftRaw = trimmed.slice(lastIndex, sep.start);
    const rightRaw = trimmed.slice(sep.end);
    const leftClean = cleanPart(leftRaw);
    const rightClean = cleanPart(rightRaw);

    if (!leftClean || !rightClean) continue;

    if (sep.kind === 'comma') {
      if (!RELATIONAL_OP_REGEX.test(leftClean) || !RELATIONAL_OP_REGEX.test(rightClean)) {
        continue;
      }
    }

    parts.push(leftClean);
    lastIndex = sep.end;
  }

  const tail = cleanPart(trimmed.slice(lastIndex));
  if (tail) parts.push(tail);

  return parts.length > 0 ? parts : [trimmed];
}

/**
 * Divide cadenas largas de derivación/sustitución KaTeX por `;` o por `\implies` / `\Longrightarrow` / `\Longleftrightarrow`,
 * conservando `\implies` al inicio de cada línea subsiguiente.
 */
export function splitKatexDerivation(substitutionKatex: string): string[] {
  const trimmed = substitutionKatex?.trim();
  if (!trimmed) return [];
  if (/^\\begin\{array\}[\s\S]*\\end\{array\}$/.test(trimmed)) return [trimmed];

  const seps = scanTopLevelSeparators(trimmed, { allowComma: false, allowArrow: true });
  if (seps.length === 0) return [trimmed];

  const lines: string[] = [];
  let lastIndex = 0;
  let pendingPrefix = '';

  for (const sep of seps) {
    const leftClean = cleanPart(trimmed.slice(lastIndex, sep.start));
    const rightClean = cleanPart(trimmed.slice(sep.end));

    if (!leftClean) {
      if (sep.kind === 'arrow') {
        pendingPrefix = sep.text === '\\Longleftrightarrow' ? '\\Longleftrightarrow ' : '\\implies ';
        lastIndex = sep.end;
      }
      continue;
    }

    if (!rightClean) break;

    lines.push(`${pendingPrefix}${leftClean}`.trim());
    pendingPrefix =
      sep.kind === 'arrow'
        ? sep.text === '\\Longleftrightarrow'
          ? '\\Longleftrightarrow '
          : '\\implies '
        : '';
    lastIndex = sep.end;
  }

  const tail = cleanPart(trimmed.slice(lastIndex));
  if (tail) {
    lines.push(`${pendingPrefix}${tail}`.trim());
  }

  return lines.length > 0 ? lines : [trimmed];
}

function findTopLevelEquals(expr: string): number[] {
  const eqPositions: number[] = [];
  let braceDepth = 0;
  let parenDepth = 0;
  let bracketDepth = 0;
  let envDepth = 0;
  let leftRightDepth = 0;

  let i = 0;
  const n = expr.length;

  while (i < n) {
    const ch = expr[i];
    if (ch === '\\') {
      if (expr.startsWith('\\\\', i)) {
        i += 2;
        continue;
      }
      if (expr.startsWith('\\begin{', i)) {
        envDepth++;
        i += '\\begin'.length;
        continue;
      }
      if (expr.startsWith('\\end{', i)) {
        envDepth = Math.max(0, envDepth - 1);
        i += '\\end'.length;
        continue;
      }
      if (/^\\left(?![A-Za-z])/.test(expr.slice(i))) {
        leftRightDepth++;
        i = skipLeftRightDelimiter(expr, i + '\\left'.length);
        continue;
      }
      if (/^\\right(?![A-Za-z])/.test(expr.slice(i))) {
        leftRightDepth = Math.max(0, leftRightDepth - 1);
        i = skipLeftRightDelimiter(expr, i + '\\right'.length);
        continue;
      }
      const cmdMatch = /^\\[A-Za-z]+/.exec(expr.slice(i));
      if (cmdMatch) {
        i += cmdMatch[0].length;
        continue;
      }
      i += Math.min(2, n - i);
      continue;
    }

    const atTopLevel =
      braceDepth === 0 &&
      parenDepth === 0 &&
      bracketDepth === 0 &&
      envDepth === 0 &&
      leftRightDepth === 0;

    if (atTopLevel && ch === '=') {
      const prev = i > 0 ? expr[i - 1] : '';
      if (prev !== '!' && prev !== '<' && prev !== '>') {
        eqPositions.push(i);
      }
    }

    if (ch === '{') braceDepth++;
    else if (ch === '}') braceDepth = Math.max(0, braceDepth - 1);
    else if (ch === '(') parenDepth++;
    else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
    else if (ch === '[') bracketDepth++;
    else if (ch === ']') bracketDepth = Math.max(0, bracketDepth - 1);

    i++;
  }

  return eqPositions;
}

interface TopLevelRelOp {
  start: number;
  end: number;
  op: string;
}

function unwrapOuterColorMacro(expr: string): { colorCmd: string; inner: string } {
  const m = /^\\(c(?:Blue|Red|Emerald|Amber|Purple|Teal|Slate))\{/.exec(expr);
  if (!m) return { colorCmd: '', inner: expr };

  const openIdx = m[0].length - 1;
  let depth = 0;
  for (let i = openIdx; i < expr.length; i++) {
    const ch = expr[i];
    if (ch === '\\') {
      i++;
      continue;
    }
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) {
        if (i === expr.length - 1) {
          return {
            colorCmd: `\\${m[1]}`,
            inner: expr.slice(m[0].length, -1).trim(),
          };
        }
        return { colorCmd: '', inner: expr };
      }
    }
  }
  return { colorCmd: '', inner: expr };
}

function scanTopLevelRelOpsAndBreakers(expr: string): {
  ops: TopLevelRelOp[];
  commaFound: boolean;
  preTailBreakerIndices: number[];
} {
  const ops: TopLevelRelOp[] = [];
  const preTailBreakerIndices: number[] = [];
  let commaFound = false;

  let braceDepth = 0;
  let parenDepth = 0;
  let bracketDepth = 0;
  let envDepth = 0;
  let leftRightDepth = 0;

  let i = 0;
  const n = expr.length;

  while (i < n) {
    const ch = expr[i];
    const atTopLevel =
      braceDepth === 0 &&
      parenDepth === 0 &&
      bracketDepth === 0 &&
      envDepth === 0 &&
      leftRightDepth === 0;

    if (ch === '\\') {
      if (expr.startsWith('\\\\', i)) {
        i += 2;
        continue;
      }
      if (expr.startsWith('\\begin{', i)) {
        envDepth++;
        i += '\\begin'.length;
        continue;
      }
      if (expr.startsWith('\\end{', i)) {
        envDepth = Math.max(0, envDepth - 1);
        i += '\\end'.length;
        continue;
      }
      if (/^\\left(?![A-Za-z])/.test(expr.slice(i))) {
        leftRightDepth++;
        i = skipLeftRightDelimiter(expr, i + '\\left'.length);
        continue;
      }
      if (/^\\right(?![A-Za-z])/.test(expr.slice(i))) {
        leftRightDepth = Math.max(0, leftRightDepth - 1);
        i = skipLeftRightDelimiter(expr, i + '\\right'.length);
        continue;
      }

      const rest = expr.slice(i);
      if (atTopLevel) {
        const relMatch = /^\\(?:neq|ne|leq|le|geq|ge|approx)(?![A-Za-z])/.exec(rest);
        if (relMatch) {
          ops.push({ start: i, end: i + relMatch[0].length, op: relMatch[0] });
          i += relMatch[0].length;
          continue;
        }
        if (/^\\forall(?![A-Za-z])/.test(rest) || /^\\(?:quad|qquad)\s*\\text\{/.test(rest)) {
          preTailBreakerIndices.push(i);
        }
      }

      const cmdMatch = /^\\[A-Za-z]+/.exec(rest);
      if (cmdMatch) {
        i += cmdMatch[0].length;
        continue;
      }
      i += Math.min(2, n - i);
      continue;
    }

    if (atTopLevel) {
      if (ch === ',') {
        commaFound = true;
      } else if (ch === '=' && (i === 0 || (expr[i - 1] !== '!' && expr[i - 1] !== '<' && expr[i - 1] !== '>'))) {
        ops.push({ start: i, end: i + 1, op: '=' });
      } else if (ch === '<' || ch === '>') {
        ops.push({ start: i, end: i + 1, op: ch });
      }
    }

    if (ch === '{') braceDepth++;
    else if (ch === '}') braceDepth = Math.max(0, braceDepth - 1);
    else if (ch === '(') parenDepth++;
    else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
    else if (ch === '[') bracketDepth++;
    else if (ch === ']') bracketDepth = Math.max(0, bracketDepth - 1);

    i++;
  }

  return { ops, commaFound, preTailBreakerIndices };
}

function splitEqualityChainToAligned(expr: string): string {
  const trimmed = expr.trim();
  if (!trimmed || /\\begin\{/.test(trimmed)) return trimmed;

  const { colorCmd, inner } = unwrapOuterColorMacro(trimmed);
  if (findTopLevelEquals(inner).length < 2) return trimmed;

  const { ops, commaFound, preTailBreakerIndices } = scanTopLevelRelOpsAndBreakers(inner);
  if (commaFound || ops.length < 2) return trimmed;

  const lastOpStart = ops[ops.length - 1].start;
  if (preTailBreakerIndices.some((idx) => idx < lastOpStart)) {
    return trimmed;
  }

  const firstLeft = inner.slice(0, ops[0].start).trim();
  const rhs: string[] = [];
  for (let k = 0; k < ops.length; k++) {
    const nextStart = k + 1 < ops.length ? ops[k + 1].start : inner.length;
    const part = inner.slice(ops[k].end, nextStart).trim();
    if (!part) return trimmed;
    rhs.push(part);
  }

  const wrap = (s: string) => (colorCmd ? `${colorCmd}{${s}}` : s);
  const lines: string[] = [];
  if (firstLeft) {
    lines.push(`${wrap(firstLeft)} &${ops[0].op} ${wrap(rhs[0])}`);
    for (let k = 1; k < ops.length; k++) {
      lines.push(`&${ops[k].op} ${wrap(rhs[k])}`);
    }
  } else {
    for (let k = 0; k < ops.length; k++) {
      lines.push(`&${ops[k].op} ${wrap(rhs[k])}`);
    }
  }

  return `\\begin{aligned}\n${lines.join(' \\\\[4pt]\n')}\n\\end{aligned}`;
}

/**
 * Divide una expresión KaTeX de LinearResolutionSheet para lectura 100% vertical de arriba a abajo:
 * 1) Parte separadores lógicos de nivel superior (; , \implies, \iff, \land) en renglones independientes.
 * 2) Convierte cadenas horizontales de 2 o más igualdades (E_0 = E_1 = E_2 ...) en bloques \begin{aligned} verticales.
 */
export function splitLinearMathLines(katex: string): string[] {
  const trimmed = katex?.trim();
  if (!trimmed) return [];
  if (/^\\begin\{(?:array|aligned|gathered|cases|matrix|pmatrix|bmatrix|vmatrix)\}[\s\S]*\\end\{(?:array|aligned|gathered|cases|matrix|pmatrix|bmatrix|vmatrix)\}$/.test(trimmed)) {
    return [trimmed];
  }

  const seps = scanTopLevelSeparators(trimmed, { allowComma: true, allowArrow: true });
  const rawParts: string[] = [];

  if (seps.length === 0) {
    rawParts.push(trimmed);
  } else {
    let lastIndex = 0;
    for (const sep of seps) {
      const leftClean = cleanPart(trimmed.slice(lastIndex, sep.start));
      const rightClean = cleanPart(trimmed.slice(sep.end));

      if (!leftClean || !rightClean) {
        if (!leftClean) lastIndex = sep.end;
        continue;
      }

      if (sep.kind === 'comma') {
        if (!RELATIONAL_OP_REGEX.test(leftClean) || !RELATIONAL_OP_REGEX.test(rightClean)) {
          continue;
        }
      }

      rawParts.push(leftClean);
      lastIndex = sep.end;
    }

    const tail = cleanPart(trimmed.slice(lastIndex));
    if (tail) rawParts.push(tail);
  }

  const parts = rawParts.length > 0 ? rawParts : [trimmed];
  return parts.map(splitEqualityChainToAligned);
}
