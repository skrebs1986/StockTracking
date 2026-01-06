'use client';

import { useParams } from 'next/navigation';
import { useMemo } from 'react';
import { SMA, BollingerBands } from 'technicalindicators';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useStockQuote } from '@/hooks/useStockQuote';
import { useStockCandles } from '@/hooks/useStockCandles';
import { useChartSettingsStore } from '@/stores/chart-settings-store';
import { PriceDisplay } from '@/components/stock/PriceDisplay';
import { AddToWatchlist } from '@/components/watchlist/AddToWatchlist';
import { CandlestickChart } from '@/components/charts/CandlestickChart';
import { ChartControls } from '@/components/charts/ChartControls';
import { RSIPanel } from '@/components/indicators/RSIPanel';
import { MACDPanel } from '@/components/indicators/MACDPanel';
import { BollingerPanel } from '@/components/indicators/BollingerPanel';
import { MovingAveragesPanel } from '@/components/indicators/MovingAveragesPanel';
import { AIAnalysisPanel } from '@/components/analysis/AIAnalysisPanel';
import { calculateRSI, calculateMACD, calculateBollingerBands, calculateMovingAverages } from '@/lib/indicators/calculator';

export default function StockPage() {
  const params = useParams();
  const symbol = (params.symbol as string)?.toUpperCase();
  const { timeframe } = useChartSettingsStore();

  const { data: quote, isLoading: quoteLoading } = useStockQuote(symbol);
  const { data: candles, isLoading: candlesLoading } = useStockCandles(symbol, timeframe);

  const indicators = useMemo(() => {
    if (!candles || candles.length < 50) return null;
    const closes = candles.map((c) => c.close);
    return {
      rsi: calculateRSI(closes),
      macd: calculateMACD(closes),
      bollingerBands: calculateBollingerBands(closes),
      movingAverages: calculateMovingAverages(closes),
    };
  }, [candles]);

  const chartIndicators = useMemo(() => {
    if (!candles || candles.length < 20) return {};
    const closes = candles.map((c) => c.close);

    const sma20 = SMA.calculate({ values: closes, period: 20 });
    const sma50 = closes.length >= 50 ? SMA.calculate({ values: closes, period: 50 }) : undefined;
    const sma200 = closes.length >= 200 ? SMA.calculate({ values: closes, period: 200 }) : undefined;

    const bbResult = BollingerBands.calculate({ values: closes, period: 20, stdDev: 2 });
    const bollingerBands = bbResult.length > 0
      ? {
          upper: bbResult.map((b) => b.upper),
          middle: bbResult.map((b) => b.middle),
          lower: bbResult.map((b) => b.lower),
        }
      : undefined;

    return { sma20, sma50, sma200, bollingerBands };
  }, [candles]);

  if (!symbol) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No stock symbol provided.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">{symbol}</h1>
          {quoteLoading ? (
            <div className="mt-2 space-y-2">
              <Skeleton className="h-8 w-40" />
              <Skeleton className="h-4 w-60" />
            </div>
          ) : quote ? (
            <div className="mt-2">
              <PriceDisplay quote={quote} />
            </div>
          ) : null}
        </div>
        <AddToWatchlist symbol={symbol} name={symbol} />
      </div>

      {/* Chart */}
      <Card>
        <CardHeader className="pb-2">
          <ChartControls />
        </CardHeader>
        <CardContent>
          {candlesLoading ? (
            <Skeleton className="h-[400px] w-full" />
          ) : candles && candles.length > 0 ? (
            <CandlestickChart
              candles={candles}
              sma20={chartIndicators.sma20}
              sma50={chartIndicators.sma50}
              sma200={chartIndicators.sma200}
              bollingerBands={chartIndicators.bollingerBands}
            />
          ) : (
            <div className="h-[400px] flex items-center justify-center text-muted-foreground">
              No chart data available
            </div>
          )}
        </CardContent>
      </Card>

      {/* Tabs for Analysis */}
      <Tabs defaultValue="indicators" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="indicators">Technical Indicators</TabsTrigger>
          <TabsTrigger value="ai">AI Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="indicators" className="space-y-4 mt-4">
          {!indicators ? (
            <div className="grid gap-4 md:grid-cols-2">
              <Skeleton className="h-40" />
              <Skeleton className="h-40" />
              <Skeleton className="h-40" />
              <Skeleton className="h-40" />
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              <RSIPanel rsi={indicators.rsi} />
              <MACDPanel macd={indicators.macd} />
              <MovingAveragesPanel
                ma={indicators.movingAverages}
                currentPrice={quote?.currentPrice || 0}
              />
              <BollingerPanel
                bb={indicators.bollingerBands}
                currentPrice={quote?.currentPrice || 0}
              />
            </div>
          )}
        </TabsContent>

        <TabsContent value="ai" className="mt-4">
          <AIAnalysisPanel symbol={symbol} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
