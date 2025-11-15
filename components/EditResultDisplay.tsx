import React from 'react';
import { RefreshIcon, DownloadIcon } from './icons';

interface EditResultDisplayProps {
  originalImage: string;
  generatedImage: string;
  onReset: () => void;
}

const EditResultDisplay: React.FC<EditResultDisplayProps> = ({ originalImage, generatedImage, onReset }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = 'imagem-editada-ia.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  return (
    <div className="flex flex-col items-center">
      <h2 className="text-3xl font-bold text-white mb-2 text-center">Sua edição está pronta! ✅</h2>
      <p className="text-[var(--muted)] mb-12 text-lg text-center">Compare o antes e o depois da sua imagem.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 w-full max-w-5xl">
        <div className="flex flex-col items-center">
          <h3 className="text-lg font-semibold text-[var(--muted)] mb-3">Original</h3>
          <img src={originalImage} alt="Foto original do usuário" className="w-full rounded-[var(--radius)] aspect-square object-contain" />
        </div>
        <div className="flex flex-col items-center">
          <h3 className="text-lg font-semibold text-white mb-3">Resultado IA</h3>
          <img src={generatedImage} alt="Imagem editada pela IA" className="w-full rounded-[var(--radius)] ring-4 ring-[var(--brand)] aspect-square object-contain" />
        </div>
      </div>

      <div className="mt-12 flex flex-col sm:flex-row gap-4">
         <button
            onClick={onReset}
            className="h-12 px-8 bg-[var(--surface)] text-white font-bold rounded-full hover:bg-white/10 transition-colors duration-200 flex items-center justify-center order-2 sm:order-1"
          >
            <RefreshIcon className="w-5 h-5 mr-2" />
            Fazer Outra Edição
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

export default EditResultDisplay;