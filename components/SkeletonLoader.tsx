import React from 'react';
import { SparklesIcon } from './icons';

// UX upgrade: Skeleton loader provides a better user experience than a simple spinner.
const SkeletonLoader: React.FC = () => {
  return (
    <div className="w-full">
        <div className="flex flex-col items-center text-center mb-12">
            <SparklesIcon className="w-12 h-12 text-[var(--brand)] mb-4 animate-pulse" />
            <h2 className="text-3xl font-bold text-white tracking-tight">A mágica está acontecendo...</h2>
            <p className="mt-2 text-lg text-[var(--muted)] max-w-2xl mx-auto">
                Estamos criando seu novo visual com IA. Isso pode levar um momento.
            </p>
        </div>

        {/* // UX upgrade: Skeleton mimics the final layout for reduced CLS and perceived waiting time. */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full animate-pulse mt-8">
            <div className="flex flex-col items-center">
                <div className="w-full aspect-[3/4] rounded-[var(--radius)] bg-[var(--surface)]"></div>
                <div className="h-4 w-24 bg-[var(--surface)] rounded-full mt-4"></div>
            </div>
            <div className="flex flex-col items-center">
                 <div className="w-full aspect-[3/4] rounded-[var(--radius)] bg-[var(--surface)]"></div>
                 <div className="h-4 w-32 bg-[var(--surface)] rounded-full mt-4"></div>
            </div>
            <div className="flex flex-col items-center">
                <div className="w-full aspect-[3/4] rounded-[var(--radius)] bg-[var(--surface)]"></div>
                <div className="h-4 w-20 bg-[var(--surface)] rounded-full mt-4"></div>
            </div>
        </div>
    </div>
  );
};

export default SkeletonLoader;