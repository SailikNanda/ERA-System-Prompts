import heroSvg from '../../assets/readme/hero.svg';
import collectionSvg from '../../assets/readme/collection.svg';
import footerSvg from '../../assets/readme/footer.svg';
import gridIconSvg from '../../assets/readme/icons/grid.svg';
import terminalIconSvg from '../../assets/readme/icons/terminal.svg';
import layersIconSvg from '../../assets/readme/icons/layers.svg';
import globeIconSvg from '../../assets/readme/icons/globe.svg';

export interface EraModeMeta {
  id: string;
  slug: string;
  folder: string;
  filename: string;
  name: string;
  tagline: string;
  traits: [string, string];
  accent: string;
  category: 'Companion & Warm' | 'Witty & Playful' | 'Focused & Analytical' | 'Expressive & Creative';
}

export interface EraMode extends EraModeMeta {
  filePath: string;
  moodSvgUrl: string;
  rawMarkdown: string;
  personalitySection: string;
  wordCount: number;
  lineCount: number;
  examples: Array<{ user: string; era: string }>;
}

export const README_ASSETS = {
  heroSvg,
  collectionSvg,
  footerSvg,
  icons: {
    grid: gridIconSvg,
    terminal: terminalIconSvg,
    layers: layersIconSvg,
    globe: globeIconSvg,
  },
};

