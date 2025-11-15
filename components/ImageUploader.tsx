import React, { useRef } from 'react';
import { UploadIcon } from './icons';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  imagePreview: string | null;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, imagePreview }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };
  
  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col items-center">
      {/* UX upgrade: Typography hierarchy and spacing */}
      <h2 className="text-2xl font-semibold text-white mb-4 text-center">
        1. Faça o upload da sua foto
      </h2>
      <div
        className="w-full max-w-md bg-[var(--surface)] rounded-[var(--radius)] border-2 border-dashed border-white/20 flex items-center justify-center cursor-pointer hover:border-[var(--brand)] transition-all duration-200 relative overflow-hidden group"
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        style={{ minHeight: '480px' }} // UX upgrade: Minimum touch target size
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
          aria-label="Carregar imagem"
        />
        {imagePreview ? (
          <img
            src={imagePreview}
            alt="Pré-visualização do usuário"
            className="w-full h-full object-cover absolute inset-0"
          />
        ) : (
          // UX upgrade: Clearer instructions and better visual feedback on hover
          <div className="text-center text-[var(--muted)] p-4 flex flex-col justify-center items-center transition-opacity duration-200">
            <UploadIcon className="w-12 h-12 mx-auto mb-4 text-white/40 group-hover:text-[var(--brand)] transition-colors duration-200" />
            <p className="font-semibold text-white">Clique ou arraste uma foto aqui</p>
            <p className="text-sm mt-2">Para melhores resultados, use uma foto de corpo inteiro e bem iluminada.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUploader;