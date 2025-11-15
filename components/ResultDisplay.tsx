import React from 'react';
import { RefreshIcon, DownloadIcon } from './icons';

interface ResultDisplayProps {
  originalImage: string;
  lookImage: string;
  generatedImage: string;
  onReset: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ originalImage, lookImage, generatedImage, onReset }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = 'meu-novo-look.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  // UX upgrade: Premium result display layout with clear visual hierarchy.
  return (
    <div className="flex flex-col items-center">
      <h2 className="text-3xl font-bold text-white mb-2 text-center">Tudo certo! Aqui está seu novo look ✅</h2>
      <p className="text-[var(--muted)] mb-12 text-lg text-center">Compare a inspiração com o resultado final gerado pela IA.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 w-full max-w-6xl">
        <div className="flex flex-col items-center">
          <h3 className="text-lg font-semibold text-[var(--muted)] mb-3">Sua Foto</h3>
          <img src={originalImage} alt="Foto original do usuário" className="w-full rounded-[var(--radius)]" />
        </div>
        <div className="flex flex-col items-center">
          <h3 className="text-lg font-semibold text-[var(--muted)] mb-3">Inspiração</h3>
          <img src={lookImage} alt="Foto de inspiração do look" className="w-full rounded-[var(--radius)]" />
        </div>
        <div className="flex flex-col items-center">
          <h3 className="text-lg font-semibold text-white mb-3">Resultado IA</h3>
          <img src={generatedImage} alt="Usuário com o look gerado" className="w-full rounded-[var(--radius)] ring-4 ring-[var(--brand)]" />
        </div>
      </div>

      {/* UX upgrade: Redesigned action buttons with clear primary/secondary distinction. */}
      <div className="mt-12 flex flex-col sm:flex-row gap-4">
         <button
            onClick={onReset}
            className="h-12 px-8 bg-[var(--surface)] text-white font-bold rounded-full hover:bg-white/10 transition-colors duration-200 flex items-center justify-center order-2 sm:order-1"
          >
            <RefreshIcon className="w-5 h-5 mr-2" />
            Experimentar Outro
          </button>
        <button
          onClick={handleDownload}
          className="h-12 px-8 bg-[var(--ok)] text-white font-bold rounded-full hover:opacity-90 transition-opacity duration-200 flex items-center justify-center order-1 sm:order-2"
        >
          <DownloadIcon className="w-5 h-5 mr-2" />
          Salvar Imagem
        </button>
      </div>
    </div>
  );
};

export default ResultDisplay;