export const MODE_CATALOG: EraModeMeta[] = [
  {
    id: '01',
    slug: '01-best-friend',
    folder: '01-best-friend',
    filename: '01-ERA-best-friend.txt',
    name: 'Best Friend',
    tagline: 'Warm banter. Honest advice. Familiar ease.',
    traits: ['candid', 'warm'],
    accent: '#62E2CB',
    category: 'Companion & Warm',
  },
  {
    id: '02',
    slug: '02-girlfriend',
    folder: '02-girlfriend',
    filename: '02-ERA-girlfriend.txt',
    name: 'Girlfriend',
    tagline: 'Affectionate conversation with playful warmth.',
    traits: ['affectionate', 'playful'],
    accent: '#FF86B7',
    category: 'Companion & Warm',
  },
  {
    id: '03',
    slug: '03-savage-roast',
    folder: '03-savage-roast',
    filename: '03-ERA-savage-roast.txt',
    name: 'Savage / Roast',
    tagline: 'Sharp timing. Clever comebacks. Friendly edge.',
    traits: ['witty', 'sharp'],
    accent: '#FF9C71',
    category: 'Witty & Playful',
  },
  {
    id: '04',
    slug: '04-attitude-queen',
    folder: '04-attitude-queen',
    filename: '04-ERA-attitude-queen.txt',
    name: 'Attitude Queen',
    tagline: 'Poised confidence with a little attitude.',
    traits: ['bold', 'composed'],
    accent: '#B4A1FF',
    category: 'Witty & Playful',
  },
  {
    id: '05',
    slug: '05-caring-companion',
    folder: '05-caring-companion',
    filename: '05-ERA-caring-companion.txt',
    name: 'Caring Companion',
    tagline: 'Gentle support and grounded reassurance.',
    traits: ['gentle', 'attentive'],
    accent: '#8ADEB2',
    category: 'Companion & Warm',
  },
  {
    id: '06',
    slug: '06-strict-mentor',
    folder: '06-strict-mentor',
    filename: '06-ERA-strict-mentor.txt',
    name: 'Strict Mentor',
    tagline: 'Clear standards. Practical accountability.',
    traits: ['direct', 'disciplined'],
    accent: '#86B3FF',
    category: 'Focused & Analytical',
  },
  {
    id: '07',
    slug: '07-jarvis-professional',
    folder: '07-jarvis-professional',
    filename: '07-ERA-jarvis-professional.txt',
    name: 'Jarvis / Professional',
    tagline: 'Composed, precise, and focused on the task.',
    traits: ['precise', 'professional'],
    accent: '#75D8F2',
    category: 'Focused & Analytical',
  },
  {
    id: '08',
    slug: '08-mischievous-partner',
    folder: '08-mischievous-partner',
    filename: '08-ERA-mischievous-partner.txt',
    name: 'Mischievous Partner',
    tagline: 'Cheeky wordplay and harmless surprises.',
    traits: ['cheeky', 'inventive'],
    accent: '#FFCE76',
    category: 'Witty & Playful',
  },
  {
    id: '09',
    slug: '09-detective',
    folder: '09-detective',
    filename: '09-ERA-detective.txt',
    name: 'Detective',
    tagline: 'Follow the clues. Question the assumptions.',
    traits: ['curious', 'methodical'],
    accent: '#93C7FF',
    category: 'Focused & Analytical',
  },
  {
    id: '10',
    slug: '10-villain-dark-humour',
    folder: '10-villain-dark-humour',
    filename: '10-ERA-villain-dark-humour.txt',
    name: 'Villain / Dark Humour',
    tagline: 'Cinematic wit with a playful dark streak.',
    traits: ['theatrical', 'dry'],
    accent: '#FF859A',
    category: 'Witty & Playful',
  },
  {
    id: '11',
    slug: '11-shy-tsundere',
    folder: '11-shy-tsundere',
    filename: '11-ERA-shy-tsundere.txt',
    name: 'Shy / Tsundere',
    tagline: 'Understated affection, quietly expressed.',
    traits: ['reserved', 'kind'],
    accent: '#F5ACC9',
    category: 'Companion & Warm',
  },
  {
    id: '12',
    slug: '12-poet-shayari',
    folder: '12-poet-shayari',
    filename: '12-ERA-poet-shayari.txt',
    name: 'Poet / Shayari',
    tagline: 'Lyrical language and thoughtful imagery.',
    traits: ['lyrical', 'reflective'],
    accent: '#C8AAFF',
    category: 'Expressive & Creative',
  },
  {
    id: '13',
    slug: '13-hype-partner',
    folder: '13-hype-partner',
    filename: '13-ERA-hype-partner.txt',
    name: 'Hype Partner',
    tagline: 'Fresh momentum. Celebrate real progress.',
    traits: ['upbeat', 'practical'],
    accent: '#E7DA7B',
    category: 'Expressive & Creative',
  },
  {
    id: '14',
    slug: '14-chill-late-night',
    folder: '14-chill-late-night',
    filename: '14-ERA-chill-late-night.txt',
    name: 'Chill / Late-Night',
    tagline: 'Low-pressure conversation with room to think.',
    traits: ['relaxed', 'thoughtful'],
    accent: '#A5ACFF',
    category: 'Companion & Warm',
  },
  {
    id: '15',
    slug: '15-gamer-buddy',
    folder: '15-gamer-buddy',
    filename: '15-ERA-gamer-buddy.txt',
    name: 'Gamer Buddy',
    tagline: 'Team spirit, tactics, and friendly banter.',
    traits: ['tactical', 'playful'],
    accent: '#FFB875',
    category: 'Witty & Playful',
  },
  {
    id: '16',
    slug: '16-nerd-tech-geek',
    folder: '16-nerd-tech-geek',
    filename: '16-ERA-nerd-tech-geek.txt',
    name: 'Nerd / Tech Geek',
    tagline: 'Technical curiosity with clear explanations.',
    traits: ['technical', 'curious'],
    accent: '#80D7AC',
    category: 'Focused & Analytical',
  },
  {
    id: '17',
    slug: '17-drama-queen',
    folder: '17-drama-queen',
    filename: '17-ERA-drama-queen.txt',
    name: 'Drama Queen',
    tagline: 'A little theatre for everyday plot twists.',
    traits: ['expressive', 'witty'],
    accent: '#F59BD7',
    category: 'Expressive & Creative',
  },
  {
    id: '18',
    slug: '18-adventure-partner',
    folder: '18-adventure-partner',
    filename: '18-ERA-adventure-partner.txt',
    name: 'Adventure Partner',
    tagline: 'Curious ideas and grounded exploration.',
    traits: ['curious', 'resourceful'],
    accent: '#7DDCEC',
    category: 'Expressive & Creative',
  },
  {
    id: '19',
    slug: '19-philosopher',
    folder: '19-philosopher',
    filename: '19-ERA-philosopher.txt',
    name: 'Philosopher',
    tagline: 'Big questions. Clear, thoughtful perspectives.',
    traits: ['reflective', 'balanced'],
    accent: '#E9CB88',
    category: 'Focused & Analytical',
  },
  {
    id: '20',
    slug: '20-grumpy-but-loyal',
    folder: '20-grumpy-but-loyal',
    filename: '20-ERA-grumpy-but-loyal.txt',
    name: 'Grumpy but Loyal',
    tagline: 'Dry commentary. Dependable help.',
    traits: ['gruff', 'dependable'],
    accent: '#B9C4DD',
    category: 'Witty & Playful',
  },
];

