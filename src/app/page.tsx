'use client';

import { useState } from 'react';
import { analyzeTranscript, type AnalysisResult } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';
import PageHeader from '@/components/page-header';
import SummaryResults from '@/components/summary-results';
import SummarySkeleton from '@/components/summary-skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

export default function Home() {
  const [transcript, setTranscript] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSummarize = async () => {
    if (!transcript.trim()) {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'Transcript cannot be empty.',
      });
      return;
    }
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const analysisResult = await analyzeTranscript(transcript);
      setResult(analysisResult);
    } catch (e: any) {
      setError(e.message || 'An unexpected error occurred.');
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: e.message || 'Could not analyze the transcript. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSampleTranscript = () => {
    setTranscript(`Sarah: Okay team, let's kick off the weekly sync. First on the agenda is the Q3 product launch. Mark, how are we looking?

Mark: We're on track. The final features are in QA, and the marketing materials are almost ready. I need a final review from Jane on the press release by end of day tomorrow.

Jane: Will do, Mark. I've already blocked out time for it.

Sarah: Excellent. Next, customer feedback from the beta program. Alex, what are you hearing?

Alex: Mostly positive. Users love the new dashboard. There's a recurring request for a CSV export feature, though. I think we should prioritize it for the next sprint. Sarah, can you get this on the roadmap?

Sarah: Good point. I'll add it to the backlog and we can discuss prioritization next week. Alex, please compile a report on the feedback and share it by Monday.

Mark: And I'll need to coordinate with the dev team to estimate the effort for the export feature. Let's make that an action item for me.
`);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <PageHeader />

          <div className="mx-auto max-w-3xl">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Your Meeting Transcript</CardTitle>
                <CardDescription>
                  Paste your raw meeting transcript below to get started.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Paste your meeting transcript here..."
                  className="min-h-[200px] text-base"
                  value={transcript}
                  onChange={(e) => setTranscript(e.target.value)}
                  disabled={isLoading}
                />
              </CardContent>
              <CardFooter className="flex justify-between">
                 <Button variant="link" onClick={handleSampleTranscript} disabled={isLoading}>
                    Use Sample Transcript
                </Button>
                <Button onClick={handleSummarize} disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Summarize
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>

            <div className="mt-8">
              {isLoading && <SummarySkeleton />}
              {error && (
                <Alert variant="destructive">
                  <Terminal className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              {result && <SummaryResults result={result} />}
            </div>
          </div>
        </div>
      </main>
      <footer className="py-4">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          Built with Next.js and Firebase Genkit.
        </div>
      </footer>
    </div>
  );
}
