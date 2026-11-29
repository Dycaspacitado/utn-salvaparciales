import React, { useMemo } from 'react';
import katex from 'katex';
import { KATEX_MACROS } from '@/constants/katexMacros';

interface KaTeXMathProps {
  math: string;
  block?: boolean;
  className?: string;
}

const MAX_CACHE = 2500;
const katexCache = new Map<string, string>();

export const KaTeXMath: React.FC<KaTeXMathProps> = ({ math, block = false, className = '' }) => {
  const cleanMath = useMemo(() => {
    if (!math) return '';
    // Elimina signos $ al inicio o final si vienen incluidos por error
    return math.trim().replace(/^\$+/, '').replace(/\$+$/, '').trim();
  }, [math]);

  const html = useMemo(() => {
    if (!cleanMath) return '';
    const cacheKey = `${block ? '1' : '0'}:${cleanMath}`;
    const cached = katexCache.get(cacheKey);
    if (cached !== undefined) {
      return cached;
    }
    try {
      const rendered = katex.renderToString(cleanMath, {
        displayMode: block,
        throwOnError: false,
        strict: false,
        trust: true,
        macros: KATEX_MACROS,
      });
      if (katexCache.size >= MAX_CACHE) {
        const oldestKey = katexCache.keys().next().value;
        if (oldestKey !== undefined) {
          katexCache.delete(oldestKey);
        }
      }
      katexCache.set(cacheKey, rendered);
      return rendered;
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
