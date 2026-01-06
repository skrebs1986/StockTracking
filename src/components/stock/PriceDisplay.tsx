'use client';

import { formatCurrency, formatPercent } from '@/lib/utils/format';
import type { StockQuote } from '@/types/stock';

interface PriceDisplayProps {
  quote: StockQuote;
  size?: 'sm' | 'lg';
}

export function PriceDisplay({ quote, size = 'lg' }: PriceDisplayProps) {
  const isPositive = quote.change >= 0;
  const changeColor = isPositive ? 'text-green-500' : 'text-red-500';

  if (size === 'sm') {
    return (
      <div className="flex items-baseline gap-2">
        <span className="font-semibold">{formatCurrency(quote.currentPrice)}</span>
        <span className={`text-sm ${changeColor}`}>
          {isPositive ? '+' : ''}{formatCurrency(quote.change)} ({formatPercent(quote.percentChange)})
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-bold">{formatCurrency(quote.currentPrice)}</span>
        <span className={`text-lg font-medium ${changeColor}`}>
          {isPositive ? '+' : ''}{formatCurrency(quote.change)} ({formatPercent(quote.percentChange)})
        </span>
      </div>
      <div className="flex gap-4 text-sm text-muted-foreground">
        <span>Open: {formatCurrency(quote.openPrice)}</span>
        <span>High: {formatCurrency(quote.highPrice)}</span>
        <span>Low: {formatCurrency(quote.lowPrice)}</span>
        <span>Prev Close: {formatCurrency(quote.previousClose)}</span>
      </div>
    </div>
  );
}
