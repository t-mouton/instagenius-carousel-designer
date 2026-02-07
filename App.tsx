import React, { useState, useEffect } from 'react';
import { DEFAULT_SLIDES, DEFAULT_BRAND } from './constants';
import { SlideData, SlideType, BrandIdentity } from './types';
import { generateCarousel } from './services/geminiService';
import { SlidePreview } from './components/SlidePreview';
import { EditorPanel } from './components/EditorPanel';
import { BrandPanel } from './components/BrandPanel';
import { 
  Wand2, 
  Layout, 
  Download, 
  Layers, 
  Smartphone, 
  Copy,
  AlertCircle,
  Hexagon,
  StretchHorizontal
} from 'lucide-react';

export default function App() {
  const [slides, setSlides] = useState<SlideData[]>(DEFAULT_SLIDES);
  const [brand, setBrand] = useState<BrandIdentity>(DEFAULT_BRAND);
  
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'content' | 'brand'>('content');
  const [isGenerating, setIsGenerating] = useState(false);
  const [topic, setTopic] = useState('Aesthetic Brand Building');
  const [globalStyle, setGlobalStyle] = useState<'modern' | 'bold' | 'elegant'>('elegant'); // Default to elegant
  const [aspectRatio, setAspectRatio] = useState<'square' | 'portrait'>('portrait');
  const [isSeamless, setIsSeamless] = useState(false);

  // Apply brand colors to new generation if possible (simulated by updating slides after generation in a real app, 
  // or passing brand colors to AI. Here we stick to AI providing suggestions but user overrides with brand).

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    
    setIsGenerating(true);
    try {
      const result = await generateCarousel(topic, globalStyle);
      
      if (result && result.slides) {
        const newSlides: SlideData[] = result.slides.map((s, idx) => ({
          id: Date.now().toString() + idx,
          type: s.type as SlideType,
          title: s.title,
          subtitle: s.subtitle,
          content: s.content,
          imageKeyword: s.visualKeyword,
          backgroundColor: idx % 2 === 0 ? brand.colors.primary : brand.colors.secondary, // Alternating brand colors
          textColor: idx % 2 === 0 ? brand.colors.secondary : brand.colors.primary,
          accentColor: brand.colors.accent,
          order: idx,
          layout: s.type === SlideType.COVER ? 'overlay' : 
                  s.type === SlideType.CTA ? 'split' : 
                  s.type === SlideType.CONTENT ? 'collage' : 'minimal'
        }));
        setSlides(newSlides);
        setActiveSlideIndex(0);
      }
    } catch (error) {
      console.error("Generation failed", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const updateSlide = (updates: Partial<SlideData>) => {
    const updated = [...slides];
    updated[activeSlideIndex] = { ...updated[activeSlideIndex], ...updates };
    setSlides(updated);
  };

  const copyToClipboard = () => {
    const textData = slides.map(s => `Slide ${s.order + 1} (${s.type})\nTITLE: ${s.title}\nCONTENT: ${s.content || ''}\n---`).join('\n\n');
    navigator.clipboard.writeText(textData);
    alert("Carousel text content copied to clipboard!");
  };

  return (
    <div className="flex h-screen bg-gray-900 text-white font-sans selection:bg-purple-500 selection:text-white">
      
      {/* Sidebar / Toolbar */}
      <aside className="w-20 bg-gray-950 flex flex-col items-center py-8 border-r border-gray-800 z-30">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl mb-8 flex items-center justify-center shadow-lg shadow-purple-500/20">
          <Layers className="text-white w-6 h-6" />
        </div>
        
        <div className="flex-1 flex flex-col gap-4 w-full px-2">
           <button 
             onClick={() => setActiveTab('content')}
             className={`p-3 rounded-xl flex flex-col items-center gap-1 transition-all ${activeTab === 'content' ? 'bg-gray-800 text-purple-400' : 'text-gray-500 hover:text-gray-300'}`}
             title="Content Editor"
           >
             <Layout className="w-5 h-5" />
             <span className="text-[9px]">Editor</span>
           </button>

           <button 
             onClick={() => setActiveTab('brand')}
             className={`p-3 rounded-xl flex flex-col items-center gap-1 transition-all ${activeTab === 'brand' ? 'bg-gray-800 text-purple-400' : 'text-gray-500 hover:text-gray-300'}`}
             title="Brand Kit"
           >
             <Hexagon className="w-5 h-5" />
             <span className="text-[9px]">Brand</span>
           </button>

           <div className="h-px bg-gray-800 w-10 mx-auto my-2"></div>
           
           <button 
             onClick={() => setAspectRatio('portrait')}
             className={`p-3 rounded-xl flex flex-col items-center gap-1 transition-all ${aspectRatio === 'portrait' ? 'bg-gray-800 text-purple-400' : 'text-gray-500 hover:text-gray-300'}`}
             title="Portrait (4:5)"
           >
             <Smartphone className="w-5 h-5" />
             <span className="text-[9px]">4:5</span>
           </button>
           
           <button 
             onClick={() => setAspectRatio('square')}
             className={`p-3 rounded-xl flex flex-col items-center gap-1 transition-all ${aspectRatio === 'square' ? 'bg-gray-800 text-purple-400' : 'text-gray-500 hover:text-gray-300'}`}
             title="Square (1:1)"
           >
             <Layout className="w-5 h-5" />
             <span className="text-[9px]">1:1</span>
           </button>
        </div>

        <div className="flex flex-col gap-4 mb-4">
             <button 
             onClick={copyToClipboard}
             className="p-3 rounded-xl text-gray-500 hover:text-white hover:bg-gray-800 transition-all"
             title="Copy Text"
           >
             <Copy className="w-5 h-5" />
           </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        
        {/* Top Navigation */}
        <header className="h-16 border-b border-gray-800 bg-gray-900/50 backdrop-blur-md flex items-center justify-between px-8 z-20">
          <div className="flex items-center gap-4">
            <h1 className="font-bold text-lg tracking-tight font-dm">InstaGenius <span className="text-gray-500 font-normal">Editor</span></h1>
          </div>

          <div className="flex items-center gap-4">
             {/* Seamless Toggle */}
             <button 
               onClick={() => setIsSeamless(!isSeamless)}
               className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium transition-all ${isSeamless ? 'bg-purple-900/30 border-purple-500 text-purple-300' : 'border-gray-700 text-gray-400 hover:border-gray-500'}`}
             >
               <StretchHorizontal className="w-4 h-4" />
               {isSeamless ? 'Seamless View On' : 'View: Cards'}
             </button>

             <div className="h-6 w-px bg-gray-700"></div>

             <div className="flex bg-gray-800 p-1 rounded-lg border border-gray-700">
                {(['modern', 'bold', 'elegant'] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setGlobalStyle(s)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-all ${globalStyle === s ? 'bg-gray-700 text-white shadow-sm' : 'text-gray-400 hover:text-gray-300'}`}
                  >
                    {s}
                  </button>
                ))}
             </div>
             <button className="bg-white text-black px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-200 transition-colors flex items-center gap-2 font-dm">
                <Download className="w-4 h-4" /> Export
             </button>
          </div>
        </header>

        {/* Generator Input */}
        <div className="p-8 pb-4">
           <div className="max-w-3xl mx-auto bg-gray-800/50 border border-gray-700 rounded-2xl p-2 flex gap-2 shadow-2xl">
              <input 
                type="text" 
                placeholder="What is your carousel about?"
                className="flex-1 bg-transparent border-none text-white placeholder-gray-500 focus:ring-0 px-4 py-2 text-lg font-dm"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
              />
              <button 
                onClick={handleGenerate}
                disabled={isGenerating || !topic}
                className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2 rounded-xl font-medium transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed font-dm"
              >
                {isGenerating ? (
                  <span className="animate-spin text-xl">◌</span>
                ) : (
                  <Wand2 className="w-5 h-5" />
                )}
                Generate
              </button>
           </div>
           {!process.env.API_KEY && (
             <div className="max-w-3xl mx-auto mt-2 flex items-center gap-2 text-amber-500 text-xs justify-center font-dm">
                <AlertCircle className="w-3 h-3" />
                <span>API Key not detected. Content generation will be simulated or fail.</span>
             </div>
           )}
        </div>

        {/* Canvas / Carousel View */}
        <div className="flex-1 overflow-x-auto overflow-y-hidden p-8 flex items-center bg-[#111827]">
           {/* 
             Container for slides.
             If seamless, we use gap-0 and shadow on the container instead of individual cards.
             Changed shadow-black to shadow-xl for softer look.
           */}
           <div className={`
              mx-auto flex transition-all duration-500
              ${isSeamless ? 'gap-0 shadow-2xl rounded-lg overflow-hidden' : 'gap-8 px-12'}
           `}>
              {slides.map((slide, idx) => (
                <div key={slide.id} className="relative group">
                  <div className={`transition-transform duration-300 ${!isSeamless && idx !== activeSlideIndex ? 'scale-95 opacity-50 hover:opacity-100' : 'scale-100 opacity-100'}`}>
                    <div style={{ width: aspectRatio === 'square' ? '400px' : '320px' }}>
                      <SlidePreview 
                        slide={slide} 
                        brand={brand}
                        aspectRatio={aspectRatio}
                        isSelected={idx === activeSlideIndex}
                        isSeamless={isSeamless}
                        onClick={() => setActiveSlideIndex(idx)}
                      />
                    </div>
                  </div>
                  {!isSeamless && (
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-mono text-gray-500">
                      {idx + 1}
                    </div>
                  )}
                </div>
              ))}
              
              {!isSeamless && (
                <button className="w-20 h-full rounded-2xl border-2 border-dashed border-gray-700 flex items-center justify-center text-gray-600 hover:text-gray-400 hover:border-gray-500 transition-all opacity-50 hover:opacity-100">
                  <span className="rotate-90 text-sm font-medium tracking-widest">ADD SLIDE</span>
                </button>
              )}
           </div>
        </div>

      </main>

      {/* Right Sidebar: Editor or Brand */}
      <aside className="w-96 h-full z-20 shadow-2xl shadow-black">
        {activeTab === 'content' && slides[activeSlideIndex] && (
          <EditorPanel 
            slide={slides[activeSlideIndex]} 
            brand={brand}
            onChange={updateSlide} 
          />
        )}
        {activeTab === 'brand' && (
          <BrandPanel 
            brand={brand}
            onChange={setBrand}
          />
        )}
      </aside>

    </div>
  );
}