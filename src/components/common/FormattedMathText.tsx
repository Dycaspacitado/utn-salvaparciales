import React, { useMemo } from 'react';
import { KaTeXMath } from './KaTeXMath';

interface FormattedMathTextProps {
  text: string;
  className?: string;
  inlineMathClassName?: string;
}

const AUTO_MATH_REGEX =
  /((?<![A-Za-z0-9_\\])(?:Δt|\\Delta t(?![A-Za-z])|[NPFfTmaEvxtrgRMμQqωγαρIL](?:'|\u2032)?_(?:\{[^{}]+\}|[A-Za-z0-9áéíóúÁÉÍÓÚ]+(?:(?:→|->)[A-Za-z0-9áéíóúÁÉÍÓÚ]+)?)))/g;
const AUTO_MATH_TEST = new RegExp(AUTO_MATH_REGEX.source);
const AUTO_MATH_EXACT = new RegExp(`^${AUTO_MATH_REGEX.source}$`);
const SUBSCRIPT_TOKEN_REGEX =
  /^([NPFfTmaEvxtrgRMμQqωγαρIL])('|\u2032)?_(?:\{([^{}]+)\}|([A-Za-z0-9áéíóúÁÉÍÓÚ]+(?:(?:→|->)[A-Za-z0-9áéíóúÁÉÍÓÚ]+)?))$/;

const GREEK_BASE_TO_LATEX: Record<string, string> = {
  μ: '\\mu',
  ω: '\\omega',
  γ: '\\gamma',
  α: '\\alpha',
  ρ: '\\rho',
};

export function tokenSubscriptToKatex(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed === 'Δt' || trimmed === '\\Delta t') return '\\Delta t';
  const m = SUBSCRIPT_TOKEN_REGEX.exec(trimmed);
  if (!m) return trimmed;
  const [, base, prime, bracedSub, bareSub] = m;
  const baseLatex = GREEK_BASE_TO_LATEX[base] ?? base;
  const primeLatex = prime ? "'" : '';
  const rawSub = (bracedSub || bareSub || '').replace(/→|->/g, ' \\to ').trim();
  const subLatex = rawSub.includes('\\')
    ? rawSub
    : rawSub.replace(/[A-Za-zÁÉÍÓÚáéíóú]{3,}/g, (word) => `\\text{${word}}`);
  return `${baseLatex}${primeLatex}_{${subLatex}}`;
}

/**
 * Renderiza delimitadores $...$, $$...$$ y subíndices físicos (AUTO_MATH_REGEX) dentro de un fragmento.
 */
function renderMathTokens(
  input: string,
  inlineMathClassName: string,
  keyPrefix: string
): React.ReactNode {
  if (!input) return null;

  const rawTokens = input.split(/(\$\$[\s\S]+?\$\$|\$[^\$]+?\$)/g);

  return rawTokens.map((token, idx) => {
    if (!token) return null;

    // Bloque matemático display $$...$$
    if (token.startsWith('$$') && token.endsWith('$$') && token.length >= 4) {
      const math = token.slice(2, -2).trim();
      return (
        <span key={`${keyPrefix}-b-${idx}`} className="block my-2 text-center max-w-full overflow-x-auto">
          <KaTeXMath math={math} block />
        </span>
      );
    }

    // Inline math $...$
    if (token.startsWith('$') && token.endsWith('$') && token.length >= 2) {
      const math = token.slice(1, -1).trim();
      const spacingClass = inlineMathClassName.includes('sp-math-inline') ? 'align-baseline' : 'inline-block mx-0.5 align-baseline';
      return (
        <span
          key={`${keyPrefix}-m-${idx}`}
          className={`${spacingClass} ${inlineMathClassName}`}
        >
          <KaTeXMath math={math} />
        </span>
      );
    }

    // Texto plano: formatea Δt y variables físicas con subíndice en KaTeX limpio
    if (AUTO_MATH_TEST.test(token)) {
      const subTokens = token.split(AUTO_MATH_REGEX);
      const spacingClass = inlineMathClassName.includes('sp-math-inline') ? 'align-baseline' : 'inline-block mx-0.5 align-baseline';
      return (
        <React.Fragment key={`${keyPrefix}-a-${idx}`}>
          {subTokens.map((sub, sIdx) => {
            if (!sub) return null;
            if (AUTO_MATH_EXACT.test(sub)) {
              return (
                <span
                  key={`${keyPrefix}-a-${idx}-${sIdx}`}
                  className={`${spacingClass} ${inlineMathClassName}`}
                >
                  <KaTeXMath math={tokenSubscriptToKatex(sub)} />
                </span>
              );
            }
            return <React.Fragment key={`${keyPrefix}-t-${idx}-${sIdx}`}>{sub}</React.Fragment>;
          })}
        </React.Fragment>
      );
    }

    // Texto plano normal
    return <span key={`${keyPrefix}-p-${idx}`}>{token}</span>;
  });
}

/**
 * FormattedMathText procesa cadenas de texto que contienen fórmulas matemáticas KaTeX y negritas Markdown (**...**):
 * 1. Negritas Markdown **...** (soportando $...$ y subíndices en su interior).
 * 2. Delimitadores explícitos $...$ (inline) y $$...$$ (display block).
 * 3. Conversión automática de símbolos con subíndice (P_A, N_AB, N'_AB, f_mesa) a KaTeX.
 * 4. Renderizado seguro con KaTeXMath de alto rendimiento.
 */
export const FormattedMathText: React.FC<FormattedMathTextProps> = ({
  text,
  className = '',
  inlineMathClassName = 'sp-math-inline',
}) => {
  const renderedElements = useMemo(() => {
    if (!text) return null;

    const boldSegments = text.split(/(\*\*[^*\n]+?\*\*)/g);

    return boldSegments.map((segment, idx) => {
      if (!segment) return null;

      if (segment.startsWith('**') && segment.endsWith('**') && segment.length >= 4) {
        const inner = segment.slice(2, -2);
        return (
          <strong key={`bold-${idx}`} className="font-bold text-slate-900 dark:text-[#f8fafc]">
            {renderMathTokens(inner, inlineMathClassName, `bold-${idx}`)}
          </strong>
        );
      }

      return (
        <React.Fragment key={`plain-${idx}`}>
          {renderMathTokens(segment, inlineMathClassName, `plain-${idx}`)}
        </React.Fragment>
      );
    });
  }, [text, inlineMathClassName]);

  return <span className={className}>{renderedElements}</span>;
};
