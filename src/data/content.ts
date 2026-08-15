export type WorldId = 'graphic' | 'web' | 'fashion' | 'visuals' | 'music' | 'video';

export interface World {
  id: WorldId;
  index: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  accent: string;
  accentSoft: string;
  glyph: string;
  skills: string[];
  tools: string[];
  transition: string;
}

export interface Project {
  id: string;
  worldId: WorldId;
  title: string;
  category: string;
  description: string;
  longDescription?: string;
  tools: string[];
  date: string;
  tags?: string[];
  url?: string;
  image: string;
  gallery?: string[];
  notes?: string;
  meta?: { label: string; value: string }[];
}

export const worlds: World[] = [
  {
    id: 'graphic',
    index: '01',
    title: 'Graphic Design',
    subtitle: 'Visual Composition & Typography',
    tagline: 'Posters, branding, layouts — experiments in visual communication.',
    description:
      'A hobby where I experiment with visual composition, posters, branding concepts, social media designs, layouts, and typography. Not client work — just curiosity about what makes an image feel intentional.',
    accent: '#f59e0b',
    accentSoft: 'rgba(245, 158, 11, 0.15)',
    glyph: 'GD',
    skills: ['Visual Composition', 'Typography', 'Branding', 'Creative Direction'],
    tools: ['Photoshop', 'Illustrator', 'Figma', 'Canva'],
    transition: "There's more than static images.",
  },
  {
    id: 'web',
    index: '02',
    title: 'Web / UI / UX',
    subtitle: 'Front-End Experimentation & Interface Design',
    tagline: 'Where my IT side meets my creative side.',
    description:
      'The overlap between my IT interests and creative hobbies — front-end experimentation, interface design, interaction design, responsive layouts, animation, and micro-interactions. This very website is one of those experiments.',
    accent: '#06b6d4',
    accentSoft: 'rgba(6, 182, 212, 0.15)',
    glyph: 'UI',
    skills: ['Front-End', 'Interaction Design', 'Responsive Layouts', 'Micro-interactions'],
    tools: ['React', 'TypeScript', 'Tailwind', 'Figma', 'Vite'],
    transition: 'What happens when design meets AI?',
  },
  {
    id: 'fashion',
    index: '03',
    title: 'AI × Fashion',
    subtitle: 'Tweaked Outfits & Custom Graphic Apparel',
    tagline: 'I tweak clothing ideas, add transformative elements, and design custom graphics to put on garments.',
    description:
      "I don't design fashion from scratch — I take existing clothing and outfit ideas and tweak them creatively. I add new objects or parts that can transform the design itself. Then I draw and create original graphics — 2D cartoons, illustrations, visual elements — and apply them onto the clothes. The result is wearable art that blends fashion with my own illustration style.",
    accent: '#ec4899',
    accentSoft: 'rgba(236, 72, 153, 0.15)',
    glyph: 'AF',
    skills: ['Outfit Tweaking', 'Custom Graphics', '2D Illustration', 'Transformative Design'],
    tools: ['Photoshop', 'Illustrator', 'Procreate', 'Midjourney'],
    transition: 'But what if the image started moving?',
  },
  {
    id: 'visuals',
    index: '04',
    title: 'AI Visual Playground',
    subtitle: 'Surreal Images & Visual Experiments',
    tagline: 'What can I create if I combine imagination with today’s AI tools?',
    description:
      'Images and videos generated with free or accessible AI tools — for entertainment, experimentation, storytelling, and creative exploration. Not commercial work. Just imagination meeting available tools.',
    accent: '#8b5cf6',
    accentSoft: 'rgba(139, 92, 246, 0.15)',
    glyph: 'AV',
    skills: ['Visual Experimentation', 'Surreal Composition', 'Storytelling', 'AI Tool Literacy'],
    tools: ['Midjourney', 'DALL·E', 'Runway', 'Leonardo AI'],
    transition: 'What if it had a soundtrack?',
  },
  {
    id: 'music',
    index: '05',
    title: 'AI Music Lab',
    subtitle: 'Creative Songs & Experiments',
    tagline: 'AI is the instrument; creativity is still the direction.',
    description:
      'Songs created using AI tools combined with my own lyrics, concepts, storytelling, song structures, moods, and stylistic directions. The AI generates sound — the vision, words, and direction are mine.',
    accent: '#a3e635',
    accentSoft: 'rgba(163, 230, 53, 0.15)',
    glyph: 'AM',
    skills: ['Songwriting', 'Creative Direction', 'Storytelling', 'Mood Composition'],
    tools: ['Suno', 'Udio', 'Lyrics by me'],
    transition: 'And what if the story became a film?',
  },
  {
    id: 'video',
    index: '06',
    title: 'Video Lab',
    subtitle: 'Subtitles, Editing & Encoding',
    tagline: 'Subtitle editing, synchronization, styling, and video encoding experiments.',
    description:
      'My hobby of subtitle editing, synchronization, styling, video editing experiments, and media processing — movie and series-related media workflows. Cinema meets editing-suite aesthetics.',
    accent: '#f43f5e',
    accentSoft: 'rgba(244, 63, 94, 0.15)',
    glyph: 'VL',
    skills: ['Subtitle Editing', 'Timing & Sync', 'Video Encoding', 'Media Processing'],
    tools: ['Aegisub', 'FFmpeg', 'HandBrake', 'Premiere'],
    transition: '',
  },
];

