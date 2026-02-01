
'use server';

import { generateAiSensitivity, AiSensitivityInput } from '@/ai/flows/ai-powered-sensitivity-generation';

export async function generateSettingsAction(input: AiSensitivityInput) {
  try {
    const result = await generateAiSensitivity(input);
    if (!result || !result.settings) {
       return { success: false, error: 'A IA retornou uma resposta inesperada. Tente novamente.' };
    }
    return { success: true, data: result.settings };
  } catch (error) {
    console.error('AI sensitivity generation failed:', error);
    return { success: false, error: 'Falha ao gerar sensibilidade com a IA. Tente novamente.' };
  }
}
