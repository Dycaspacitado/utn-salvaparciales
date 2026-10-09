import React, { useMemo } from 'react';
import { FormattedMathText } from '@/components/common/FormattedMathText';

interface StatementPreviewProps {
  statement: string;
  className?: string;
}

export const StatementPreview: React.FC<StatementPreviewProps> = ({ statement, className = '' }) => {
  // Tomamos el párrafo principal del enunciado (antes de los incisos a), b), etc. si los hay)
  const firstBlock = useMemo(() => {
    if (!statement) return '';
    const lines = statement.split('\n');
    const introLines: string[] = [];
    for (const line of lines) {
      if (/^[a-d]\)/i.test(line.trim())) break; // detenerse en el primer inciso
      introLines.push(line);
    }
    const result = introLines.join(' ').trim();
    return result || statement;
  }, [statement]);

  return (
    <div className={`text-xs sm:text-sm text-slate-300/90 leading-relaxed line-clamp-3 ${className}`}>
      <FormattedMathText
        text={firstBlock}
        inlineMathClassName="text-cyan-200 font-semibold"
      />
    </div>
  );
};
