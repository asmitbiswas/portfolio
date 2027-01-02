export interface MusicFocus {
  readonly label: string;
  readonly title: string;
  readonly detail: string;
}

export const musicProfile = {
  eyebrow: 'sound & strings',
  headline: 'Chasing emotional solos, midnight melodies, and heavy basslines.',
  intro:
    'Beyond the screen, I am an aspiring guitarist, composer, and music producer. My journey started on acoustic guitar—learning how a single phrase can carry emotion—and now pulls me toward electric guitar tones, atmospheric arrangements, and original compositions.',
  ambition:
    'The goal is simple: blend the raw feeling of an emotional guitar solo with the weight of modern production to create original music that feels like a late-night soundtrack.',
  tags: [
    'acoustic guitar',
    'electric guitar',
    'emotional solos',
    'anime ost',
    'alternative',
    'phonk & funk',
    'music production',
  ],
  focuses: [
    {
      label: 'strings',
      title: 'Acoustic roots, electric horizon',
      detail:
        'Practicing dynamics and phrasing on acoustic guitar while exploring expressive bends, sustain, and lead tones on electric.',
    },
    {
      label: 'melody',
      title: 'Atmospheric & anime-inspired',
      detail:
        'Drawn to cinematic progressions, alternative textures, and anime-inspired soundtracks that tell a story without words.',
    },
    {
      label: 'low end',
      title: 'Bass-driven phonk, funk & production',
      detail:
        'Experimenting with DAWs, tight drum pockets, and heavy sub-bass grooves on the path to releasing original tracks.',
    },
  ] satisfies readonly MusicFocus[],
} as const;
