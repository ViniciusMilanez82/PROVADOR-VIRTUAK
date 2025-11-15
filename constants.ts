import { Outfit } from './types';
// A importação de OUTFIT_IMAGE_DATA não é mais necessária, pois OUTFITS está vazio.

// NOTA: O uso de URLs de imagens externas pode estar sujeito a políticas de CORS.
// Em um ambiente de produção, esses ativos devem ser hospedados em um CDN que você controla.
// CORREÇÃO: As imagens agora são incorporadas como Base64 para garantir confiabilidade e remover problemas de CORS.
export const OUTFITS: Outfit[] = [];
