export interface SkillItem {
  readonly name: string;
  readonly category: 'Frontend' | 'Language' | 'Styling' | 'Tools';
  readonly color: string;
  readonly svg: string;
  readonly docsUrl?: string;
  readonly docsTitle?: string;
}

export const techStack: readonly SkillItem[] = [
  {
    name: 'Next.js',
    docsUrl: 'https://nextjs.org/docs',
    docsTitle: 'Open Next.js official docs',
    category: 'Frontend',
    color: 'currentColor',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M9 16V8l7.5 10"/><path d="M15 8v5"/></svg>',
  },
  {
    name: 'React',
    docsUrl: 'https://react.dev/learn',
    docsTitle: 'Open React official docs',
    category: 'Frontend',
    color: '#0EA5E9',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)"/></svg>',
  },
  {
    name: 'Astro',
    docsUrl: 'https://docs.astro.build/',
    docsTitle: 'Open Astro official docs',
    category: 'Frontend',
    color: '#F97316',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 16.5 11.2 4.5h1.6l3.7 12"/><path d="M9 13h6"/><path d="M10.5 18.5c.8 1 2.2 1 3 0"/></svg>',
  },
  {
    name: 'TypeScript',
    docsUrl: 'https://www.typescriptlang.org/docs/',
    docsTitle: 'Open TypeScript official docs',
    category: 'Language',
    color: '#3178C6',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8.5 11.5h4M10.5 11.5v5.5"/><path d="M17.5 12.2c-.6-.5-1.4-.7-2.1-.5-.8.2-1.3.8-1.2 1.5.1.8.8 1.1 1.7 1.4.9.3 1.7.6 1.7 1.5 0 .9-.8 1.5-1.8 1.5-.8 0-1.5-.3-2-.8"/></svg>',
  },
  {
    name: 'JavaScript',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    docsTitle: 'Open MDN JavaScript docs',
    category: 'Language',
    color: '#CA8A04',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M11 11.5v4.2a1.5 1.5 0 0 1-2.6 1"/><path d="M17.2 12.2c-.5-.5-1.2-.7-1.9-.5-.7.2-1.2.7-1.1 1.4.1.7.7 1 1.5 1.3.8.3 1.5.6 1.5 1.4 0 .8-.7 1.4-1.6 1.4-.7 0-1.4-.2-1.9-.7"/></svg>',
  },
  {
    name: 'Tailwind',
    docsUrl: 'https://tailwindcss.com/docs',
    docsTitle: 'Open Tailwind CSS official docs',
    category: 'Styling',
    color: '#06B6D4',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 10c1-3 3.2-4 5.5-2.5 1.3.9 2 2 3.3 2.3 1.2.3 2.2-.2 2.7-1.3-1 3-3.2 4-5.5 2.5-1.3-.9-2-2-3.3-2.3-1.2-.3-2.2.2-2.7 1.3Z"/><path d="M4.5 16c1-3 3.2-4 5.5-2.5 1.3.9 2 2 3.3 2.3 1.2.3 2.2-.2 2.7-1.3-1 3-3.2 4-5.5 2.5-1.3-.9-2-2-3.3-2.3-1.2-.3-2.2.2-2.7 1.3Z"/></svg>',
  },
  {
    name: 'CSS',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
    docsTitle: 'Open MDN CSS docs',
    category: 'Styling',
    color: '#2563EB',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 3.5h15l-1.4 14.2L12 20.5l-6.1-2.8L4.5 3.5Z"/><path d="M8.5 8.5h7l-.5 5-3 1-3-1-.2-1.8"/></svg>',
  },
  {
    name: 'Linux',
    docsUrl: 'https://docs.kernel.org/',
    docsTitle: 'Open Linux kernel official docs',
    category: 'Tools',
    color: 'currentColor',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="m7.5 10 2.5 2-2.5 2"/><path d="M12.5 14h4"/></svg>',
  },
  {
    name: 'Git',
    docsUrl: 'https://git-scm.com/doc',
    docsTitle: 'Open Git official documentation',
    category: 'Tools',
    color: '#F05032',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="6" r="2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="9" r="2"/><path d="M7 8v8"/><path d="M7 8c0 3 2 4 8 4"/></svg>',
  },
];
