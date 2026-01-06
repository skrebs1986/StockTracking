'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useAIAnalysis } from '@/hooks/useAIAnalysis';
import { formatCurrency } from '@/lib/utils/format';

interface AIAnalysisPanelProps {
  symbol: string;
}

export function AIAnalysisPanel({ symbol }: AIAnalysisPanelProps) {
  const { data, isLoading, error } = useAIAnalysis(symbol);

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">AI Analysis</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">AI Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Unable to generate analysis. Please ensure you have sufficient historical data.
          </p>
        </CardContent>
      </Card>
    );
  }

  if (!data?.analysis) return null;

  const { analysis } = data;

  const getRecommendationColor = () => {
    switch (analysis.recommendation) {
      case 'BUY':
        return 'bg-green-500';
      case 'SELL':
        return 'bg-red-500';
      default:
        return 'bg-yellow-500';
    }
  };

  const getConfidenceColor = () => {
    switch (analysis.confidence) {
      case 'High':
        return 'bg-green-500/20 text-green-500';
      case 'Medium':
        return 'bg-yellow-500/20 text-yellow-500';
      default:
        return 'bg-gray-500/20 text-gray-500';
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">AI Analysis</CardTitle>
          <div className="flex gap-2">
            <Badge className={getRecommendationColor()}>
              {analysis.recommendation}
            </Badge>
            <Badge variant="outline" className={getConfidenceColor()}>
              {analysis.confidence} Confidence
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Key Insights */}
        <div>
          <h4 className="text-sm font-medium mb-2">Key Insights</h4>
          <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
            {analysis.insights.map((insight, i) => (
              <li key={i}>{insight}</li>
            ))}
          </ul>
        </div>

        {/* Technical Summary */}
        <div>
          <h4 className="text-sm font-medium mb-2">Technical Summary</h4>
          <p className="text-sm text-muted-foreground">{analysis.technicalSummary}</p>
        </div>

        {/* Price Targets */}
        <div>
          <h4 className="text-sm font-medium mb-2">Price Targets</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg bg-muted p-3">
              <div className="text-xs text-muted-foreground">Short-Term</div>
              <div className="text-lg font-semibold">{formatCurrency(analysis.priceTargets.shortTerm)}</div>
            </div>
            <div className="rounded-lg bg-muted p-3">
              <div className="text-xs text-muted-foreground">Medium-Term</div>
              <div className="text-lg font-semibold">{formatCurrency(analysis.priceTargets.mediumTerm)}</div>
            </div>
          </div>
        </div>

        {/* Risk Factors */}
        <div>
          <h4 className="text-sm font-medium mb-2">Risk Factors</h4>
          <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
            {analysis.riskFactors.map((risk, i) => (
              <li key={i}>{risk}</li>
            ))}
          </ul>
        </div>

        {/* Disclaimer */}
        <div className="rounded-lg bg-muted/50 p-3">
          <p className="text-xs text-muted-foreground">{analysis.disclaimer}</p>
        </div>

        {/* Generated At */}
        <div className="text-xs text-muted-foreground text-right">
          Generated: {new Date(analysis.generatedAt).toLocaleString()}
        </div>
      </CardContent>
    </Card>
  );
}
