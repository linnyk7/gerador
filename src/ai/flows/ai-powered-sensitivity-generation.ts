'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating AI-powered sensitivity settings.
 *
 * It uses the ai.defineFlow and ai.definePrompt to create a flow that generates personalized sensitivity settings based on device type (Android/iOS) and user preference (low/medium/high).
 *
 * @exports {generateAiSensitivity} - An async function to generate AI-powered sensitivity settings.
 * @exports {AiSensitivityInput} - The input type for the generateAiSensitivity function.
 * @exports {AiSensitivityOutput} - The output type for the generateAiSensitivity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiSensitivityInputSchema = z.object({
  platform: z.enum(['Android', 'iOS']).describe('The device platform: Android or iOS.'),
  sensitivityLevel: z.enum(['low', 'medium', 'high']).describe('The desired sensitivity level: low, medium, or high.'),
});
export type AiSensitivityInput = z.infer<typeof AiSensitivityInputSchema>;

const AiSensitivityOutputSchema = z.object({
  settings: z.record(z.any()).describe('The generated sensitivity settings as a key-value object.'),
});
export type AiSensitivityOutput = z.infer<typeof AiSensitivityOutputSchema>;

export async function generateAiSensitivity(input: AiSensitivityInput): Promise<AiSensitivityOutput> {
  return aiSensitivityFlow(input);
}

const aiSensitivityPrompt = ai.definePrompt({
  name: 'aiSensitivityPrompt',
  input: {schema: AiSensitivityInputSchema},
  output: {schema: AiSensitivityOutputSchema},
  prompt: `You are an AI expert in optimizing device sensitivity settings for mobile games.

  Based on the user's device platform ({{{platform}}}) and desired sensitivity level ({{{sensitivityLevel}}}), generate a set of personalized sensitivity settings.

  The output should be a JSON object containing appropriate settings for the specified platform and sensitivity level. Be reasonable and avoid extremes.

  For Android, include settings like DPI (dots per inch), cursor speed, and animation scale.
  For iOS, include settings like scanning speed, movement repetition, long press duration, cycles, cursor mode, mobile cursor speed, mouse keys, tracking sensitivity and movement tolerance.

  Consider common game genres and player preferences when generating these settings. Try to generate values that you would consider optimal for different player types.

  The generated settings should be provided as a JSON object.  Don't include any introductory or explanatory text before or after the JSON object.
  Ensure that the generated settings align with the chosen platform and sensitivity level.
  `,
});

const aiSensitivityFlow = ai.defineFlow(
  {
    name: 'aiSensitivityFlow',
    inputSchema: AiSensitivityInputSchema,
    outputSchema: AiSensitivityOutputSchema,
  },
  async input => {
    const {output} = await aiSensitivityPrompt(input);
    return output!;
  }
);
