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

      // Arrows (\implies, \Longrightarrow, \Longleftrightarrow)
      if (options.allowArrow) {
        const arrowMatch = /^\\(?:implies|Longrightarrow|Longleftrightarrow)(?![A-Za-z])/.exec(rest);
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