export const projects: Project[] = [
  // Graphic Design
  {
    id: 'gd-1',
    worldId: 'graphic',
    title: 'Urban Poster Series',
    category: 'Poster Design',
    description: 'A series of experimental posters exploring bold typography and asymmetric layouts.',
    tools: ['Photoshop', 'Illustrator'],
    date: '2025',
    image: 'https://images.pexels.com/photos/4088095/pexels-photo-4088095.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['poster', 'typography', 'experiment'],
  },
  {
    id: 'gd-2',
    worldId: 'graphic',
    title: 'Bulletin Wall Study',
    category: 'Composition',
    description: 'Layered urban bulletin board as a study in visual density and contrast.',
    tools: ['Photoshop'],
    date: '2025',
    image: 'https://images.pexels.com/photos/3964576/pexels-photo-3964576.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['composition', 'urban'],
  },
  {
    id: 'gd-3',
    worldId: 'graphic',
    title: 'CONCEPT Layout',
    category: 'Editorial Layout',
    description: 'Cut-out letterforms on striped backgrounds — an editorial layout experiment.',
    tools: ['Illustrator'],
    date: '2024',
    image: 'https://images.pexels.com/photos/38773742/pexels-photo-38773742.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['editorial', 'layout'],
  },
  {
    id: 'gd-4',
    worldId: 'graphic',
    title: 'Street Art Collage',
    category: 'Mixed Media',
    description: 'Torn-poster textures and street art motifs composed into a single visual statement.',
    tools: ['Photoshop'],
    date: '2024',
    image: 'https://images.pexels.com/photos/38829375/pexels-photo-38829375.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['collage', 'texture'],
  },

  // Web / UI / UX
  {
    id: 'web-1',
    worldId: 'web',
    title: 'Interface Fragments',
    category: 'UI Concept',
    description: 'A study of floating interface fragments and wireframe elements in motion.',
    tools: ['Figma', 'React'],
    date: '2025',
    image: 'https://images.pexels.com/photos/27141313/pexels-photo-27141313.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['ui', 'wireframe', 'concept'],
  },
  {
    id: 'web-2',
    worldId: 'web',
    title: 'Code as Texture',
    category: 'Front-End Experiment',
    description: 'Source code treated as a visual texture behind translucent UI layers.',
    tools: ['React', 'TypeScript', 'Tailwind'],
    date: '2025',
    image: 'https://images.pexels.com/photos/330771/pexels-photo-330771.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['frontend', 'experiment'],
  },
  {
    id: 'web-3',
    worldId: 'web',
    title: 'Cyber Landscape UI',
    category: 'Interaction Design',
    description: 'A futuristic control-panel concept layered over a digital matrix backdrop.',
    tools: ['Figma', 'React'],
    date: '2024',
    image: 'https://images.pexels.com/photos/30547584/pexels-photo-30547584.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['interaction', 'futuristic'],
  },

  // AI × Fashion
  {
    id: 'fa-1',
    worldId: 'fashion',
    title: 'Moody Studio Tweaks',
    category: 'Outfit Tweaks',
    description: 'An existing outfit reimagined — tweaked styling with custom graphic overlays applied to the garment.',
    tools: ['Photoshop', 'Illustrator'],
    date: '2025',
    image: 'https://images.pexels.com/photos/1066171/pexels-photo-1066171.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['outfit-tweak', 'custom-graphics'],
    meta: [
      { label: 'Process', value: 'Tweaked + Illustrated' },
      { label: 'Graphics', value: 'Original 2D art' },
    ],
  },
  {
    id: 'fa-2',
    worldId: 'fashion',
    title: 'Red Light Transform',
    category: 'Transformative Design',
    description: 'A clothing concept where I added a transformative element — a new structural part that changes the silhouette entirely.',
    tools: ['Photoshop', 'Procreate'],
    date: '2025',
    image: 'https://images.pexels.com/photos/33714925/pexels-photo-33714925.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['transform', 'structural'],
    meta: [
      { label: 'Process', value: 'Tweaked + Transformed' },
      { label: 'Added', value: 'New structural part' },
    ],
  },
  {
    id: 'fa-3',
    worldId: 'fashion',
    title: 'Illustrated Blazer',
    category: 'Custom Graphic Apparel',
    description: 'A blazer concept where I drew custom 2D cartoon graphics and applied them directly onto the garment surface.',
    tools: ['Illustrator', 'Procreate'],
    date: '2024',
    image: 'https://images.pexels.com/photos/38898771/pexels-photo-38898771.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['illustration', '2d-cartoon', 'apparel'],
    meta: [
      { label: 'Process', value: 'Hand-drawn graphics' },
      { label: 'Style', value: '2D cartoon' },
    ],
  },
  {
    id: 'fa-4',
    worldId: 'fashion',
    title: 'Graphic Suit Overlay',
    category: 'Custom Graphic Apparel',
    description: 'A suit concept with original visual elements and illustrations layered onto the fabric — wearable art.',
    tools: ['Photoshop', 'Illustrator'],
    date: '2024',
    image: 'https://images.pexels.com/photos/20387329/pexels-photo-20387329.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['illustration', 'wearable-art'],
    meta: [
      { label: 'Process', value: 'Tweaked + Illustrated' },
      { label: 'Graphics', value: 'Original art elements' },
    ],
  },

  // AI Visuals
  {
    id: 'av-1',
    worldId: 'visuals',
    title: 'Surreal Mountains',
    category: 'Surreal Scene',
    description: 'A digital render of impossible mountains and sea — pure visual exploration.',
    tools: ['Midjourney'],
    date: '2025',
    image: 'https://images.pexels.com/photos/10109585/pexels-photo-10109585.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['surreal', 'landscape'],
  },
  {
    id: 'av-2',
    worldId: 'visuals',
    title: 'Fluid Waves',
    category: 'Abstract',
    description: 'Abstract fluid waves with a pastel palette — an experiment in soft motion.',
    tools: ['Leonardo AI'],
    date: '2025',
    image: 'https://images.pexels.com/photos/12833265/pexels-photo-12833265.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['abstract', 'fluid'],
  },
  {
    id: 'av-3',
    worldId: 'visuals',
    title: 'Ripple Sphere',
    category: 'Geometric',
    description: 'Grayscale geometric scene with dramatic ripples — a study in light and form.',
    tools: ['Midjourney'],
    date: '2024',
    image: 'https://images.pexels.com/photos/29764258/pexels-photo-29764258.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['geometric', 'monochrome'],
  },
  {
    id: 'av-4',
    worldId: 'visuals',
    title: 'Crimson Wave',
    category: 'Abstract',
    description: 'A vibrant 3D wave in deep red — an experiment in color and surface.',
    tools: ['Runway', 'Midjourney'],
    date: '2024',
    image: 'https://images.pexels.com/photos/33978450/pexels-photo-33978450.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['abstract', '3d'],
  },

  // AI Music
  {
    id: 'mu-1',
    worldId: 'music',
    title: 'Neon Static',
    category: 'Electronic',
    description: 'An electronic experiment built around a lyric about cities that never sleep.',
    tools: ['Suno', 'Lyrics by me'],
    date: '2025',
    image: 'https://images.pexels.com/photos/6199739/pexels-photo-6199739.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['electronic', 'urban'],
    meta: [
      { label: 'Genre', value: 'Electronic' },
      { label: 'Mood', value: 'Nocturnal' },
    ],
  },
  {
    id: 'mu-2',
    worldId: 'music',
    title: 'Light Trails',
    category: 'Synthwave',
    description: 'Neon light trails as visual inspiration for a synthwave lyric concept.',
    tools: ['Udio', 'Lyrics by me'],
    date: '2025',
    image: 'https://images.pexels.com/photos/11518798/pexels-photo-11518798.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['synthwave', 'neon'],
    meta: [
      { label: 'Genre', value: 'Synthwave' },
      { label: 'Mood', value: 'Nostalgic' },
    ],
  },
  {
    id: 'mu-3',
    worldId: 'music',
    title: 'Binary Soul',
    category: 'Experimental',
    description: 'A playful experiment blending digital-matrix imagery with a soul-style lyric.',
    tools: ['Suno', 'Lyrics by me'],
    date: '2024',
    image: 'https://images.pexels.com/photos/26765065/pexels-photo-26765065.png?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['experimental', 'digital'],
    meta: [
      { label: 'Genre', value: 'Experimental' },
      { label: 'Mood', value: 'Playful' },
    ],
  },

  // Video Lab
  {
    id: 'vl-1',
    worldId: 'video',
    title: 'Cinema Frame Study',
    category: 'Subtitle Styling',
    description: 'A cinematic frame with synchronized subtitle lines — a timing and styling experiment.',
    tools: ['Aegisub', 'FFmpeg'],
    date: '2025',
    image: 'https://images.pexels.com/photos/7991500/pexels-photo-7991500.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['subtitle', 'cinema'],
    meta: [
      { label: 'Format', value: 'ASS / SRT' },
      { label: 'Resolution', value: '1080p' },
    ],
  },
  {
    id: 'vl-2',
    worldId: 'video',
    title: 'Theater Marquee',
    category: 'Encoding',
    description: 'Encoding experiment inspired by illuminated theater marquees at night.',
    tools: ['HandBrake', 'FFmpeg'],
    date: '2025',
    image: 'https://images.pexels.com/photos/2927607/pexels-photo-2927607.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['encoding', 'cinema'],
    meta: [
      { label: 'Codec', value: 'H.264' },
      { label: 'Container', value: 'MKV' },
    ],
  },
  {
    id: 'vl-3',
    worldId: 'video',
    title: 'Camera Rig Workflow',
    category: 'Media Processing',
    description: 'A media-processing experiment around advanced camera rig footage and color workflows.',
    tools: ['Premiere', 'FFmpeg'],
    date: '2024',
    image: 'https://images.pexels.com/photos/7212455/pexels-photo-7212455.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['processing', 'color'],
    meta: [
      { label: 'Format', value: 'ProRes' },
      { label: 'Resolution', value: '4K' },
    ],
  },
];

export const navItems = [
  { label: 'Home', target: 'hero' },
  { label: 'Worlds', target: 'worlds-intro' },
  { label: 'Creations', target: 'world-graphic' },
  { label: 'About', target: 'about' },
  { label: 'Contact', target: 'contact' },
] as const;