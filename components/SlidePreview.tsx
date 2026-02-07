import React from 'react';
import { SlideData, SlideType, BrandIdentity } from '../types';
import { ArrowRight, Sparkles, MoreHorizontal } from 'lucide-react';

interface SlidePreviewProps {
  slide: SlideData;
  brand: BrandIdentity;
  aspectRatio?: 'square' | 'portrait';
  isSelected?: boolean;
  isSeamless?: boolean;
  onClick?: () => void;
}

export const SlidePreview: React.FC<SlidePreviewProps> = ({ 
  slide, 
  brand, 
  aspectRatio = 'portrait', 
  isSelected = false,
  isSeamless = false,
  onClick
}) => {
  
  const aspectClass = aspectRatio === 'square' ? 'aspect-square' : 'aspect-[4/5]';
  const fonts = brand.fonts;
  
  // Image handling
  const imageUrl = slide.imageUrl 
    ? slide.imageUrl 
    : slide.imageKeyword 
      ? `https://picsum.photos/seed/${slide.imageKeyword + slide.id}/600/800`
      : 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80';

  // --- UTILS ---
  const getShapeClass = () => {
    switch(slide.imageShape) {
      case 'arch': return 'rounded-t-[1000px]';
      case 'circle': return 'rounded-full';
      case 'pill': return 'rounded-[100px]';
      case 'rect': default: return 'rounded-none';
    }
  };

  // --- GLOBAL TEXTURE (Grain) ---
  const GrainOverlay = () => (
    <div className="absolute inset-0 pointer-events-none z-10 opacity-[0.08] mix-blend-overlay"
         style={{ backgroundImage: `url("https://grainy-gradients.vercel.app/noise.svg")` }}>
    </div>
  );

  // --- LAYOUTS ---

  // 1. OVERLAY (Editorial Arch Cover)
  const LayoutOverlay = () => (
    <div className="w-full h-full relative p-8 flex flex-col justify-end" style={{ backgroundColor: slide.backgroundColor }}>
       {/* Image Shape */}
       <div className={`absolute top-8 left-8 right-8 h-[60%] overflow-hidden shadow-sm ${getShapeClass()}`}>
         <div 
           className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out hover:scale-105"
           style={{ backgroundImage: `url(${imageUrl})` }}
         />
       </div>

       {/* Text Content */}
       <div className="relative z-20 pt-6 mt-auto">
          <div className="flex flex-col gap-4">
            <h2 className={`text-4xl leading-[1.1] tracking-tight ${fonts.header}`} style={{ color: slide.textColor }}>
              {slide.title}
            </h2>
            <div className="h-px w-12 bg-current opacity-30" style={{ color: slide.textColor }}></div>
            <p className={`text-sm leading-relaxed max-w-[240px] opacity-80 ${fonts.body}`} style={{ color: slide.textColor }}>
              {slide.subtitle || slide.content}
            </p>
          </div>
       </div>
    </div>
  );

  // 2. COLLAGE (Scrapbook / Editorial)
  const LayoutCollage = () => (
    <div 
      className="w-full h-full p-8 relative flex flex-col" 
      style={{ backgroundColor: slide.backgroundColor }}
    >
       {/* Background Number */}
       <span className={`absolute top-4 right-6 text-9xl opacity-[0.05] ${fonts.header}`} style={{ color: slide.textColor }}>
          0{slide.order + 1}
       </span>

       <div className="flex-1 relative">
         {/* Main Image */}
         <div className={`w-3/4 h-3/4 absolute top-0 right-0 overflow-hidden shadow-lg ${getShapeClass()}`}>
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${imageUrl})` }} />
         </div>
         
         {/* Text Card Overlay */}
         <div 
           className="absolute bottom-4 left-0 w-3/4 p-6 shadow-xl backdrop-blur-sm border border-white/20"
           style={{ backgroundColor: slide.accentColor + 'F2' }} // Hex + Opacity
         >
            <h3 className={`text-xl mb-2 ${fonts.header}`} style={{ color: slide.textColor }}>{slide.title}</h3>
            <p className={`text-xs leading-relaxed opacity-90 ${fonts.body}`} style={{ color: slide.textColor }}>
              {slide.content}
            </p>
         </div>
       </div>
    </div>
  );

  // 3. MINIMAL (Quote / Simple Statement)
  const LayoutMinimal = () => (
    <div 
      className="w-full h-full relative flex flex-col justify-center items-center p-10 text-center" 
      style={{ backgroundColor: slide.backgroundColor }}
    >
       <div className="absolute top-8 left-8 w-8 h-8 rounded-full border border-current opacity-20 flex items-center justify-center" style={{ color: slide.textColor }}>
          <span className="text-[10px]">{slide.order + 1}</span>
       </div>

       {slide.type === SlideType.QUOTE ? (
         <>
           <span className="text-6xl mb-6 opacity-20 font-serif" style={{ color: slide.accentColor }}>"</span>
           <h2 className={`text-3xl leading-snug italic ${fonts.header}`} style={{ color: slide.textColor }}>
             {slide.content}
           </h2>
           <div className="mt-8 w-12 h-px bg-current opacity-30" style={{ color: slide.textColor }}></div>
           <p className={`mt-4 text-xs uppercase tracking-widest ${fonts.body}`} style={{ color: slide.textColor }}>
             {slide.title}
           </p>
         </>
       ) : (
         // CTA or List Item
         <div className="flex flex-col items-center gap-6">
            <h2 className={`text-5xl ${fonts.header}`} style={{ color: slide.textColor }}>
              {slide.title}
            </h2>
             {/* Pill Button Style for CTA */}
            {slide.type === SlideType.CTA ? (
               <div className="px-8 py-3 rounded-full border border-current mt-4 flex items-center gap-2 group-hover:bg-white/10 transition-colors" style={{ color: slide.textColor, borderColor: slide.textColor }}>
                  <span className={`text-xs uppercase tracking-widest ${fonts.body}`}>{slide.subtitle}</span>
                  <ArrowRight size={14} />
               </div>
            ) : (
              <p className={`text-sm max-w-[200px] leading-relaxed opacity-80 ${fonts.body}`} style={{ color: slide.textColor }}>
                {slide.content}
              </p>
            )}
         </div>
       )}
    </div>
  );

  // 4. SPLIT (Editorial Split)
  const LayoutSplit = () => (
    <div className="w-full h-full flex flex-col" style={{ backgroundColor: slide.backgroundColor }}>
      {/* Top Image Area */}
      <div className="h-[55%] p-4 pb-0">
         <div className={`w-full h-full overflow-hidden ${getShapeClass()}`}>
            <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${imageUrl})` }} />
         </div>
      </div>

      {/* Bottom Text Area */}
      <div className="h-[45%] p-8 flex flex-col justify-center">
         <div className="flex items-center gap-3 mb-4">
            <span className={`px-3 py-1 rounded-full text-[9px] uppercase tracking-wider border ${fonts.body}`} style={{ borderColor: slide.textColor, color: slide.textColor }}>
              {slide.type}
            </span>
         </div>
         <h2 className={`text-2xl mb-3 leading-tight ${fonts.header}`} style={{ color: slide.textColor }}>
           {slide.title}
         </h2>
         <p className={`text-xs leading-relaxed opacity-70 ${fonts.body}`} style={{ color: slide.textColor }}>
           {slide.content || slide.subtitle}
         </p>
      </div>
    </div>
  );

  return (
    <div 
      onClick={onClick}
      className={`relative group overflow-hidden transition-all duration-300 cursor-pointer 
        ${aspectClass} 
        ${isSeamless ? 'shadow-none' : 'shadow-xl rounded-sm mb-4'} 
        ${isSelected && !isSeamless ? 'ring-2 ring-gray-400 z-30 scale-[1.02]' : 'z-10'}
        ${!isSelected && !isSeamless ? 'hover:shadow-2xl hover:-translate-y-1' : ''}
      `}
      style={isSeamless && isSelected ? { zIndex: 40, transform: 'scale(1.02)' } : {}}
    >
        <GrainOverlay />
        
        {/* Render Layout based on type */}
        {slide.layout === 'overlay' && <LayoutOverlay />}
        {slide.layout === 'collage' && <LayoutCollage />}
        {slide.layout === 'minimal' && <LayoutMinimal />}
        {(slide.layout === 'split' || !slide.layout) && <LayoutSplit />}

        {/* Brand Watermark (Small) */}
        {!isSeamless && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-30 text-[6px] uppercase tracking-widest z-20 mix-blend-difference text-white/50">
             {brand.logoText}
          </div>
        )}
    </div>
  );
};