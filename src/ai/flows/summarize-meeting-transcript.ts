// Summarize the meeting transcript to extract key discussion points, decisions, and action items.
'use server';

/**
 * @fileOverview Summarizes meeting transcripts to extract key information.
 *
 * - summarizeMeetingTranscript - A function that summarizes the meeting transcript.
 * - SummarizeMeetingTranscriptInput - The input type for the summarizeMeetingTranscript function.
 * - SummarizeMeetingTranscriptOutput - The return type for the summarizeMeetingTranscript function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeMeetingTranscriptInputSchema = z.object({
  transcript: z
    .string()
    .describe('The raw transcript of the meeting.'),
});
export type SummarizeMeetingTranscriptInput = z.infer<
  typeof SummarizeMeetingTranscriptInputSchema
>;

const SummarizeMeetingTranscriptOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the meeting.'),
  keyPhrases: z
    .array(z.string())
    .describe('The most important keywords and phrases discussed during the meeting.'),
  actionItems: z
    .array(z.string())
    .describe('A list of action items mentioned during the meeting, with assigned owners if specified.'),
});
export type SummarizeMeetingTranscriptOutput = z.infer<
  typeof SummarizeMeetingTranscriptOutputSchema
>;

export async function summarizeMeetingTranscript(
  input: SummarizeMeetingTranscriptInput
): Promise<SummarizeMeetingTranscriptOutput> {
  return summarizeMeetingTranscriptFlow(input);
}

const summarizeMeetingTranscriptPrompt = ai.definePrompt({
  name: 'summarizeMeetingTranscriptPrompt',
  input: {schema: SummarizeMeetingTranscriptInputSchema},
  output: {schema: SummarizeMeetingTranscriptOutputSchema},
  prompt: `You are an AI assistant tasked with summarizing meeting transcripts.

  Your goal is to provide a concise summary of the key discussion points, decisions made, and action items identified during the meeting.
  In addition to the summary, extract the most important keywords/phrases and list the action items.

  Transcript:
  {{transcript}}

  Summary:
  Key Phrases:
  Action Items:`, // Ensure LLM lists output values according to these heading so it is properly structured
});

const summarizeMeetingTranscriptFlow = ai.defineFlow(
  {
    name: 'summarizeMeetingTranscriptFlow',
    inputSchema: SummarizeMeetingTranscriptInputSchema,
    outputSchema: SummarizeMeetingTranscriptOutputSchema,
  },
  async input => {
    const {output} = await summarizeMeetingTranscriptPrompt(input);
    return output!;
  }
);
