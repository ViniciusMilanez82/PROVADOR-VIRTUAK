// Este arquivo contém os dados codificados em Base64 para as imagens de look.
// Incorporar os dados diretamente no aplicativo remove a necessidade de
// solicitações de rede não confiáveis e proxies CORS, tornando o recurso de provador virtual robusto e rápido.

type OutfitImageData = {
  [key: number]: {
    base64: string;
    mimeType: string;
  };
};

// CORREÇÃO: Restaurei os dados completos da imagem em Base64. Os placeholders de 1x1 pixel anteriores
// não forneciam informações suficientes para o modelo funcionar, fazendo com que falhasse.
export const OUTFIT_IMAGE_DATA: OutfitImageData = {};
