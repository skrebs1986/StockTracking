import { NextResponse } from 'next/server';
import { finnhubClient } from '@/lib/finnhub/client';
import { analyzeStock } from '@/lib/claude/client';
import { calculateAllIndicators, getPriceHistory } from '@/lib/indicators/calculator';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get('symbol');

  if (!symbol) {
    return NextResponse.json({ error: 'Symbol parameter is required' }, { status: 400 });
  }

  try {
    // Fetch quote and candles in parallel
    const [quote, candles] = await Promise.all([
      finnhubClient.getQuote(symbol.toUpperCase()),
      finnhubClient.getCandles(symbol.toUpperCase(), 'D',
        Math.floor(Date.now() / 1000) - 365 * 24 * 60 * 60,
        Math.floor(Date.now() / 1000)
      ),
    ]);

    if (candles.length < 50) {
      return NextResponse.json(
        { error: 'Insufficient historical data for analysis' },
        { status: 400 }
      );
    }

    const indicators = calculateAllIndicators(candles);
    const priceHistory = getPriceHistory(candles);

    const analysis = await analyzeStock(symbol.toUpperCase(), quote, indicators, priceHistory);

    return NextResponse.json({
      symbol: symbol.toUpperCase(),
      quote,
      indicators,
      analysis,
    });
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze stock' },
      { status: 500 }
    );
  }
}
