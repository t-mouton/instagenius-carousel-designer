export enum SlideType {
  COVER = 'COVER',
  CONTENT = 'CONTENT',
  LIST = 'LIST',
  QUOTE = 'QUOTE',
  CTA = 'CTA'
}

export type SlideLayout = 'minimal' | 'overlay' | 'split' | 'collage';
export type ImageShape = 'rect' | 'arch' | 'circle' | 'pill';

export interface SlideData {
  id: string;
  type: SlideType;
  title: string;
  subtitle?: string;
  content?: string;
  imageKeyword?: string; // For placeholder generation
  imageUrl?: string; // Specific URL for high-quality images
  backgroundColor: string;
  textColor: string;
  accentColor: string;
  layout: SlideLayout;
  imageShape?: ImageShape; // New property for editorial shapes
  order: number;
}

export interface BrandIdentity {
  logoText: string;
  logoUrl?: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
  };
  fonts: {
    header: string;
    body: string;
    label: string; // User friendly name for the pairing
  };
}

export interface CarouselBundle {
  id: string;
  name: string;
  topic: string;
  slides: SlideData[];
  globalStyle: 'modern' | 'bold' | 'elegant';
}

export interface GeminiResponse {
  slides: {
    type: string;
    title: string;
    subtitle: string;
    content: string;
    visualKeyword: string;
    hexColor?: string; // Optional override from AI
  }[];
}