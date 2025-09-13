'use client';

import type { AnalysisResult } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Download, ListChecks, FileText, Key } from 'lucide-react';

interface SummaryResultsProps {
  result: AnalysisResult;
}

export default function SummaryResults({ result }: SummaryResultsProps) {
  const handleDownload = () => {
    const { summary, keyPhrases, actionItems } = result;
    
    let textContent = `MEETING SUMMARY\n================\n\n${summary}\n\n`;

    if (keyPhrases.length > 0) {
      textContent += `KEY PHRASES\n=============\n- ${keyPhrases.join('\n- ')}\n\n`;
    }

    if (actionItems.length > 0) {
      textContent += `ACTION ITEMS\n==============\n`;
      actionItems.forEach(item => {
        textContent += `- ${item.task}${item.owner ? ` (Owner: ${item.owner})` : ''}\n`;
      });
    }

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'meeting-summary.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-end">
        <Button onClick={handleDownload}>
          <Download className="mr-2 h-4 w-4" />
          Download Summary
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <FileText className="w-6 h-6 text-primary" />
            Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="whitespace-pre-wrap leading-relaxed">{result.summary}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <Key className="w-6 h-6 text-primary" />
            Key Phrases
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {result.keyPhrases.map((phrase, index) => (
              <Badge key={index} variant="secondary" className="text-sm">
                {phrase}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <ListChecks className="w-6 h-6 text-primary" />
            Action Items
          </CardTitle>
        </CardHeader>
        <CardContent>
          {result.actionItems.length > 0 ? (
            <ul className="space-y-4">
              {result.actionItems.map((item, index) => (
                <li key={index} className="flex gap-3">
                  <ListChecks className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <span className="font-medium">{item.task}</span>
                    {item.owner && (
                      <span className="ml-2 text-sm text-muted-foreground">
                        (Owner: {item.owner})
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">No action items were detected.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
