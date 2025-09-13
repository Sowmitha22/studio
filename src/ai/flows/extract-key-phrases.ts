'use server';

/**
 * @fileOverview Extracts key phrases from a meeting transcript.
 *
 * - extractKeyPhrases - A function that handles the key phrase extraction process.
 * - ExtractKeyPhrasesInput - The input type for the extractKeyPhrases function.
 * - ExtractKeyPhrasesOutput - The return type for the extractKeyPhrases function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractKeyPhrasesInputSchema = z.object({
  transcript: z.string().describe('The raw transcript of the meeting.'),
});
export type ExtractKeyPhrasesInput = z.infer<typeof ExtractKeyPhrasesInputSchema>;

const ExtractKeyPhrasesOutputSchema = z.object({
  keyPhrases: z
    .array(z.string())
    .describe('An array of the most important keywords and phrases.'),
});
export type ExtractKeyPhrasesOutput = z.infer<typeof ExtractKeyPhrasesOutputSchema>;

export async function extractKeyPhrases(input: ExtractKeyPhrasesInput): Promise<ExtractKeyPhrasesOutput> {
  return extractKeyPhrasesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractKeyPhrasesPrompt',
  input: {schema: ExtractKeyPhrasesInputSchema},
  output: {schema: ExtractKeyPhrasesOutputSchema},
  prompt: `You are an AI assistant helping to extract key phrases from meeting transcripts.
  Please read the following transcript and identify the most important keywords and phrases discussed.
  Return them as an array of strings.

  Transcript: {{{transcript}}}`,
});

const extractKeyPhrasesFlow = ai.defineFlow(
  {
    name: 'extractKeyPhrasesFlow',
    inputSchema: ExtractKeyPhrasesInputSchema,
    outputSchema: ExtractKeyPhrasesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
