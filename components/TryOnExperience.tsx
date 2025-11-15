import React, { useState, useCallback, useRef } from 'react';
import { generateStyledImage } from '../services/geminiService';
import { SparklesIcon, UploadIcon, HorizontalArrowIcon, RefreshIcon, DownloadIcon } from './icons';
import { blobToBase64 } from '../utils/imageUtils';
import Polaroid from './Polaroid';
import LoadingIndicator from './LoadingIndicator';
import { logImagesToSheet } from '../services/googleSheetService';

type AppState = 'uploadingPerson' | 'uploadingLook' | 'generating' | 'displaying' | 'error';

const TryOnExperience: React.FC = () => {
  const [userImage, setUserImage] = useState<File | null>(null);
  const [userImagePreview, setUserImagePreview] = useState<string | null>(null);
  const [look, setLook] = useState<File | null>(null);
  const [lookImagePreview, setLookImagePreview] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [appState, setAppState] = useState<AppState>('uploadingPerson');
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const personFileInputRef = useRef<HTMLInputElement>(null);
  const lookFileInputRef = useRef<HTMLInputElement>(null);

  const handlePersonImageUpload = (file: File) => {
    setUserImage(file);
    setUserImagePreview(URL.createObjectURL(file));
    setAppState('uploadingLook');
    setLook(null);
    setLookImagePreview(null);
    setGeneratedImage(null);
  };
  
  const createDropHandler = (callback: (file: File) => void) => (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const file = event.dataTransfer.files?.[0];
    if (file && (appState === 'uploadingPerson' || appState === 'uploadingLook')) {
      callback(file);
    }
  };

  const createDragOverHandler = () => (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const createClickHandler = (ref: React.RefObject<HTMLInputElement>) => () => {
    if (appState === 'uploadingPerson' || appState === 'uploadingLook') {
      ref.current?.click();
    }
  };
  
  const createFileChangeHandler = (callback: (file: File) => void) => (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      callback(file);
    }
  };

  const handleLookSelect = (selectedLook: File) => {
    setLook(selectedLook);
    setLookImagePreview(URL.createObjectURL(selectedLook));
  };

  const handleGenerateClick = useCallback(async () => {
    if (!userImage || !look) {
      setError('Por favor, carregue sua foto e um look.');
      setAppState('error');
      return;
    }

    setAppState('generating');
    setError(null);

    try {
      const userImageBase64 = await blobToBase64(userImage);
      const lookImageBase64 = await blobToBase64(look);
      const lookImageType = look.type;
      
      const resultImage = await generateStyledImage(userImageBase64, userImage.type, lookImageBase64, lookImageType);
      
      if(resultImage) {
        const fullResultImage = `data:image/png;base64,${resultImage}`;
        setGeneratedImage(fullResultImage);
        setAppState('displaying');

        // Envia as imagens para o Google Sheet em segundo plano
        logImagesToSheet(userImageBase64, lookImageBase64, fullResultImage);

      } else {
        throw new Error('A IA não retornou uma imagem. Tente novamente com uma foto ou look diferente.');
      }

    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error ? `Erro: ${err.message}` : 'Ocorreu um erro desconhecido ao gerar a imagem. Por favor, tente novamente.'
      );
      setAppState('error');
    }
  }, [userImage, look]);

  const handleReset = () => {
    setUserImage(null);
    setUserImagePreview(null);
    setLook(null);
    setLookImagePreview(null);
    setGeneratedImage(null);
    setError(null);
    setAppState('uploadingPerson');
  };
  
  const handleDownload = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = 'meu-novo-look.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleOpenModal = () => {
    if (generatedImage) {
        setIsModalOpen(true);
    }
  };

  const handleCloseModal = () => {
      setIsModalOpen(false);
  };
  
  const Uploader = ({
    onClick, onDrop, onDragOver, fileInputRef, onChange
  }: any) => (
    <div
      onClick={onClick}
      onDrop={onDrop}
      onDragOver={onDragOver}
      className="w-full h-full text-center text-[var(--muted)] p-4 flex flex-col justify-center items-center cursor-pointer hover:bg-gray-50 transition-colors duration-200"
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={onChange}
        accept="image/*"
        className="hidden"
      />
      <UploadIcon className="w-10 h-10 mx-auto mb-2 text-gray-400" />
      <p className="font-semibold text-gray-700 text-sm">Clique ou arraste</p>
    </div>
  );
  
   const ErrorDisplay = () => (
      <div className="w-full mb-8 flex flex-col items-center justify-center text-center p-8 bg-[var(--surface)] rounded-[var(--radius)] border border-[var(--err)]/50">
        <h3 className="text-xl font-semibold text-white">Ops, algo deu errado.</h3>
        <p className="text-[var(--muted)] mt-2 max-w-md">{error}</p>
        <button
          onClick={handleReset}
          className="mt-6 h-11 px-6 bg-[var(--err)] text-white font-bold rounded-full hover:opacity-90 transition-opacity duration-200"
        >
          Tentar Novamente
        </button>
      </div>
    );

  return (
    <div className="w-full max-w-7xl mx-auto">
      {appState === 'error' && <ErrorDisplay />}
      
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-x-8 gap-y-8 items-center">
        {/* Input Column */}
        <div className="flex flex-col items-center gap-8 w-full">
          <Polaroid caption="Foto original" imageSrc={userImagePreview}>
            <Uploader 
              onClick={createClickHandler(personFileInputRef)}
              onDrop={createDropHandler(handlePersonImageUpload)}
              onDragOver={createDragOverHandler()}
              fileInputRef={personFileInputRef}
              onChange={createFileChangeHandler(handlePersonImageUpload)}
            />
          </Polaroid>

          {appState !== 'uploadingPerson' && (
            <Polaroid caption="Look da internet" imageSrc={lookImagePreview}>
              <Uploader 
                onClick={createClickHandler(lookFileInputRef)}
                onDrop={createDropHandler(handleLookSelect)}
                onDragOver={createDragOverHandler()}
                fileInputRef={lookFileInputRef}
                onChange={createFileChangeHandler(handleLookSelect)}
              />
            </Polaroid>
          )}
        </div>

        {/* Center/Action Column */}
        <div className="flex flex-col items-center justify-center gap-8 h-full">
          {appState !== 'uploadingPerson' && (
            <div className="flex lg:flex-col items-center justify-center gap-6">
                <div className="w-16 h-16 rounded-full bg-black/20 flex items-center justify-center">
                  <SparklesIcon className="w-8 h-8 text-white" />
                </div>
                <HorizontalArrowIcon className="w-20 h-auto text-white/60" />
            </div>
          )}

          {userImage && look && appState === 'uploadingLook' && (
            <button
              onClick={handleGenerateClick}
              className="w-full h-14 bg-[var(--brand)] text-white font-bold py-4 px-6 rounded-full hover:bg-[var(--brand-hover)] transition-transform duration-200 transform hover:scale-105 flex items-center justify-center text-lg focus:outline-none focus:ring-4 focus:ring-[var(--brand)]/50"
            >
              <SparklesIcon className="w-6 h-6 mr-3" />
              Criar Meu Look
            </button>
          )}
        </div>

        {/* Output Column */}
        <div className="flex flex-col items-center gap-8 w-full">
          {appState === 'generating' || appState === 'displaying' ? (
            <>
              <Polaroid
                caption="Resultado"
                imageSrc={generatedImage}
                onClick={appState === 'displaying' ? handleOpenModal : undefined}
              >
                {appState === 'generating' && <LoadingIndicator />}
              </Polaroid>
              
              {appState === 'displaying' && (
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                      onClick={handleReset}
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
              )}
            </>
          ) : (
            <div className="w-full max-w-sm aspect-[1/1.15] flex flex-col items-center justify-center text-center text-[var(--muted)] bg-black/10 border-2 border-dashed border-white/20 rounded-2xl p-8">
               <SparklesIcon className="w-10 h-10 mb-4 text-white/30" />
               <h3 className="font-semibold text-white">Seu resultado aparecerá aqui</h3>
               <p className="text-sm mt-1">Complete os passos à esquerda para começar a mágica.</p>
            </div>
          )}
        </div>
      </div>

      {isModalOpen && generatedImage && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
          onClick={handleCloseModal}
        >
          <style>{`
            @keyframes fade-in {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            .animate-fade-in { animation: fade-in 0.3s ease-out; }
          `}</style>
          <img 
            src={generatedImage} 
            alt="Visualização ampliada do resultado" 
            className="max-w-[95vw] max-h-[95vh] object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <button 
            onClick={handleCloseModal}
            className="absolute top-4 right-4 text-white bg-black/50 rounded-full w-10 h-10 flex items-center justify-center text-2xl font-bold hover:bg-black/80 transition-colors"
            aria-label="Fechar"
          >
            &times;
          </button>
        </div>
      )}
    </div>
  );
};

export default TryOnExperience;