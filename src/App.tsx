import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  LayoutGrid,
  List,
  MessageSquareQuote,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { ERA_MODES, EraMode, README_ASSETS } from './data/prompts';
import { PromptInspector } from './components/PromptInspector';

type CategoryFilter =
  | 'All'
  | 'Companion & Warm'
  | 'Witty & Playful'
  | 'Focused & Analytical'
  | 'Expressive & Creative';

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Companion & Warm',
  'Witty & Playful',
  'Focused & Analytical',
  'Expressive & Creative',
];

const ARCHITECTURE_LAYERS = [
  {
    layer: 'Personality',
    description:
      'A distinct voice, relationship stance, humor, emotional calibration, boundaries, and sample exchanges.',
    accent: '#62E2CB',
  },
  {
    layer: 'Language',
    description:
      "Instructions to follow the user's current language on every turn, including natural mixed-language conversation.",
    accent: '#A79BFF',
  },
  {
    layer: 'Voice behavior',
    description:
      'Response-length rules, interruption handling, silence rules, and concise action confirmations.',
    accent: '#FF86B7',
  },
  {
    layer: 'Tools and workflows',
    description:
      'Routing instructions for search, coding, files, presentations, media, PC/mobile control, and connected services.',
    accent: '#FFCE76',
  },
  {
    layer: 'Live context',
    description:
      'Placeholders for the user, location, system status, installed/running apps, and current time.',
    accent: '#75D8F2',
  },
];

export function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [selectedMode, setSelectedMode] = useState<EraMode | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedClone, setCopiedClone] = useState(false);

  const filteredModes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ERA_MODES.filter((mode) => {
      if (category !== 'All' && mode.category !== category) return false;
      if (!q) return true;
      return (
        mode.id.includes(q) ||
        mode.name.toLowerCase().includes(q) ||
        mode.tagline.toLowerCase().includes(q) ||
        mode.traits.some((t) => t.toLowerCase().includes(q)) ||
        mode.personalitySection.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, category]);

  const handleQuickCopy = async (
    e: React.MouseEvent,
    mode: EraMode
  ) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(mode.rawMarkdown);
      setCopiedId(mode.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setSelectedMode(mode);
    }
  };

  const handleCopyClone = async () => {
    const cmd = 'git clone https://github.com/SailikNanda/ERA-System-Prompts.git\ncd ERA-System-Prompts';
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedClone(true);
      setTimeout(() => setCopiedClone(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#0B0F1E] text-[#F4F1FF]">
      {/* Sticky Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#1E2640] bg-[#0B0F1E]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#F4F1FF]">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#A79BFF]/40 bg-[#A79BFF]/15 font-mono text-xs font-bold text-[#C8BAFF]">
              E
            </span>
            <span>ERA System Prompts</span>
            <span className="hidden rounded-md border border-[#2B3554] bg-[#13192E] px-1.5 py-0.5 font-mono text-[10px] text-[#9AA6C3] sm:inline-block">
              01–20
            </span>
          </a>

          <nav className="flex items-center gap-4 text-xs font-medium text-[#AEB9D0] sm:gap-6 sm:text-sm">
            <a href="#catalog" className="transition hover:text-white">
              Modes
            </a>
            <a href="#compare" className="hidden transition hover:text-white sm:inline">
              Compare Voices
            </a>
            <a href="#usage" className="transition hover:text-white">
              Integrate
            </a>
            <a href="#inside" className="transition hover:text-white">
              Architecture
            </a>
            <a
              href="https://github.com/SailikNanda/ERA-System-Prompts"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-[#2A344D] bg-[#12182D] px-2.5 py-1 text-xs font-medium text-[#D5DBEC] transition hover:border-[#495880] hover:text-white"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-16 px-4 py-8 sm:px-6 sm:py-10">
        {/* Hero & Collection Summary */}
        <section className="space-y-4">
          <div className="overflow-hidden rounded-[28px] shadow-2xl">
            <img
              src={README_ASSETS.heroSvg}
              alt="ERA System Prompts — One agent. Twenty personalities."
              className="block h-auto w-full"
            />
          </div>

          <div className="overflow-hidden rounded-[20px] shadow-lg">
            <img
              src={README_ASSETS.collectionSvg}
              alt="20 complete personalities. ~5.1K words per prompt. English prompt language. Dynamic reply language."
              className="block h-auto w-full"
            />
          </div>
        </section>

        {/* Find Your Mode Catalog */}
        <section id="catalog" className="scroll-mt-20 space-y-6">
          <div className="flex flex-col gap-4 border-b border-[#1E2640] pb-5 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <img src={README_ASSETS.icons.grid} alt="" className="h-5 w-5" />
                <h2 className="text-2xl font-bold tracking-tight text-[#F4F1FF]">
                  Find your mode
                </h2>
              </div>
              <p className="mt-1.5 text-sm text-[#A9B4CE]">
                Each card opens a complete ~19,300-word plain-text system prompt. Pick one personality to use at a time.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Search Box */}
              <div className="relative flex-1 sm:w-64 sm:flex-initial">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7F8BA8]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search mode, trait, or keyword..."
                  className="w-full rounded-xl border border-[#2A344D] bg-[#101526] py-2 pl-9 pr-8 text-sm text-[#F4F1FF] placeholder-[#6E7A99] focus:border-[#A79BFF] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7F8BA8] hover:text-white cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* View Mode Switcher */}
              <div className="inline-flex rounded-xl border border-[#2A344D] bg-[#101526] p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('cards')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                    viewMode === 'cards'
                      ? 'bg-[#202945] text-white'
                      : 'text-[#8D99B6] hover:text-[#D5DBEC]'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  Cards
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('table')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                    viewMode === 'table'
                      ? 'bg-[#202945] text-white'
                      : 'text-[#8D99B6] hover:text-[#D5DBEC]'
                  }`}
                >
                  <List className="h-3.5 w-3.5" />
                  Text Index
                </button>
              </div>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    active
                      ? 'border-[#A79BFF]/60 bg-[#A79BFF]/15 text-[#EDE8FF]'
                      : 'border-[#252E47] bg-[#101526] text-[#9AA6C3] hover:border-[#39466B] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
            <span className="ml-auto font-mono text-xs text-[#7F8BA8]">
              {filteredModes.length} / {ERA_MODES.length} modes
            </span>
          </div>

          {/* Empty State */}
          {filteredModes.length === 0 ? (
            <div className="rounded-2xl border border-[#26304A] bg-[#101526] p-10 text-center">
              <p className="text-sm text-[#B4BDD3]">
                No personality modes matched &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCategory('All');
                }}
                className="mt-3 rounded-lg border border-[#344163] bg-[#171E36] px-3.5 py-1.5 text-xs font-medium text-[#E2E8F6] hover:bg-[#1E2745] cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : viewMode === 'cards' ? (
            /* Visual Mood Card Grid using the repository's SVG artwork */
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredModes.map((mode) => (
                <div
                  key={mode.id}
                  onClick={() => setSelectedMode(mode)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedMode(mode);
                    }
                  }}
                  className="group relative cursor-pointer overflow-hidden rounded-[18px] transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#A79BFF]"
                >
                  <img
                    src={mode.moodSvgUrl}
                    alt={`${mode.id} / ${mode.name} — ${mode.tagline}`}
                    className="block h-auto w-full transition duration-200 group-hover:brightness-110"
                  />

                  {/* Subtle hover quick-copy button */}
                  <button
                    type="button"
                    onClick={(e) => handleQuickCopy(e, mode)}
                    style={{
                      borderColor: `${mode.accent}55`,
                    }}
                    className="absolute right-14 top-3.5 inline-flex items-center gap-1 rounded-lg border bg-[#0E1324]/90 px-2.5 py-1 font-mono text-[11px] font-medium text-[#E6ECFA] opacity-0 backdrop-blur-sm transition group-hover:opacity-100 hover:bg-[#161D36] cursor-pointer"
                    title="Copy full plain-text prompt"
                  >
                    {copiedId === mode.id ? (
                      <>
                        <Check className="h-3 w-3 text-[#69E6CF]" />
                        <span className="text-[#69E6CF]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            /* Text Index Table */
            <div className="overflow-hidden rounded-2xl border border-[#26304A] bg-[#101526]">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#232C46] bg-[#141A30] text-xs font-semibold uppercase tracking-wider text-[#98A4C2]">
                      <th className="px-4 py-3 w-14">#</th>
                      <th className="px-4 py-3">Personality</th>
                      <th className="px-4 py-3">Conversation style</th>
                      <th className="px-4 py-3 hidden sm:table-cell">Traits</th>
                      <th className="px-4 py-3 hidden md:table-cell text-right">Words</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1D253D]">
                    {filteredModes.map((mode) => (
                      <tr
                        key={mode.id}
                        onClick={() => setSelectedMode(mode)}
                        className="cursor-pointer transition hover:bg-[#161D36]"
                      >
                        <td
                          style={{ color: mode.accent }}
                          className="px-4 py-3 font-mono text-xs font-semibold"
                        >
                          {mode.id}
                        </td>
                        <td className="px-4 py-3 font-semibold text-[#F4F1FF]">
                          {mode.name}
                        </td>
                        <td className="px-4 py-3 text-[#B7C1D6]">{mode.tagline}</td>
                        <td className="px-4 py-3 hidden sm:table-cell">
                          <span
                            style={{ color: mode.accent }}
                            className="font-mono text-xs uppercase tracking-wide"
                          >
                            {mode.traits[0]} / {mode.traits[1]}
                          </span>
                        </td>
                        <td className="px-4 py-3 hidden md:table-cell text-right font-mono text-xs text-[#8D99B6]">
                          {mode.wordCount.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={(e) => handleQuickCopy(e, mode)}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#2D3858] bg-[#141B31] px-2.5 py-1 text-xs text-[#D5DBEC] hover:border-[#495A8A] hover:text-white cursor-pointer"
                            >
                              {copiedId === mode.id ? (
                                <Check className="h-3 w-3 text-[#69E6CF]" />
                              ) : (
                                <Copy className="h-3 w-3" />
                              )}
                              {copiedId === mode.id ? 'Copied' : 'Copy'}
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedMode(mode);
                              }}
                              style={{ color: mode.accent }}
                              className="rounded-lg border border-[#2D3858] bg-[#141B31] px-2.5 py-1 text-xs font-medium hover:border-[#495A8A] cursor-pointer"
                            >
                              Open
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>

        {/* Compare Voices Across Modes (Extracted from actual .md files) */}
        <section id="compare" className="scroll-mt-20 space-y-5">
          <div className="flex flex-col gap-2 border-b border-[#1E2640] pb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <MessageSquareQuote className="h-5 w-5 text-[#FF86B7]" />
                <h2 className="text-2xl font-bold tracking-tight text-[#F4F1FF]">
                  Sample responses across modes
                </h2>
              </div>
              <p className="mt-1 text-sm text-[#A9B4CE]">
                Actual example exchanges from the prompt files showing how tone adapts while keeping operational discipline intact.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {ERA_MODES.slice(0, 8).map((mode) => {
              const ex = mode.examples[0];
              if (!ex) return null;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setSelectedMode(mode)}
                  className="flex flex-col justify-between rounded-2xl border border-[#252E49] bg-[#101526] p-4 text-left transition hover:border-[#3D4B73] hover:bg-[#141B31] cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{ color: mode.accent }}
                        className="font-mono text-xs font-semibold"
                      >
                        {mode.id} · {mode.name}
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs text-[#8D99B6]">
                      &ldquo;{ex.user}&rdquo;
                    </p>
                    <p
                      style={{ color: mode.accent }}
                      className="mt-2 text-xs font-medium leading-relaxed"
                    >
                      &ldquo;{ex.era}&rdquo;
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-[#1D253E] font-mono text-[10px] uppercase tracking-wider text-[#7F8BA8]">
                    Inspect full prompt →
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Make It Yours — Usage Guide */}
        <section id="usage" className="scroll-mt-20 space-y-6">
          <div className="flex items-center gap-2.5 border-b border-[#1E2640] pb-4">
            <img src={README_ASSETS.icons.terminal} alt="" className="h-5 w-5" />
            <h2 className="text-2xl font-bold tracking-tight text-[#F4F1FF]">
              Make it yours
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: '01',
                title: 'Choose a mode',
                desc: 'Open any card above to inspect its personality voice, boundaries, and complete plain-text prompt.',
                accent: '#62E2CB',
              },
              {
                step: '02',
                title: 'Use the complete prompt',
                desc: "Integrate one file at your application's system-instruction layer. Each file includes personality, language, voice, and tool protocols.",
                accent: '#A79BFF',
              },
              {
                step: '03',
                title: 'Provide the live context',
                desc: 'Resolve the ${...} expressions with your application’s trusted context-building code before sending the prompt to the model.',
                accent: '#FF86B7',
              },
              {
                step: '04',
                title: 'Check a real conversation',
                desc: 'Try casual dialogue, a language change, and an ordinary tool command to check both tone and task behavior.',
                accent: '#FFCE76',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#252E49] bg-[#101526] p-5"
              >
                <span
                  style={{ color: item.accent }}
                  className="font-mono text-xs font-semibold tracking-wider"
                >
                  STEP {item.step}
                </span>
                <h3 className="mt-2 text-base font-semibold text-[#F4F1FF]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A8B4CE]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border border-[#252E49] bg-[#101526] p-5 lg:col-span-2">
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#A79BFF]" />
                <div className="text-sm leading-relaxed text-[#B7C1D6]">
                  <strong className="text-[#F4F1FF]">Integration note:</strong> These are full
                  prompt templates. A personality-only override field may wrap them inside another
                  full prompt; integrate them according to your host application&apos;s prompt
                  assembly. Plain text files do not evaluate the{' '}
                  <code className="rounded bg-[#182038] px-1.5 py-0.5 font-mono text-xs text-[#71E1CE]">
                    ${'{...}'}
                  </code>{' '}
                  context expressions or implement the referenced tools.
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#252E49] bg-[#101526] p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9BA7C4]">
                  Clone the collection
                </span>
                <button
                  type="button"
                  onClick={handleCopyClone}
                  className="inline-flex items-center gap-1 text-xs text-[#69E6CF] hover:underline cursor-pointer"
                >
                  {copiedClone ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  {copiedClone ? 'Copied' : 'Copy'}
                </button>
              </div>
              <pre className="mt-3 overflow-x-auto rounded-xl border border-[#202942] bg-[#0B0F1E] p-3 font-mono text-[11px] leading-relaxed text-[#C8D0E4]">
                {`git clone https://github.com/SailikNanda/ERA-System-Prompts.git\ncd ERA-System-Prompts`}
              </pre>
            </div>
          </div>
        </section>

        {/* Inside the Files & Dynamic Language */}
        <section id="inside" className="scroll-mt-20 space-y-6">
          <div className="flex items-center gap-2.5 border-b border-[#1E2640] pb-4">
            <img src={README_ASSETS.icons.layers} alt="" className="h-5 w-5" />
            <h2 className="text-2xl font-bold tracking-tight text-[#F4F1FF]">
              Different character. Shared operating instructions.
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#252E49] bg-[#101526]">
            <div className="divide-y divide-[#1D253E]">
              {ARCHITECTURE_LAYERS.map((row) => (
                <div
                  key={row.layer}
                  className="grid grid-cols-1 gap-2 px-5 py-4 sm:grid-cols-4 sm:items-center"
                >
                  <div
                    style={{ color: row.accent }}
                    className="text-sm font-semibold"
                  >
                    {row.layer}
                  </div>
                  <div className="text-sm text-[#B7C1D6] sm:col-span-3">
                    {row.description}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dynamic Language Callout */}
          <div className="rounded-2xl border border-[#2B3654] bg-gradient-to-br from-[#101529] via-[#141328] to-[#211737] p-6">
            <div className="flex items-center gap-2.5">
              <img src={README_ASSETS.icons.globe} alt="" className="h-5 w-5" />
              <h3 className="text-lg font-bold text-[#F4F1FF]">
                Your language sets the conversation
              </h3>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[#C5CEE3]">
              The prompts are written in English. ERA is instructed to answer in the language of
              the user&apos;s current message, adapt when that language changes, and keep the
              selected personality consistent. English tool output and internal context do not
              select the reply language.
            </p>
            <p className="mt-3 rounded-xl border border-[#323B5B] bg-[#0D1223]/80 px-4 py-3 text-sm text-[#D5DBEC]">
              <strong className="text-[#71E1CE]">Try the same question across modes:</strong>{' '}
              &ldquo;I kept putting off my work today. Be honest with me.&rdquo; Then switch your
              language or ask for a practical task to compare the personality and operational
              behavior.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="space-y-4 border-t border-[#1E2640] pt-8 pb-6">
          <div className="overflow-hidden rounded-[20px]">
            <img
              src={README_ASSETS.footerSvg}
              alt="Different personalities. One ERA. Created by Sailik Nanda."
              className="block h-auto w-full"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#9AA6C3] sm:text-sm">
            <a
              href="https://github.com/SailikNanda"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              Creator
            </a>
            <span className="text-[#3A4566]">/</span>
            <a
              href="https://github.com/SailikNanda/ERA-System-Prompts/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              Feedback and ideas
            </a>
            <span className="text-[#3A4566]">/</span>
            <a href="#catalog" className="transition hover:text-white">
              Back to the collection
            </a>
          </div>
        </footer>
      </main>

      {selectedMode && (
        <PromptInspector
          mode={selectedMode}
          allModes={ERA_MODES}
          onSelectMode={(m) => setSelectedMode(m)}
          onClose={() => setSelectedMode(null)}
        />
      )}
    </div>
  );
}

export default App;
