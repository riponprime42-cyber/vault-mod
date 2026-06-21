'use server';
/**
 * @fileOverview This file defines a Genkit flow for automatically generating professional descriptions
 * and feature summaries for Mod APKs based on their filename and metadata.
 *
 * - autoGenerateApkDescription - A function to trigger the APK description generation.
 * - AutoGenerateApkDescriptionInput - The input type for the generation process.
 * - AutoGenerateApkDescriptionOutput - The output type containing the generated description and features.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AutoGenerateApkDescriptionInputSchema = z.object({
  apkFilename: z.string().describe('The filename of the Mod APK, typically containing the app name and version.'),
  apkMetadata: z.string().optional().describe('Optional additional metadata about the APK, such as developer, genre, or key terms.'),
});
export type AutoGenerateApkDescriptionInput = z.infer<typeof AutoGenerateApkDescriptionInputSchema>;

const AutoGenerateApkDescriptionOutputSchema = z.object({
  description: z.string().describe('A professional, engaging description of the Mod APK.'),
  featuresSummary: z.string().describe('A summary of key features of the Mod APK, preferably as a bulleted list.'),
});
export type AutoGenerateApkDescriptionOutput = z.infer<typeof AutoGenerateApkDescriptionOutputSchema>;

export async function autoGenerateApkDescription(input: AutoGenerateApkDescriptionInput): Promise<AutoGenerateApkDescriptionOutput> {
  return autoGenerateApkDescriptionFlow(input);
}

const autoGenerateApkDescriptionPrompt = ai.definePrompt({
  name: 'autoGenerateApkDescriptionPrompt',
  input: { schema: AutoGenerateApkDescriptionInputSchema },
  output: { schema: AutoGenerateApkDescriptionOutputSchema },
  prompt: `You are an expert copywriter for mobile applications. Your task is to generate a professional and engaging description, along with a summary of key features, for a Mod APK.

Base your response primarily on the provided filename and any optional metadata. Do not make up features or information not implied by the input.

Output the description first, followed by the features summary.

APK Filename: {{{apkFilename}}}

{{#if apkMetadata}}
Additional Metadata: {{{apkMetadata}}}
{{/if}}

`,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE', // Allowing some game content that might be flagged otherwise.
      },
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const autoGenerateApkDescriptionFlow = ai.defineFlow(
  {
    name: 'autoGenerateApkDescriptionFlow',
    inputSchema: AutoGenerateApkDescriptionInputSchema,
    outputSchema: AutoGenerateApkDescriptionOutputSchema,
  },
  async (input) => {
    const { output } = await autoGenerateApkDescriptionPrompt(input);
    return output!;
  }
);
