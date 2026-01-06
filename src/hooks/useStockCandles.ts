'use client';

import { useQuery } from '@tanstack/react-query';
import type { StockCandle, TimeFrame } from '@/types/stock';

async function fetchCandles(symbol: string, timeframe: TimeFrame): Promise<StockCandle[]> {
  const response = await fetch(`/api/stocks/candles?symbol=${symbol}&timeframe=${timeframe}`);
  if (!response.ok) throw new Error('Failed to fetch candles');
  return response.json();
}

export function useStockCandles(symbol: string | null, timeframe: TimeFrame) {
  return useQuery({
    queryKey: ['stockCandles', symbol, timeframe],
    queryFn: () => fetchCandles(symbol!, timeframe),
    enabled: !!symbol,
    staleTime: 60000, // 1 minute
  });
}
