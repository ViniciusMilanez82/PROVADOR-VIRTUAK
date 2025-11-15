import React from 'react';
import { MagnifyingGlassIcon } from './icons';

interface PolaroidProps {
  caption: string;
  imageSrc?: string | null;
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const Polaroid: React.FC<PolaroidProps> = ({ caption, imageSrc, children, className = '', onClick }) => {
  return (
    <div
      className={`bg-white p-4 pb-14 shadow-2xl relative ${className} w-full max-w-sm mx-auto transform transition-transform hover:scale-105 ${onClick && imageSrc ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      <div className="bg-gray-100 w-full aspect-square flex items-center justify-center overflow-hidden relative group">
        {imageSrc ? (
          <>
            <img src={imageSrc} alt={caption} className="w-full h-full object-contain" />
            {onClick && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <MagnifyingGlassIcon className="w-12 h-12 text-white" />
              </div>
            )}
          </>
        ) : (
          children
        )}
      </div>
      <p style={{fontFamily: "'Special Elite', monospace"}} className="text-center text-xl text-gray-800 mt-3 absolute bottom-3 left-0 right-0">
        {caption}
      </p>
    </div>
  );
};

export default Polaroid;