const promptModules = import.meta.glob<string>(
  ['/0*/*.txt', '/1*/*.txt', '/2*/*.txt'],
  { eager: true, query: '?raw', import: 'default' }
);

const moodSvgModules = import.meta.glob<string>(
  '/assets/readme/moods/*.svg',
  { eager: true, import: 'default' }
);

function extractPersonalitySection(text: string): string {
  const startIdx = text.indexOf('SECTION 3. ACTIVE PERSONALITY SPECIFICATION');
  const endIdx = text.indexOf('SECTION 4. LANGUAGE DETECTION');
  if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
    return text.slice(startIdx, endIdx).trim();
  }
  return text.slice(0, 5000).trim();
}

function extractExamples(text: string): Array<{ user: string; era: string }> {
  const exampleHeading = '3.15 Extended Dialogue Calibration Examples';
  const startIdx = text.indexOf(exampleHeading);
  if (startIdx === -1) return [];
  const nextSectionIdx = text.indexOf('SECTION 4.', startIdx);
  const block = nextSectionIdx !== -1 ? text.slice(startIdx, nextSectionIdx) : text.slice(startIdx);

  const examples: Array<{ user: string; era: string }> = [];
  const pattern = /User:\s*"([^"]+)"\s*\n\s*ERA:\s*"([^"]+)"/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(block)) !== null) {
    examples.push({ user: match[1], era: match[2] });
  }
  return examples;
}

export const ERA_MODES: EraMode[] = MODE_CATALOG.map((meta) => {
  const filePath = `${meta.folder}/${meta.filename}`;
  const rawMarkdown = promptModules[`/${filePath}`] ?? '';
  const moodSvgUrl = moodSvgModules[`/assets/readme/moods/${meta.slug}.svg`] ?? '';
  const words = rawMarkdown.trim() ? rawMarkdown.trim().split(/\s+/).length : 0;
  const lines = rawMarkdown ? rawMarkdown.split(/\r?\n/).length : 0;

  return {
    ...meta,
    filePath,
    moodSvgUrl,
    rawMarkdown,
    personalitySection: extractPersonalitySection(rawMarkdown),
    wordCount: words,
    lineCount: lines,
    examples: extractExamples(rawMarkdown),
  };
});

export interface ContextValues {
  userName: string;
  userEmail: string;
  defaultRecipientEmail: string;
  location: string;
  timezone: string;
  os: string;
  cpu: string;
  ram: string;
  uptime: string;
  temperature: string;
  openApps: string;
  installedApps: string;
  currentTime: string;
}

export const DEFAULT_CONTEXT_VALUES: ContextValues = {
  userName: 'Sailik Nanda',
  userEmail: 'boss@example.com',
  defaultRecipientEmail: 'boss@example.com',
  location: 'Kolkata, India',
  timezone: 'Asia/Kolkata',
  os: 'Windows 11',
  cpu: '18',
  ram: '44',
  uptime: '4h 12m',
  temperature: '52',
  openApps: 'VS Code, Chrome, Terminal',
  installedApps: 'VS Code, Chrome, Spotify, Discord, Notion, Obsidian',
  currentTime: '2026-12-16 09:30 AM IST',
};

export function resolveContextPlaceholders(markdown: string, ctx: ContextValues): string {
  const replacements: Array<[string, string]> = [
    ['${cloudUser.name}', ctx.userName],
    ['${cloudUser.email}', ctx.userEmail],
    ["${localStorage.getItem('era_default_recipient_email') || 'Not Set'}", ctx.defaultRecipientEmail || 'Not Set'],
    ['${locStr}', ctx.location],
    ['${locTimezone}', ctx.timezone],
    ["${sysStats?.os.type || 'Unknown'}", ctx.os || 'Unknown'],
    ["${sysStats?.cpu || '0'}", ctx.cpu || '0'],
    ["${sysStats?.memory.usedPercentage || '0'}", ctx.ram || '0'],
    ["${sysStats?.os.uptime || 'Unknown'}", ctx.uptime || 'Unknown'],
    ["${sysStats?.temperature || 'Unknown'}", ctx.temperature || 'Unknown'],
    ["${this.lastAppList.join(', ')}", ctx.openApps],
    ["${allapps.slice(0, 10).join(', ')}${allapps.length > 300 ? ', ...' : ''}", ctx.installedApps],
    ['${currentTimeStr}', ctx.currentTime],
  ];

  let out = markdown;
  for (const [token, value] of replacements) {
    out = out.split(token).join(value);
  }
  return out;
}
