'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { useStockQuote } from '@/hooks/useStockQuote';
import { Skeleton } from '@/components/ui/skeleton';
import { formatCurrency, formatPercent } from '@/lib/utils/format';

interface StockCardProps {
  symbol: string;
  name?: string;
}

export function StockCard({ symbol, name }: StockCardProps) {
  const { data: quote, isLoading } = useStockQuote(symbol);

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <Skeleton className="h-5 w-16 mb-1" />
              <Skeleton className="h-4 w-24" />
            </div>
            <div className="text-right">
              <Skeleton className="h-5 w-20 mb-1" />
              <Skeleton className="h-4 w-16" />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!quote) return null;

  const isPositive = quote.change >= 0;
  const changeColor = isPositive ? 'text-green-500' : 'text-red-500';

  return (
    <Link href={`/stock/${symbol}`}>
      <Card className="hover:bg-accent/50 transition-colors cursor-pointer">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold">{symbol}</p>
              {name && (
                <p className="text-sm text-muted-foreground truncate max-w-[150px]">
                  {name}
                </p>
              )}
            </div>
            <div className="text-right">
              <p className="font-semibold">{formatCurrency(quote.currentPrice)}</p>
              <p className={`text-sm ${changeColor}`}>
                {formatPercent(quote.percentChange)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
