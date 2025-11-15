import React from 'react';
import { OUTFITS } from '../constants';
import { Outfit } from '../types';
import { CheckCircleIcon } from './icons';

interface OutfitSelectorProps {
  onLookSelect: (look: Outfit) => void;
  isEnabled: boolean;
  selectedLookId: number | 'file' | null;
}

const OutfitSelector: React.FC<OutfitSelectorProps> = ({ onLookSelect, isEnabled, selectedLookId }) => {
  
  const handleOutfitClick = (outfit: Outfit) => {
    if (!isEnabled) return;
    onLookSelect(outfit);
  };

  return (
    <div className={`transition-opacity duration-500 ${!isEnabled ? 'opacity-40 cursor-not-allowed' : 'opacity-100'}`}>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {OUTFITS.map((outfit) => {
          const isSelected = selectedLookId === outfit.id;
          return (
            <div
              key={outfit.id}
              className={`relative rounded-[var(--radius)] overflow-hidden group transform transition-all duration-200 ${isEnabled ? 'cursor-pointer hover:scale-105' : 'cursor-not-allowed'} ${isSelected ? 'ring-4 ring-[var(--brand)]' : 'ring-2 ring-transparent'}`}
              onClick={() => handleOutfitClick(outfit)}
              aria-label={`Selecionar ${outfit.name}`}
              role="button"
            >
              <img
                src={outfit.imageUrl}
                alt={outfit.name}
                className="w-full h-full object-cover aspect-[3/4]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
              <p className="absolute bottom-3 left-3 right-3 text-white font-bold text-sm leading-tight">{outfit.name}</p>
              {isSelected && (
                <CheckCircleIcon className="absolute top-2 right-2 w-7 h-7 text-[var(--brand)] bg-white rounded-full p-0.5" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OutfitSelector;