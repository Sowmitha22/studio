'use server';

import { summarizeMeetingTranscript } from '@/ai/flows/summarize-meeting-transcript';
import { extractKeyPhrases } from '@/ai/flows/extract-key-phrases';
import { detectActionItems } from '@/ai/flows/detect-action-items';

export type AnalysisResult = {
  summary: string;
  keyPhrases: string[];
  actionItems: { task: string; owner?: string }[];
};

export async function analyzeTranscript(transcript: string): Promise<AnalysisResult> {
    if (!transcript.trim()) {
        throw new Error('Transcript cannot be empty.');
    }
    
    try {
        // Run AI flows in parallel for efficiency
        const [summaryResult, actionItemsResult] = await Promise.all([
            summarizeMeetingTranscript({ transcript }),
            detectActionItems({ transcript }),
        ]);

        return {
            summary: summaryResult.summary,
            keyPhrases: summaryResult.keyPhrases, // summarizeMeetingTranscript also provides key phrases
            actionItems: actionItemsResult.actionItems,
        };
    } catch (e) {
        console.error('Error analyzing transcript:', e);
        // Propagate a user-friendly error message
        throw new Error('Failed to analyze the transcript due to a server error. Please try again later.');
    }
}
