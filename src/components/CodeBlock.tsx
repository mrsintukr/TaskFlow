import React from 'react';

interface CodeBlockProps {
  code: string;
  activeLine?: number;
  annotations?: { line: number; text: string }[];
  caption?: string;
  compact?: boolean;
}

const C_KEYWORDS = new Set([
  'int',
  'for',
  'while',
  'if',
  'else',
  'return',
  'void',
  'char',
  'double',
  'float',
  'const',
]);

interface TokenPart {
  text: string;
  kind: 'plain' | 'keyword' | 'number' | 'string' | 'comment' | 'fn';
}

function highlightCLine(line: string): TokenPart[] {
  const parts: TokenPart[] = [];
  let i = 0;

  while (i < line.length) {
    // Line comment
    if (line[i] === '/' && line[i + 1] === '/') {
      parts.push({ text: line.slice(i), kind: 'comment' });
      break;
    }
    // String literal
    if (line[i] === '"') {
      let j = i + 1;
      while (j < line.length && line[j] !== '"') {
        if (line[j] === '\\') j++;
        j++;
      }
      parts.push({ text: line.slice(i, j + 1), kind: 'string' });
      i = j + 1;
      continue;
    }
    // Number
    if (/[0-9]/.test(line[i]) && (i === 0 || !/[a-zA-Z_]/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /[0-9]/.test(line[j])) j++;
      parts.push({ text: line.slice(i, j), kind: 'number' });
      i = j;
      continue;
    }
    // Identifier / keyword
    if (/[a-zA-Z_]/.test(line[i])) {
      let j = i;
      while (j < line.length && /[a-zA-Z0-9_]/.test(line[j])) j++;
      const word = line.slice(i, j);
      if (C_KEYWORDS.has(word)) {
        parts.push({ text: word, kind: 'keyword' });
      } else if (line[j] === '(') {
        parts.push({ text: word, kind: 'fn' });
      } else {
        parts.push({ text: word, kind: 'plain' });
      }
      i = j;
      continue;
    }

    let j = i + 1;
    while (
      j < line.length &&
      !/[a-zA-Z0-9_"/]/.test(line[j])
    ) {
      j++;
    }
    parts.push({ text: line.slice(i, j), kind: 'plain' });
    i = j;
  }

  return parts;
}

const TOKEN_CLASSES: Record<TokenPart['kind'], string> = {
  plain: 'text-slate-800',
  keyword: 'text-[#1D4ED8] font-medium',
  number: 'text-[#0F766E]',
  string: 'text-[#B45309]',
  comment: 'text-slate-400 italic',
  fn: 'text-[#0369A1]',
};

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  activeLine,
  annotations,
  caption,
  compact = false,
}) => {
  const lines = code.replace(/\n$/, '').split('\n');
  const annotationMap = new Map<number, string>();
  annotations?.forEach((a) => annotationMap.set(a.line, a.text));

  return (
    <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
      {caption && (
        <div className="px-4 py-2 border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
          {caption}
        </div>
      )}
      <div className={`overflow-x-auto ${compact ? 'py-2.5' : 'py-3'}`}>
        <pre className={`${compact ? 'text-xs leading-5' : 'text-[13.5px] leading-6'} font-mono`}>
          <code>
            {lines.map((line, idx) => {
              const lineNum = idx + 1;
              const isActive = activeLine === lineNum;
              const note = annotationMap.get(lineNum);
              const tokens = highlightCLine(line);

              return (
                <div key={lineNum}>
                  <div
                    className={`flex items-baseline ${compact ? 'px-2.5' : 'px-4'} transition-colors duration-150 ${
                      isActive ? 'bg-[#EFF6FF]' : ''
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`select-none ${compact ? 'w-5 pr-2' : 'w-7 pr-3'} shrink-0 text-right text-xs tabular-nums ${
                        isActive ? 'text-[#1D4ED8] font-semibold' : 'text-slate-400'
                      }`}
                    >
                      {lineNum}
                    </span>
                    <span className="whitespace-pre">
                      {tokens.length === 0
                        ? ' '
                        : tokens.map((part, pIdx) => (
                            <span key={pIdx} className={TOKEN_CLASSES[part.kind]}>
                              {part.text}
                            </span>
                          ))}
                    </span>
                  </div>
                  {note && (
                    <div className="px-4 py-1.5 ml-7 text-xs font-sans text-slate-600 bg-slate-50 border-y border-slate-100">
                      Line {lineNum}: {note}
                    </div>
                  )}
                </div>
              );
            })}
          </code>
        </pre>
      </div>
    </div>
  );
};
