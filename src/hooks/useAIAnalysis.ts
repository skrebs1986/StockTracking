'use client';

import { useQuery } from '@tanstack/react-query';
import type { StockQuote } from '@/types/stock';
import type { TechnicalIndicators } from '@/types/indicators';
import type { AIAnalysis } from '@/types/analysis';

interface AnalysisResponse {
  symbol: string;
  quote: StockQuote;
  indicators: TechnicalIndicators;
  analysis: AIAnalysis;
}

async function fetchAnalysis(symbol: string): Promise<AnalysisResponse> {
  const response = await fetch(`/api/analysis?symbol=${symbol}`);
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to fetch analysis');
  }
  return response.json();
}

export function useAIAnalysis(symbol: string | null) {
  return useQuery({
    queryKey: ['aiAnalysis', symbol],
    queryFn: () => fetchAnalysis(symbol!),
    enabled: !!symbol,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
  });
}
