import { config } from 'dotenv';
config();

import '@/ai/flows/detect-action-items.ts';
import '@/ai/flows/extract-key-phrases.ts';
import '@/ai/flows/summarize-meeting-transcript.ts';