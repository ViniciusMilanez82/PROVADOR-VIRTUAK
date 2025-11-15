import React from 'react';
import { GearIcon } from './icons';

const LoadingIndicator: React.FC = () => {
  return (
    <div className="w-full h-full bg-gray-100 flex flex-col items-center justify-center text-gray-400 space-y-4 p-4">
        <div className="relative flex items-center justify-center">
            <GearIcon className="w-16 h-16 animate-spin" style={{animationDuration: '3s'}} />
            <GearIcon className="w-8 h-8 absolute -bottom-1 -right-1 text-gray-500 animate-spin-reverse" style={{animationDuration: '2s'}} />
        </div>
      <p className="font-mono text-lg tracking-[0.2em]">LOADING</p>
      <div className="w-3/4 h-2 bg-gray-300 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gray-400 w-full origin-left animate-pulse"
          style={{animation: 'loading-progress 2s ease-in-out infinite'}}
        ></div>
        <style>{`
            @keyframes loading-progress {
                0% { transform: scaleX(0); }
                50% { transform: scaleX(1); }
                100% { transform: scaleX(0); }
            }
        `}</style>
      </div>
    </div>
  );
};

export default LoadingIndicator;
