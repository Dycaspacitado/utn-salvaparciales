import React, { useMemo } from 'react';
import katex from 'katex';

interface KaTeXMathProps {
  math: string;
  block?: boolean;
  className?: string;
}

export const KaTeXMath: React.FC<KaTeXMathProps> = ({ math, block = false, className = '' }) => {
  const cleanMath = useMemo(() => {
    if (!math) return '';
    // Elimina signos $ al inicio o final si vienen incluidos por error
    return math.trim().replace(/^\$+/, '').replace(/\$+$/, '').trim();
  }, [math]);

  const html = useMemo(() => {
    if (!cleanMath) return '';
    try {
      return katex.renderToString(cleanMath, {
        displayMode: block,
        throwOnError: false,
        strict: false,
        trust: true,
      });
    } catch (error) {
      console.error('Error rendering KaTeX:', error, cleanMath);
      return `<span class="text-rose-400 font-mono text-xs">[Error KaTeX: ${cleanMath}]</span>`;
    }
  }, [cleanMath, block]);

  return (
    <span
      className={`inline-block select-text ${block ? 'w-full my-2 text-center overflow-x-auto' : ''} ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
