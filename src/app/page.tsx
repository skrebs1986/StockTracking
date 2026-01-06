'use client';

import { WatchlistPanel } from '@/components/watchlist/WatchlistPanel';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const POPULAR_STOCKS = [
  { symbol: 'AAPL', name: 'Apple Inc.' },
  { symbol: 'MSFT', name: 'Microsoft Corporation' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.' },
  { symbol: 'NVDA', name: 'NVIDIA Corporation' },
  { symbol: 'TSLA', name: 'Tesla Inc.' },
];

export default function HomePage() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {/* Main content */}
      <div className="md:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Welcome to StockTracker</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Track stock prices, analyze technical indicators, and get AI-powered recommendations.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border p-4">
                <h3 className="font-semibold mb-2">Real-time Data</h3>
                <p className="text-sm text-muted-foreground">
                  Get live stock prices with automatic updates every 15 seconds.
                </p>
              </div>
              <div className="rounded-lg border p-4">
                <h3 className="font-semibold mb-2">Technical Analysis</h3>
                <p className="text-sm text-muted-foreground">
                  RSI, MACD, Moving Averages, and Bollinger Bands at your fingertips.
                </p>
              </div>
              <div className="rounded-lg border p-4">
                <h3 className="font-semibold mb-2">AI Insights</h3>
                <p className="text-sm text-muted-foreground">
                  Get AI-powered analysis with buy/sell/hold recommendations.
                </p>
              </div>
              <div className="rounded-lg border p-4">
                <h3 className="font-semibold mb-2">Interactive Charts</h3>
                <p className="text-sm text-muted-foreground">
                  Candlestick and line charts with zoom, pan, and indicator overlays.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Popular stocks */}
        <Card>
          <CardHeader>
            <CardTitle>Popular Stocks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {POPULAR_STOCKS.map((stock) => (
                <a
                  key={stock.symbol}
                  href={`/stock/${stock.symbol}`}
                  className="flex items-center gap-3 rounded-lg border p-3 hover:bg-accent transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-sm">
                    {stock.symbol.slice(0, 2)}
                  </div>
                  <div>
                    <p className="font-medium">{stock.symbol}</p>
                    <p className="text-xs text-muted-foreground truncate max-w-[120px]">
                      {stock.name}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        <WatchlistPanel />
      </div>
    </div>
  );
}
