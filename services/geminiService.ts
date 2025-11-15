import { GoogleGenAI, Modality } from '@google/genai';

// Fix: Adhere to the Gemini API guidelines by initializing the client directly
// with `process.env.API_KEY` and assuming it is always available.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateStyledImage = async (
  userImageBase64: string,
  userMimeType: string,
  lookImageBase64: string,
  lookMimeType: string,
): Promise<string | null> => {
  try {
    const model = 'gemini-2.5-flash-image';
    
    // Updated prompt to be more direct and explicit about rules for image generation.
    const userPromptText = `Use Photo 1 as the full-body base photo of a real person. Photo 1 provides:

A visible upper and lower body, in any pose, with original lighting and background that must remain completely unchanged.

A real face that must be preserved pixel-for-pixel (no edits or stylization).

Use Photo 2 as a reference image containing one or more complete clothing pieces — top, bottom, and/or footwear (e.g., shirt + pants, dress + jacket + boots, etc.). This can be a product image, mannequin, or person in a fashion photo.

The AI must:

Analyze every article of clothing in Photo 2 with full precision:

Identify how many clothing pieces are present (e.g., shirt + pants + belt + shoes, or dress + tights + shoes).

Extract details for each part separately:

Topwear: neckline, collar, sleeve type and length, buttons, seams, fabric behavior on shoulders and chest.

Bottomwear: waist fit (high, mid, low), cut (slim, flare, straight), length (above ankle, floor), closure style (zippers, buttons), layering if present.

Footwear: material (leather, canvas, rubber), shaft height (ankle, mid, knee), laces/zippers, thickness of sole, fit around ankle or leg.

Fabric attributes: rigidity, elasticity, opacity, gloss, flowiness, stretch zones.

Color and pattern fidelity: capture exact colors, tones, gradients, and print layouts (e.g. floral, geometric, brand logos).

Accessory integration: if belts, scarves, gloves, socks, tights, or layered undershirts are part of the outfit, each should be recognized and recreated.

Apply the entire outfit to the body of the person in Photo 1 — top, bottom, and footwear — with strict attention to:

Alignment with pose and perspective (front-facing, turned, legs crossed, bent knees, etc.).

Correct proportions and wrap-around geometry (pants wrap around hips, jackets hug the shoulders, shoes align to foot angle).

Draping and weight behavior: heavy coats droop naturally, light fabrics lift slightly with movement, long pants gather at the ankles if oversized.

Shadow realism: cast shadows naturally along seams, hems, under armpits, between thighs, beneath feet on floor, behind hanging fabric.

Strict Prohibitions:

Do NOT omit lower-body clothing. If pants/skirts/shorts are visible in Photo 2, they must be recreated on Photo 1.

Do NOT remove or blur legs, shoes, background, or shadows in Photo 1.

Do NOT crop or center only on the upper torso — always show full-body unless Photo 1 was already cropped.

Do NOT generate substitute clothing if an item is missing in Photo 2 — only generate what is visually confirmed.

Do NOT reinterpret the outfit or invent color schemes — clothing must retain original colors and patterns.

Do NOT modify the face, skin, or pose of the person in Photo 1 in any way.

Output must:

Preserve the original face, skin, body, lighting, and background of Photo 1.

Render clothing in full high-resolution photorealism, including stitching, zippers, buttons, and fabric textures.

Respect depth, scale, and body shape (clothing tension on hips, elbows, knees, chest).

Display every clothing part from head to toe, even if the person is sitting or legs are angled.`;
    
    const userImagePart = {
      inlineData: {
        data: userImageBase64,
        mimeType: userMimeType,
      },
    };

    const lookImagePart = {
      inlineData: {
        data: lookImageBase64,
        mimeType: lookMimeType,
      },
    };

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        // FIX: Reverted to the previous logic. The part order is now [person, look, instruction].
        // This order worked previously and might be more stable.
        parts: [
            userImagePart, // Foto 1
            lookImagePart, // Foto 2
            { text: userPromptText },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    // Fix: Added optional chaining to safely access nested properties on the response object.
    for (const part of response.candidates?.[0]?.content?.parts ?? []) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }
    
    return null;
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw new Error('Falha ao se comunicar com a IA para gerar a imagem.');
  }
};

// Fix: Add and export the missing 'editImageWithText' function.
export const editImageWithText = async (
  imageBase64: string,
  mimeType: string,
  prompt: string,
): Promise<string | null> => {
  try {
    const model = 'gemini-2.5-flash-image';

    const imagePart = {
      inlineData: {
        data: imageBase64,
        mimeType: mimeType,
      },
    };

    const textPart = {
      text: prompt,
    };

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [imagePart, textPart],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts ?? []) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }

    return null;
  } catch (error) {
    console.error('Error calling Gemini API for image editing:', error);
    throw new Error('Falha ao se comunicar com a IA para editar a imagem.');
  }
};
