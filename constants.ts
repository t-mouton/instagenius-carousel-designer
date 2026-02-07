import { SlideType, SlideData, BrandIdentity } from './types';

export const FONT_PAIRINGS = [
  { label: 'Editorial', header: 'font-serif', body: 'font-sans' }, // Playfair + Inter
  { label: 'Modern Luxury', header: 'font-bodoni', body: 'font-dm' },
  { label: 'Minimalist', header: 'font-sans', body: 'font-sans' },
  { label: 'Cinematic', header: 'font-cinzel', body: 'font-dm' },
];

export const DEFAULT_BRAND: BrandIdentity = {
  logoText: 'STUDIO NOIR.',
  colors: {
    primary: '#1A1A1A', // Soft Black
    secondary: '#F5F5F0', // Off White / Alabaster
    accent: '#D4C5B0', // Muted Beige/Gold
    background: '#E6E6E1', // Stone Grey
  },
  fonts: FONT_PAIRINGS[0], // Editorial Default
};

// --- IMAGE POOLS BY AESTHETIC ---
// Organized to ensure style consistency within a carousel (e.g., all dark images for a dark carousel)

const IMG_POOL_BEIGE = [
  'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1520052205864-92d242b3a76b?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1538355606623-63b723521b71?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
];

const IMG_POOL_DARK = [
  'https://images.unsplash.com/photo-1494232410451-23c30d1d7b8f?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1618221381711-42ca8ab6e908?auto=format&fit=crop&w=800&q=80', // Dark chair
  'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80', // B&W Film
  'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80', // Dark Mood
  'https://images.unsplash.com/photo-1535905557558-afc4877a26fc?auto=format&fit=crop&w=800&q=80', // Dark Book
  'https://images.unsplash.com/photo-1605218427368-35b88b209d84?auto=format&fit=crop&w=800&q=80', // Dark Stone
  'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80', // Dark Mountains
  'https://images.unsplash.com/photo-1550614000-4b9519e02d8e?auto=format&fit=crop&w=800&q=80', // Dark Editorial
  'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=800&q=80', // Hat Girl
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80', // Fashion Coat
  'https://images.unsplash.com/photo-1531891570158-e71b35a485bc?auto=format&fit=crop&w=800&q=80', // Architecture
  'https://images.unsplash.com/photo-1479030160180-b1860951d6ec?auto=format&fit=crop&w=800&q=80', // B&W Hands
];

const IMG_POOL_NATURE = [
  'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=800&q=80', // Field
  'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=800&q=80', // Water
  'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=800&q=80', // Sky
  'https://images.unsplash.com/photo-1495573429815-46eb622a5786?auto=format&fit=crop&w=800&q=80', // Dried Flower
  'https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?auto=format&fit=crop&w=800&q=80', // Minimal Plant
  'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80', // Green Leaf
  'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?auto=format&fit=crop&w=800&q=80', // Flower
  'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80', // Minimal Interior Green
  'https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?auto=format&fit=crop&w=800&q=80', // Grass
  'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=800&q=80', // Forest
];

const IMG_POOL_FASHION = [
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80', // Model
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80', // Red Shoes
  'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80', // Coffee Hand
  'https://images.unsplash.com/photo-1512331455779-e4d6dd79d10e?auto=format&fit=crop&w=800&q=80', // Camera
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80', // Shopping
  'https://images.unsplash.com/photo-1485230946086-1d99d529a7d4?auto=format&fit=crop&w=800&q=80', // Art Girl
  'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80', // Shirt
  'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80', // Coat
  'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80', // Dress
  'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80', // Fashion
];

const IMG_POOL_TEXTURE = [
  'https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&w=800&q=80', // Stone
  'https://images.unsplash.com/photo-1621193677209-e85e49c7199c?auto=format&fit=crop&w=800&q=80', // Marble
  'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80', // Dark
  'https://images.unsplash.com/photo-1507646227500-4d389b0012be?auto=format&fit=crop&w=800&q=80', // Shadow
  'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80', // Linen
  'https://images.unsplash.com/photo-1604871000636-074fa5117945?auto=format&fit=crop&w=800&q=80', // Paint
  'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80', // Tree Bark
  'https://images.unsplash.com/photo-1454117096348-7820d7554610?auto=format&fit=crop&w=800&q=80', // Keyboard
  'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=800&q=80', // Gold
  'https://images.unsplash.com/photo-1513506003011-3b03c8b6d49b?auto=format&fit=crop&w=800&q=80', // Red
];

const CAROUSEL_TOPICS = [
  "Brand Identity", "Minimalism", "Content Strategy", "Visual Storytelling", "Color Psychology",
  "Typography Rules", "Social Growth", "Mindful Business", "Digital Presence", "Creative Block",
  "Workflow Hacks", "Client Attraction", "Portfolio Tips", "Pricing Power", "Design Trends",
  "Personal Branding", "Authenticity", "Slow Living", "Focus Deeply", "The Art of Rest",
  "Routine Reset", "Habit Formation", "Goal Setting", "Vision Boards", "Networking",
  "Copywriting", "Email Marketing", "Launch Strategy", "Community Building", "Authority",
  "Inspiration", "Moodboarding", "Texture & Tone", "Lighting Basics", "Composition",
  "Mobile Edit", "Filter Guide", "Grid Planning", "Caption Hooks", "Hashtag Logic",
  "Story Ideas", "Reels Guide", "Analytics", "Engagement", "Consistency",
  "Burnout", "Outsourcing", "Scaling Up", "Passive Income", "Legacy"
];

// --- GENERATOR LOGIC ---

const generateSlides = (): SlideData[] => {
  const slides: SlideData[] = [];
  const TOTAL_CAROUSELS = 50;
  
  // Theme rotation
  const THEMES = [
    { bg: '#F5F5F0', text: '#1A1A1A', accent: '#D4C5B0', name: 'Beige', pool: IMG_POOL_BEIGE },
    { bg: '#1A1A1A', text: '#E6E6E1', accent: '#A89F91', name: 'Noir', pool: IMG_POOL_DARK },
    { bg: '#E3E5E3', text: '#2F3E32', accent: '#8F9E91', name: 'Sage', pool: IMG_POOL_NATURE },
    { bg: '#D8D3CD', text: '#2A2A2A', accent: '#8C8C8C', name: 'Taupe', pool: IMG_POOL_TEXTURE },
    { bg: '#5D534A', text: '#F0EBE5', accent: '#D4C5B0', name: 'Cocoa', pool: IMG_POOL_FASHION },
  ];

  let slideCount = 0;

  for (let c = 0; c < TOTAL_CAROUSELS; c++) {
    const topic = CAROUSEL_TOPICS[c] || `Collection ${c + 1}`;
    const theme = THEMES[c % THEMES.length];
    const pool = theme.pool;

    // Select 4 distinct images for this carousel from its designated pool
    // We use modulo with a large prime offset to simulate random selection without repetition in a small set
    const i1 = (c * 4) % pool.length;
    const i2 = (c * 4 + 1) % pool.length;
    const i3 = (c * 4 + 2) % pool.length;
    const i4 = (c * 4 + 3) % pool.length;

    const imgHook = pool[i1];
    const imgIntro = pool[i2];
    const imgDetail = pool[i3];
    const imgEnd = pool[i4];
    
    // Slide 1: HOOK (Distinct Image 1)
    slides.push({
      id: `c${c}-s1`,
      type: SlideType.COVER,
      title: topic,
      subtitle: `Volume .0${c + 1}`,
      content: "Swipe to learn",
      layout: c % 2 === 0 ? 'overlay' : 'split',
      imageShape: c % 3 === 0 ? 'arch' : 'rect',
      backgroundColor: theme.bg,
      textColor: theme.text,
      accentColor: theme.accent,
      imageUrl: imgHook,
      order: slideCount++,
    });

    // Slide 2: PROBLEM / INTRO (Distinct Image 2)
    slides.push({
      id: `c${c}-s2`,
      type: SlideType.CONTENT,
      title: "The Problem",
      subtitle: "Why this matters",
      content: "Most people overlook this simple detail, but it changes everything about how your work is perceived.",
      layout: 'split',
      imageShape: 'rect',
      backgroundColor: theme.name === 'Noir' ? '#000000' : theme.bg,
      textColor: theme.text,
      accentColor: theme.accent,
      imageUrl: imgIntro,
      order: slideCount++,
    });

    // Slide 3: VALUE / LIST (No Image - Graphic)
    slides.push({
      id: `c${c}-s3`,
      type: SlideType.LIST,
      title: "Key Elements",
      subtitle: "The essentials",
      content: "01. Consistency\n02. Quality\n03. Patience\n04. Execution",
      layout: 'minimal',
      imageShape: 'circle',
      backgroundColor: theme.text, // Invert
      textColor: theme.bg,
      accentColor: theme.accent,
      order: slideCount++,
    });

    // Slide 4: PROCESS / DETAIL (Distinct Image 3)
    slides.push({
      id: `c${c}-s4`,
      type: SlideType.CONTENT,
      title: "The Process",
      subtitle: "How to apply it",
      content: "Start small. Refine as you go. Focus on the details that others ignore.",
      layout: 'collage',
      imageShape: 'rect',
      backgroundColor: theme.bg,
      textColor: theme.text,
      accentColor: theme.accent,
      imageUrl: imgDetail,
      order: slideCount++,
    });

    // Slide 5: QUOTE (No Image - Minimal)
    slides.push({
      id: `c${c}-s5`,
      type: SlideType.QUOTE,
      title: "Reminder",
      content: "Simplicity is the ultimate form of sophistication.",
      layout: 'minimal',
      imageShape: 'pill',
      backgroundColor: theme.accent,
      textColor: theme.bg,
      accentColor: theme.text,
      order: slideCount++,
    });

    // Slide 6: CTA (Distinct Image 4)
    slides.push({
      id: `c${c}-s6`,
      type: SlideType.CTA,
      title: "Save This",
      subtitle: "Link in bio",
      content: "Follow for more insights on building a timeless brand.",
      layout: c % 2 === 0 ? 'minimal' : 'split',
      imageShape: 'arch',
      backgroundColor: theme.bg,
      textColor: theme.text,
      accentColor: theme.accent,
      imageUrl: imgEnd,
      order: slideCount++,
    });
  }

  return slides;
};

// EXPORT THE MASSIVE BUNDLE
export const DEFAULT_SLIDES: SlideData[] = generateSlides();

export const STYLE_PRESETS = {
  modern: {
    fontHeader: 'font-display',
    fontBody: 'font-sans',
    colors: ['#0f172a', '#334155', '#475569', '#94a3b8'],
  },
  bold: {
    fontHeader: 'font-sans font-black',
    fontBody: 'font-sans font-medium',
    colors: ['#000000', '#bef264', '#facc15', '#f87171'],
  },
  elegant: {
    fontHeader: 'font-serif',
    fontBody: 'font-sans',
    colors: ['#1A1A1A', '#D4C5B0', '#E6E6E1', '#F5F5F0'],
  }
};