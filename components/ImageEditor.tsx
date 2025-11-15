import React, { useState, useCallback } from 'react';
import { editImageWithText } from '../services/geminiService';
import { blobToBase64 } from '../utils/imageUtils';
import ImageUploader from './ImageUploader';
import SkeletonLoader from './SkeletonLoader';
import EditResultDisplay from './EditResultDisplay';
import { SparklesIcon } from './icons';

const ImageEditor: React.FC = () => {
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    setImage(file);
    setImagePreview(URL.createObjectURL(file));
    setResult(null);
    setError(null);
  };

  const handleGenerate = useCallback(async () => {
    if (!image || !prompt) {
      setError('Por favor, carregue uma imagem e escreva um comando.');
      return;
    }

    setIsLoading(true);
    setResult(null);
    setError(null);

    try {
      const imageBase64 = await blobToBase64(image);
      const resultImage = await editImageWithText(imageBase64, image.type, prompt);

      if (resultImage) {
        setResult(`data:image/png;base64,${resultImage}`);
      } else {
        throw new Error('A imagem gerada está vazia.');
      }
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? `Erro: ${err.message}` : 'Ocorreu um erro desconhecido.');
    } finally {
      setIsLoading(false);
    }
  }, [image, prompt]);
  
  const handleReset = () => {
      setImage(null);
      setImagePreview(null);
      setPrompt('');
      setResult(null);
      setError(null);
      setIsLoading(false);
  };

  if (isLoading) {
    return <SkeletonLoader />;
  }

  if (result && imagePreview) {
    return <EditResultDisplay originalImage={imagePreview} generatedImage={result} onReset={handleReset} />;
  }

  if (error) {
    return (
     <div className="flex flex-col items-center justify-center text-center p-10 bg-[var(--surface)] rounded-[var(--radius)] border border-[var(--err)]/50 min-h-[400px]">
       <h3 className="text-2xl font-semibold text-white">Ops, algo deu errado.</h3>
       <p className="text-[var(--muted)] mt-4 max-w-md">{error}</p>
       <button
         onClick={handleReset}
         className="mt-8 h-11 px-6 bg-[var(--err)] text-white font-bold rounded-full hover:opacity-90 transition-opacity duration-200"
       >
         Tentar Novamente
       </button>
     </div>
   );
 }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
      <ImageUploader onImageUpload={handleImageUpload} imagePreview={imagePreview} />
      <div className="flex flex-col items-center lg:items-start w-full">
         <h2 className="text-2xl font-semibold text-white mb-4 text-center lg:text-left">
            2. Descreva a edição
        </h2>
        <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ex: adicione um filtro retrô, mude o fundo para uma praia, me transforme em um personagem de anime..."
            className="w-full bg-[var(--surface)] text-[var(--text)] rounded-[var(--radius)] p-4 border-2 border-white/20 focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/50 transition-all duration-200 min-h-[150px] placeholder:text-[var(--muted)]/70"
            rows={4}
            disabled={!image}
            aria-label="Descreva a edição desejada"
        />
        <button
            onClick={handleGenerate}
            disabled={!image || !prompt || isLoading}
            className="w-full mt-6 h-14 bg-[var(--brand)] text-white font-bold py-4 px-6 rounded-full hover:bg-[var(--brand-hover)] transition-all duration-200 transform hover:scale-105 flex items-center justify-center text-lg focus:outline-none focus:ring-4 focus:ring-[var(--brand)]/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
        >
            <SparklesIcon className="w-6 h-6 mr-3" />
            Gerar Edição
        </button>
      </div>
    </div>
  );
};

export default ImageEditor;
