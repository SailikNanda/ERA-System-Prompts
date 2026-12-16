import React from 'react';

interface MarkdownRendererProps {
  content: string;
  accent?: string;
}

function renderInline(text: string, accent: string): React.ReactNode[] {
  const tokenRegex = /(\$\{[^}]+\}|[a-z]+_[a-z0-9_]+(?:\([^)]*\))?)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (part.startsWith('${') && part.endsWith('}')) {
      return (
        <code
          key={idx}
          style={{ borderColor: `${accent}44`, color: accent }}
          className="rounded bg-[#161C31] px-1.5 py-0.5 font-mono text-[0.84em] border"
        >
          {part}
        </code>
      );
    }
    if (/^[a-z]+_[a-z0-9_]+(?:\([^)]*\))?$/.test(part)) {
      return (
        <code
          key={idx}
          className="rounded bg-[#1B233A] px-1.5 py-0.5 font-mono text-[0.84em] text-[#71E1CE] border border-[#2C3754]"
        >
          {part}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({
  content,
  accent = '#A79BFF',
}) => {
  const lines = content.split(/\r?\n/);

  return (
    <div className="space-y-2 text-sm leading-relaxed text-[#C8D0E4]">
      {lines.map((line, index) => {
        const trimmed = line.trim();

        if (!trimmed) {
          return <div key={index} className="h-1.5" />;
        }

        // Plain-text subsection header (e.g., "3.1 Voice and presence" or "28.1 Time, Search...")
        if (/^\d+\.\d+\s+[A-Z]/.test(trimmed)) {
          return (
            <h4
              key={index}
              className="pt-3 pb-0.5 text-base font-semibold tracking-tight text-[#F4F1FF]"
            >
              {renderInline(trimmed, accent)}
            </h4>
          );
        }

        // Numbered list item ("1. ..." or "2. ...")
        const numMatch = line.match(/^(\s*)(\d+\.)\s+(.+)$/);
        if (numMatch) {
          const indentLevel = Math.min(Math.floor(numMatch[1].length / 2), 3);
          return (
            <div
              key={index}
              style={{ paddingLeft: `${indentLevel * 1.1}rem` }}
              className="flex items-start gap-2"
            >
              <span
                style={{ color: accent }}
                className="mt-0.5 min-w-[1.25rem] font-mono text-xs font-semibold"
              >
                {numMatch[2]}
              </span>
              <div className="flex-1">{renderInline(numMatch[3], accent)}</div>
            </div>
          );
        }

        // Key-value or Rule/Tier/Scenario/Case/Tool lines
        const labelMatch = trimmed.match(
          /^([A-Za-z0-9 ,()/-]{2,48}):\s+(.+)$/
        );
        if (labelMatch) {
          const label = labelMatch[1];
          const isDialogue = label === 'User' || label === 'ERA';
          return (
            <div
              key={index}
              className={
                isDialogue
                  ? 'rounded-lg border border-[#26314D] bg-[#141A2F]/80 px-3 py-1.5'
                  : ''
              }
            >
              <span
                style={isDialogue && label === 'ERA' ? { color: accent } : undefined}
                className="font-semibold text-[#F4F1FF]"
              >
                {label}:{' '}
              </span>
              <span>{renderInline(labelMatch[2], accent)}</span>
            </div>
          );
        }

        return <p key={index}>{renderInline(trimmed, accent)}</p>;
      })}
    </div>
  );
};
