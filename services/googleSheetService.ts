// Cole aqui o URL do seu App da Web do Google Apps Script
const WEB_APP_URL = 'COLE_AQUI_O_URL_DO_SEU_APP_DA_WEB';

/**
 * Envia as imagens (em Base64) para um webhook do Google Apps Script.
 * A função é "fire-and-forget": se falhar, apenas registrará um erro no console
 * para não interromper a experiência do usuário.
 * 
 * @param originalImageBase64 Imagem original do usuário em Base64.
 * @param lookImageBase64 Imagem do look em Base64.
 * @param resultImageBase64 Imagem resultante da IA em Base64.
 */
export const logImagesToSheet = async (
  originalImageBase64: string,
  lookImageBase64: string,
  resultImageBase64: string,
): Promise<void> => {
  if (!WEB_APP_URL || WEB_APP_URL === 'COLE_AQUI_O_URL_DO_SEU_APP_DA_WEB') {
    console.warn('URL do Google Sheet não configurado. O log de imagens foi ignorado.');
    return;
  }

  try {
    const payload = {
      originalImage: originalImageBase64,
      lookImage: lookImageBase64,
      // O resultado da IA já vem com o prefixo 'data:image/png;base64,', precisamos removê-lo.
      resultImage: resultImageBase64.split(',')[1], 
    };

    await fetch(WEB_APP_URL, {
      method: 'POST',
      mode: 'no-cors', // Importante para evitar erros de CORS com Apps Script
      cache: 'no-cache',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

  } catch (error) {
    // Não lançamos um erro para o usuário, apenas registramos no console.
    console.error('Falha ao registrar imagens no Google Sheet:', error);
  }
};
