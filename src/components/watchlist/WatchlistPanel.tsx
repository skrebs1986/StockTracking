'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StockCard } from '@/components/stock/StockCard';
import { useWatchlistStore } from '@/stores/watchlist-store';

export function WatchlistPanel() {
  const { items } = useWatchlistStore();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Watchlist</CardTitle>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            Your watchlist is empty. Search for stocks to add them.
          </p>
        ) : (
          <div className="space-y-2">
            {items.map((item) => (
              <StockCard key={item.symbol} symbol={item.symbol} name={item.name} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
