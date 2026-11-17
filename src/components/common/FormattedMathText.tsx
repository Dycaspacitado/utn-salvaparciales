import React, { useMemo } from 'react';
import { KaTeXMath } from './KaTeXMath';

interface FormattedMathTextProps {
  text: string;
  className?: string;
  inlineMathClassName?: string;
}

/**
 * FormattedMathText procesa cadenas de texto que contienen fórmulas matemáticas KaTeX:
 * 1. Delimitadores explícitos $...$ (inline) y $$...$$ (display block).
 * 2. Segmentación estricta que previene la corrupción de fórmulas existentes.
 * 3. Renderizado seguro con KaTeXMath de alto rendimiento.
 */
export const FormattedMathText: React.FC<FormattedMathTextProps> = ({
  text,
  className = '',
  inlineMathClassName = 'text-[#0066cc] dark:text-amber-400 font-semibold',
}) => {
  const renderedElements = useMemo(() => {
    if (!text) return null;

    // Divide el texto en tokens normales y tokens matemáticos ($...$ y $$...$$)
    const rawTokens = text.split(/(\$\$[\s\S]+?\$\$|\$[^\$]+?\$)/g);

    return rawTokens.map((token, idx) => {
      if (!token) return null;

      // Bloque matemático display $$...$$
      if (token.startsWith('$$') && token.endsWith('$$') && token.length >= 4) {
        const math = token.slice(2, -2).trim();
        return (
          <span key={idx} className="block my-2 text-center overflow-x-auto">
            <KaTeXMath math={math} block />
          </span>
        );
      }

      // Inline math $...$
      if (token.startsWith('$') && token.endsWith('$') && token.length >= 2) {
        const math = token.slice(1, -1).trim();
        return (
          <span key={idx} className={`inline-block mx-0.5 align-baseline ${inlineMathClassName}`}>
            <KaTeXMath math={math} />
          </span>
        );
      }

      // Texto plano: si contiene Δt suelto, se le da formato KaTeX limpio
      if (/\b(Δt|\\Delta t)\b/.test(token)) {
        const subTokens = token.split(/\b(Δt|\\Delta t)\b/g);
        return (
          <React.Fragment key={idx}>
            {subTokens.map((sub, sIdx) => {
              if (sub === 'Δt' || sub === '\\Delta t') {
                return (
                  <span key={sIdx} className={`inline-block mx-0.5 align-baseline ${inlineMathClassName}`}>
                    <KaTeXMath math="\Delta t" />
                  </span>
                );
              }
              return <span key={sIdx}>{sub}</span>;
            })}
          </React.Fragment>
        );
      }

      // Texto plano normal
      return <span key={idx}>{token}</span>;
    });
  }, [text, inlineMathClassName]);

  return <span className={className}>{renderedElements}</span>;
};
