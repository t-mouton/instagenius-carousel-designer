import React from 'react';
import { BrandIdentity } from '../types';
import { FONT_PAIRINGS } from '../constants';
import { Type, Hexagon, Image } from 'lucide-react';

interface BrandPanelProps {
  brand: BrandIdentity;
  onChange: (brand: BrandIdentity) => void;
}

export const BrandPanel: React.FC<BrandPanelProps> = ({ brand, onChange }) => {
  const updateColor = (key: keyof BrandIdentity['colors'], value: string) => {
    onChange({
      ...brand,
      colors: { ...brand.colors, [key]: value }
    });
  };

  const updateFont = (index: number) => {
    onChange({
      ...brand,
      fonts: FONT_PAIRINGS[index]
    });
  };

  return (
    <div className="h-full bg-gray-800 p-6 overflow-y-auto border-l border-gray-700">
      <h3 className="text-lg font-bold mb-6 text-white flex items-center gap-2">
        <Hexagon className="w-5 h-5 text-purple-400" />
        Brand Identity
      </h3>

      <div className="space-y-8">
        
        {/* Logo Section */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Logo & Name</label>
          <div className="space-y-2">
            <input
              type="text"
              value={brand.logoText}
              onChange={(e) => onChange({ ...brand, logoText: e.target.value })}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 outline-none placeholder-gray-600"
              placeholder="Brand Name"
            />
            <div className="flex gap-2 items-center">
              <input
                type="text"
                value={brand.logoUrl || ''}
                onChange={(e) => onChange({ ...brand, logoUrl: e.target.value })}
                className="flex-1 bg-gray-900 border border-gray-700 rounded-lg p-2 text-xs text-white focus:ring-2 focus:ring-purple-500 outline-none placeholder-gray-600"
                placeholder="Logo URL (optional)"
              />
              <Image className="w-4 h-4 text-gray-500" />
            </div>
          </div>
        </div>

        <hr className="border-gray-700" />

        {/* Colors Section */}
        <div className="space-y-4">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Brand Palette</label>
          <div className="grid grid-cols-2 gap-4">
            {Object.entries(brand.colors).map(([key, value]) => (
              <div key={key}>
                <label className="block text-[10px] text-gray-500 mb-1 capitalize">{key}</label>
                <div className="flex items-center gap-2 bg-gray-900 p-2 rounded border border-gray-700 hover:border-gray-500 transition-colors">
                  <input 
                    type="color" 
                    value={value}
                    onChange={(e) => updateColor(key as keyof BrandIdentity['colors'], e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer bg-transparent border-none p-0"
                  />
                  <span className="text-xs font-mono text-gray-300 uppercase">{value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <hr className="border-gray-700" />

        {/* Typography Section */}
        <div className="space-y-4">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Typography Pairing</label>
          <div className="space-y-2">
            {FONT_PAIRINGS.map((font, idx) => (
              <button
                key={idx}
                onClick={() => updateFont(idx)}
                className={`w-full text-left p-3 rounded-xl border transition-all ${
                  brand.fonts.label === font.label 
                    ? 'bg-purple-900/20 border-purple-500 ring-1 ring-purple-500' 
                    : 'bg-gray-900 border-gray-700 hover:bg-gray-800'
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-gray-400">{font.label}</span>
                  {brand.fonts.label === font.label && <div className="w-2 h-2 rounded-full bg-purple-500" />}
                </div>
                <div className={`text-xl ${font.header} text-white mb-1`}>Header Text</div>
                <div className={`text-sm ${font.body} text-gray-400`}>Body text example</div>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};