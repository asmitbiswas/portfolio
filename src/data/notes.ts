export interface NoteItem {
  readonly date: string;
  readonly title: string;
  readonly body: string;
}

export const notes: readonly NoteItem[] = [
  {
    date: 'Jan 2027',
    title: 'Why I stripped my portfolio back to basics',
    body: 'I realized fancy gridlines and glowing gradients were hiding the actual work. Simple typography, real projects, and a light/dark theme feel much more like me.',
  },
  {
    date: 'Dec 2026',
    title: 'Building NEXUS & DevVault in public',
    body: 'Both projects are still under construction, but shipping small pieces every week is teaching me way more about state, layout, and speed than tutorials ever did.',
  },
  {
    date: 'Nov 2026',
    title: 'Daily driving Linux for dev work',
    body: 'Switching to Linux made Git, terminal workflows, and local builds click for me. Once you get used to a fast keyboard-first setup, it is hard to go back.',
  },
];
