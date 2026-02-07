import React from 'react';
import { SlideData, BrandIdentity, SlideLayout, ImageShape } from '../types';
import { Palette, Image as ImageIcon, AlignLeft, LayoutTemplate, Square, Circle, MousePointerClick } from 'lucide-react';

interface EditorPanelProps {
  slide: SlideData;
  brand: BrandIdentity;
  onChange: (updates: Partial<SlideData>) => void;
}

export const EditorPanel: React.FC<EditorPanelProps> = ({ slide, brand, onChange }) => {
  
  const ColorPicker = ({ label, value, onChange: onColorChange }: { label: string, value: string, onChange: (val: string) => void }) => (
    <div className="space-y-2">
      <label className="block text-xs text-gray-500 mb-1">{label}</label>
      <div className="flex items-center gap-2 bg-gray-900 p-2 rounded border border-gray-700">
        <input 
          type="color" 
          value={value}
          onChange={(e) => onColorChange(e.target.value)}
          className="w-8 h-8 rounded cursor-pointer bg-transparent border-none"
        />
        <span className="text-xs font-mono text-gray-400 uppercase">{value}</span>
      </div>
      {/* Brand Swatches */}
      <div className="flex gap-1">
        {Object.values(brand.colors).map((c, i) => (
          <button
            key={i}
            onClick={() => onColorChange(c as string)}
            className="w-5 h-5 rounded-full border border-gray-600 hover:scale-110 transition-transform"
            style={{ backgroundColor: c as string }}
            title="Brand Color"
          />
        ))}
      </div>
    </div>
  );

  return (
    <div className="h-full bg-gray-800 p-6 overflow-y-auto border-l border-gray-700">
      <h3 className="text-lg font-bold mb-6 text-white flex items-center gap-2">
        <AlignLeft className="w-5 h-5 text-purple-400" />
        Edit Slide {slide.order + 1}
      </h3>

      <div className="space-y-6">

        {/* Layout Selection */}
        <div className="space-y-2">
           <h4 className="text-sm font-semibold text-gray-300 flex items-center gap-2">
             <LayoutTemplate className="w-4 h-4" /> Layout Style
           </h4>
           <div className="grid grid-cols-2 gap-2">
              {(['minimal', 'overlay', 'split', 'collage'] as SlideLayout[]).map(layout => (
                <button
                  key={layout}
                  onClick={() => onChange({ layout })}
                  className={`px-3 py-2 text-xs rounded border capitalize transition-all ${
                     (slide.layout || 'minimal') === layout 
                       ? 'bg-purple-900/40 border-purple-500 text-white' 
                       : 'bg-gray-900 border-gray-700 text-gray-400 hover:bg-gray-800'
                  }`}
                >
                  {layout}
                </button>
              ))}
           </div>
        </div>
        
        <div className="space-y-2">
           <h4 className="text-sm font-semibold text-gray-300 flex items-center gap-2">
             <Square className="w-4 h-4" /> Image Shape
           </h4>
           <div className="flex gap-2">
              {(['rect', 'arch', 'circle', 'pill'] as ImageShape[]).map(shape => (
                <button
                  key={shape}
                  onClick={() => onChange({ imageShape: shape })}
                  className={`flex-1 py-2 text-xs rounded border capitalize transition-all ${
                     (slide.imageShape || 'rect') === shape 
                       ? 'bg-purple-900/40 border-purple-500 text-white' 
                       : 'bg-gray-900 border-gray-700 text-gray-400 hover:bg-gray-800'
                  }`}
                >
                  {shape}
                </button>
              ))}
           </div>
        </div>

        <hr className="border-gray-700" />

        {/* Text Content */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-1 uppercase">Title / Headline</label>
            <input
              type="text"
              value={slide.title}
              onChange={(e) => onChange({ title: e.target.value })}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
          
          {slide.subtitle !== undefined && (
             <div>
               <label className="block text-xs font-medium text-gray-400 mb-1 uppercase">Subtitle</label>
               <input
                 type="text"
                 value={slide.subtitle}
                 onChange={(e) => onChange({ subtitle: e.target.value })}
                 className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
               />
             </div>
          )}

          {slide.content !== undefined && (
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1 uppercase">Body Content</label>
              <textarea
                rows={6}
                value={slide.content}
                onChange={(e) => onChange({ content: e.target.value })}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
          )}
        </div>

        <hr className="border-gray-700" />

        {/* Visual Settings */}
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-gray-300 flex items-center gap-2">
             <Palette className="w-4 h-4" /> Colors
          </h4>
          
          <div className="grid grid-cols-2 gap-4">
            <ColorPicker 
              label="Background" 
              value={slide.backgroundColor} 
              onChange={(v) => onChange({ backgroundColor: v })} 
            />
            <ColorPicker 
              label="Text" 
              value={slide.textColor} 
              onChange={(v) => onChange({ textColor: v })} 
            />
             <div className="col-span-2">
               <ColorPicker 
                label="Accent" 
                value={slide.accentColor} 
                onChange={(v) => onChange({ accentColor: v })} 
              />
            </div>
          </div>
        </div>
        
        <hr className="border-gray-700" />
        
        {/* Imagery */}
         <div className="space-y-4">
           <h4 className="text-sm font-semibold text-gray-300 flex items-center gap-2">
             <ImageIcon className="w-4 h-4" /> Imagery
           </h4>
           
           <div>
             <label className="block text-xs font-medium text-gray-400 mb-1 uppercase">Custom Image URL</label>
             <input
                type="text"
                value={slide.imageUrl || ''}
                onChange={(e) => onChange({ imageUrl: e.target.value })}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-xs text-white focus:ring-2 focus:ring-blue-500 outline-none mb-2"
                placeholder="https://..."
             />
           </div>

           <div>
             <label className="block text-xs font-medium text-gray-400 mb-1 uppercase">Visual Keyword</label>
             <div className="flex gap-2">
                <input
                  type="text"
                  value={slide.imageKeyword || ''}
                  onChange={(e) => onChange({ imageKeyword: e.target.value })}
                  className="flex-1 bg-gray-900 border border-gray-700 rounded-lg p-2 text-sm text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="e.g. nature"
                />
                <button 
                  className="px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded text-xs transition-colors"
                  onClick={() => onChange({ imageKeyword: slide.imageKeyword })} 
                >
                  Update
                </button>
             </div>
             <p className="text-[10px] text-gray-500 mt-1">Changes the placeholder image seed if no URL provided.</p>
           </div>
         </div>

      </div>
    </div>
  );
};