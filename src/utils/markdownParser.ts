export interface PromptSection {
  id: string;
  title: string;
  level: number;
  content: string;
}

export function parsePromptSections(text: string): PromptSection[] {
  const lines = text.split(/\r?\n/);
  const sections: PromptSection[] = [];
  let currentTitle = 'Core Header';
  let currentLevel = 1;
  let buffer: string[] = [];

  const flush = () => {
    const content = buffer.join('\n').trim();
    if (content) {
      const slug =
        currentTitle
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') || `section-${sections.length + 1}`;
      sections.push({
        id: `${slug}-${sections.length}`,
        title: currentTitle,
        level: currentLevel,
        content,
      });
    }
    buffer = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();
    const mdMatch = trimmed.match(/^(#{1,2})\s+(.+)$/);
    const plainSectionMatch = trimmed.match(/^SECTION\s+\d+\.\s+(.+)$/);
    const isTopTitle = trimmed.startsWith('ERA SYSTEM PROMPT:');
    const isRealTime = trimmed === 'REAL TIME CONTEXT';

    if (mdMatch) {
      flush();
      currentLevel = mdMatch[1].length;
      currentTitle = mdMatch[2].trim();
    } else if (plainSectionMatch || isTopTitle || isRealTime) {
      flush();
      currentLevel = 1;
      currentTitle = trimmed;
    } else {
      buffer.push(line);
    }
  }
  flush();

  return sections;
}
