'use client';

import { useQuery } from '@tanstack/react-query';
import type { StockQuote } from '@/types/stock';

async function fetchQuote(symbol: string): Promise<StockQuote> {
  const response = await fetch(`/api/stocks/quote?symbol=${symbol}`);
  if (!response.ok) throw new Error('Failed to fetch quote');
  return response.json();
}

export function useStockQuote(symbol: string | null) {
  return useQuery({
    queryKey: ['stockQuote', symbol],
    queryFn: () => fetchQuote(symbol!),
    enabled: !!symbol,
    refetchInterval: 15000, // Refetch every 15 seconds
    staleTime: 10000,
  });
}
