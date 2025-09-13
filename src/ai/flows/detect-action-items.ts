'use server';

/**
 * @fileOverview This file defines a Genkit flow for detecting action items in a meeting transcript.
 *
 * The flow extracts action items and their assigned owners from the given transcript.
 * It exports the `detectActionItems` function, the `DetectActionItemsInput` type, and the `DetectActionItemsOutput` type.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectActionItemsInputSchema = z.object({
  transcript: z
    .string()
    .describe('The raw transcript of the meeting.'),
});
export type DetectActionItemsInput = z.infer<typeof DetectActionItemsInputSchema>;

const DetectActionItemsOutputSchema = z.object({
  actionItems: z.array(
    z.object({
      task: z.string().describe('The description of the action item task.'),
      owner: z
        .string()
        .describe('The person responsible for the action item.')
        .optional(),
    })
  ).describe('A list of action items detected in the transcript.'),
});
export type DetectActionItemsOutput = z.infer<typeof DetectActionItemsOutputSchema>;

export async function detectActionItems(input: DetectActionItemsInput): Promise<DetectActionItemsOutput> {
  return detectActionItemsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectActionItemsPrompt',
  input: {schema: DetectActionItemsInputSchema},
  output: {schema: DetectActionItemsOutputSchema},
  prompt: `You are an AI assistant tasked with extracting action items from meeting transcripts.

  Analyze the following transcript and identify all action items mentioned, along with their assigned owners if specified.

  Transcript: {{{transcript}}}

  Format the output as a JSON array of objects, where each object has a "task" field describing the action item and an optional "owner" field indicating the person responsible.
  If no owner is specified, omit the owner field. Be brief, only include the action items without any additional conversational text.

  Example:
  [
    {
      "task": "Send out meeting notes to attendees",
      "owner": "John Doe"
    },
    {
      "task": "Schedule follow-up meeting with stakeholders"
    }
  ]
  `,
});

const detectActionItemsFlow = ai.defineFlow(
  {
    name: 'detectActionItemsFlow',
    inputSchema: DetectActionItemsInputSchema,
    outputSchema: DetectActionItemsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
