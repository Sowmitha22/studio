import { BrainCircuit } from 'lucide-react';

export default function PageHeader() {
  return (
    <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center bg-primary/10 text-primary p-3 rounded-full mb-4">
             <BrainCircuit className="h-8 w-8" />
        </div>
      <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight">
        Meeting Summarizer AI
      </h1>
      <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
        Instantly transform lengthy meeting transcripts into clear summaries, key takeaways, and actionable items.
      </p>
    </div>
  );
}
