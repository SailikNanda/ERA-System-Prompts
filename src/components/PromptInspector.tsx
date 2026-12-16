import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Download,
  FileText,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ContextValues,
  DEFAULT_CONTEXT_VALUES,
  EraMode,
  resolveContextPlaceholders,
} from '../data/prompts';
import { parsePromptSections } from '../utils/markdownParser';
import { MarkdownRenderer } from './MarkdownRenderer';

interface PromptInspectorProps {
  mode: EraMode;
  onClose: () => void;
  onSelectMode: (mode: EraMode) => void;
  allModes: EraMode[];
}

export const PromptInspector: React.FC<PromptInspectorProps> = ({
  mode,
  onClose,
  onSelectMode,
  allModes,
}) => {
  const [viewType, setViewType] = useState<'structured' | 'raw'>('structured');
  const [resolveVars, setResolveVars] = useState(false);
  const [showContextForm, setShowContextForm] = useState(false);
  const [contextValues, setContextValues] = useState<ContextValues>(DEFAULT_CONTEXT_VALUES);
  const [copiedTarget, setCopiedTarget] = useState<'full' | 'personality' | null>(null);
  const [activeSectionId, setActiveSectionId] = useState<string>('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const effectiveMarkdown = useMemo(() => {
    return resolveVars
      ? resolveContextPlaceholders(mode.rawMarkdown, contextValues)
      : mode.rawMarkdown;
  }, [mode.rawMarkdown, resolveVars, contextValues]);

  const sections = useMemo(() => parsePromptSections(effectiveMarkdown), [effectiveMarkdown]);

  useEffect(() => {
    if (sections.length > 0) {
      setActiveSectionId(sections[0].id);
    }
  }, [mode.id, sections]);

  const handleCopy = async (kind: 'full' | 'personality') => {
    const textToCopy =
      kind === 'full' ? effectiveMarkdown : mode.personalitySection;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedTarget(kind);
      setTimeout(() => setCopiedTarget(null), 2000);
    } catch {
      // Fallback for restricted clipboard contexts
      const area = document.createElement('textarea');
      area.value = textToCopy;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopiedTarget(kind);
      setTimeout(() => setCopiedTarget(null), 2000);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([effectiveMarkdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = mode.filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const scrollToSection = (id: string) => {
    setActiveSectionId(id);
    const el = document.getElementById(`prompt-sec-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentIdx = allModes.findIndex((m) => m.id === mode.id);
  const prevMode = currentIdx > 0 ? allModes[currentIdx - 1] : null;
  const nextMode = currentIdx < allModes.length - 1 ? allModes[currentIdx + 1] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060813]/85 p-2 sm:p-5 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`${mode.name} System Prompt`}
    >
      <div className="relative flex h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#2F3854] bg-[#0F1426] shadow-2xl">
        {/* Accent Top Bar */}
        <div
          className="h-1 w-full shrink-0"
          style={{
            background: `linear-gradient(90deg, ${mode.accent}, #A79BFF, #F58DC5)`,
          }}
        />

        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#242D47] bg-[#11172B] px-5 py-4">
          <div className="flex items-center gap-3.5">
            <span
              style={{
                borderColor: `${mode.accent}55`,
                backgroundColor: `${mode.accent}18`,
                color: mode.accent,
              }}
              className="flex h-10 w-10 items-center justify-center rounded-xl border font-mono text-sm font-semibold"
            >
              {mode.id}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-lg font-bold tracking-tight text-[#F4F1FF] sm:text-xl">
                  {mode.name}
                </h2>
                <span className="rounded-md border border-[#2C3552] bg-[#161D35] px-2 py-0.5 font-mono text-[11px] text-[#B4BDD3]">
                  {mode.filePath}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[#9BA7C4] sm:text-sm">
                {mode.tagline} · {mode.wordCount.toLocaleString()} words · {mode.lineCount} lines
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleCopy('personality')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#2E3856] bg-[#171F38] px-3 py-1.5 text-xs font-medium text-[#D5DBEC] transition hover:border-[#46547F] hover:text-white cursor-pointer"
            >
              {copiedTarget === 'personality' ? (
                <Check className="h-3.5 w-3.5 text-[#69E6CF]" />
              ) : (
                <Sparkles className="h-3.5 w-3.5 text-[#A79BFF]" />
              )}
              {copiedTarget === 'personality' ? 'Personality Copied' : 'Copy Personality'}
            </button>

            <button
              type="button"
              onClick={() => handleCopy('full')}
              style={{
                backgroundColor: `${mode.accent}20`,
                borderColor: `${mode.accent}66`,
                color: mode.accent,
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition hover:brightness-110 cursor-pointer"
            >
              {copiedTarget === 'full' ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copiedTarget === 'full' ? 'Copied Full Prompt' : 'Copy Full Prompt'}
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#2E3856] bg-[#171F38] px-3 py-1.5 text-xs font-medium text-[#D5DBEC] transition hover:border-[#46547F] hover:text-white cursor-pointer"
              title="Download .md file"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">.md</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="ml-1 rounded-lg border border-[#2E3856] bg-[#171F38] p-1.5 text-[#9AA6C3] transition hover:border-[#4B5882] hover:text-white cursor-pointer"
              aria-label="Close prompt viewer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Sub-toolbar: View mode + Context Resolver */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#202942] bg-[#0D1222] px-5 py-2.5">
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-lg border border-[#27314D] bg-[#13192D] p-0.5">
              <button
                type="button"
                onClick={() => setViewType('structured')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                  viewType === 'structured'
                    ? 'bg-[#222C4A] text-white'
                    : 'text-[#8F9BB8] hover:text-[#D5DBEC]'
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                Structured
              </button>
              <button
                type="button"
                onClick={() => setViewType('raw')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                  viewType === 'raw'
                    ? 'bg-[#222C4A] text-white'
                    : 'text-[#8F9BB8] hover:text-[#D5DBEC]'
                }`}
              >
                <Code2 className="h-3.5 w-3.5" />
                Raw Plain Text
              </button>
            </div>

            <button
              type="button"
              onClick={() => setResolveVars((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                resolveVars
                  ? 'border-[#69E6CF]/50 bg-[#69E6CF]/15 text-[#69E6CF]'
                  : 'border-[#27314D] bg-[#13192D] text-[#9BA7C4] hover:text-white'
              }`}
            >
              <span>{resolveVars ? 'Live ${...} Resolved' : 'Resolve ${...} Context'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowContextForm((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#27314D] bg-[#13192D] px-2.5 py-1 text-xs font-medium text-[#9BA7C4] transition hover:text-white cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Edit Context Values
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#8D99B6]">
            {prevMode && (
              <button
                type="button"
                onClick={() => onSelectMode(prevMode)}
                className="rounded-md border border-[#27314D] bg-[#13192D] px-2 py-1 hover:border-[#3E4C73] hover:text-white cursor-pointer"
              >
                ← {prevMode.id} {prevMode.name}
              </button>
            )}
            {nextMode && (
              <button
                type="button"
                onClick={() => onSelectMode(nextMode)}
                className="rounded-md border border-[#27314D] bg-[#13192D] px-2 py-1 hover:border-[#3E4C73] hover:text-white cursor-pointer"
              >
                {nextMode.id} {nextMode.name} →
              </button>
            )}
          </div>
        </div>

        {/* Optional Context Editor Drawer */}
        {showContextForm && (
          <div className="border-b border-[#242D47] bg-[#12182C] px-5 py-3.5">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-medium text-[#D5DBEC]">
                Customize <code className="font-mono text-[#69E6CF]">${'{...}'}</code> context
                variables (applied when &ldquo;Resolve Context&rdquo; is toggled on)
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setContextValues(DEFAULT_CONTEXT_VALUES);
                    setResolveVars(true);
                  }}
                  className="text-xs text-[#69E6CF] hover:underline cursor-pointer"
                >
                  Reset defaults & apply
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-5">
              {(
                [
                  ['userName', 'User Name'],
                  ['userEmail', 'User Email'],
                  ['location', 'Location'],
                  ['timezone', 'Timezone'],
                  ['os', 'OS'],
                  ['openApps', 'Open Apps'],
                  ['currentTime', 'Current Time'],
                ] as Array<[keyof ContextValues, string]>
              ).map(([field, label]) => (
                <label key={field} className="block">
                  <span className="mb-1 block font-mono text-[10px] uppercase tracking-wider text-[#8C98B5]">
                    {label}
                  </span>
                  <input
                    type="text"
                    value={contextValues[field]}
                    onChange={(e) => {
                      setContextValues((prev) => ({ ...prev, [field]: e.target.value }));
                      if (!resolveVars) setResolveVars(true);
                    }}
                    className="w-full rounded-md border border-[#2B3554] bg-[#0B1020] px-2.5 py-1 text-xs text-[#F4F1FF] focus:border-[#A79BFF] focus:outline-none"
                  />
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex min-h-0 flex-1 overflow-hidden">
          {/* Sidebar Navigation (Structured Mode) */}
          {viewType === 'structured' && (
            <aside className="hidden w-64 shrink-0 flex-col border-r border-[#202942] bg-[#0C1020] p-4 md:flex overflow-y-auto">
              <div className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-[#7F8BA8]">
                Prompt Sections ({sections.length})
              </div>
              <nav className="space-y-1">
                {sections.map((sec) => {
                  const isActive = activeSectionId === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => scrollToSection(sec.id)}
                      className={`w-full rounded-lg px-2.5 py-1.5 text-left text-xs transition cursor-pointer ${
                        isActive
                          ? 'bg-[#1A223D] font-semibold text-white border border-[#2F3B61]'
                          : 'text-[#96A2BF] hover:bg-[#141A30] hover:text-[#E2E8F6]'
                      }`}
                    >
                      <span className="line-clamp-1">{sec.title}</span>
                    </button>
                  );
                })}
              </nav>

              {mode.examples.length > 0 && (
                <div className="mt-6 border-t border-[#202942] pt-4">
                  <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#7F8BA8]">
                    Sample Dialogue
                  </div>
                  <div className="space-y-2.5">
                    {mode.examples.slice(0, 2).map((ex, i) => (
                      <div
                        key={i}
                        className="rounded-lg border border-[#232D49] bg-[#12182D] p-2.5 text-[11px]"
                      >
                        <div className="text-[#8E9BB8]">&ldquo;{ex.user}&rdquo;</div>
                        <div style={{ color: mode.accent }} className="mt-1 font-medium">
                          &ldquo;{ex.era}&rdquo;
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          )}

          {/* Prompt Body */}
          <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8">
            {viewType === 'raw' ? (
              <pre className="whitespace-pre-wrap break-words rounded-xl border border-[#252F4B] bg-[#0B0F1E] p-5 font-mono text-xs leading-relaxed text-[#CBD4E8]">
                {effectiveMarkdown}
              </pre>
            ) : (
              <div className="mx-auto max-w-3xl space-y-6">
                {sections.map((sec) => (
                  <section
                    key={sec.id}
                    id={`prompt-sec-${sec.id}`}
                    className="rounded-xl border border-[#232D49] bg-[#12172B]/75 p-5"
                  >
                    <h3
                      style={{ color: sec.level === 1 ? mode.accent : '#F4F1FF' }}
                      className="mb-3 border-b border-[#232D4A] pb-2 text-base font-bold tracking-tight"
                    >
                      {sec.title}
                    </h3>
                    <MarkdownRenderer content={sec.content} accent={mode.accent} />
                  </section>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
