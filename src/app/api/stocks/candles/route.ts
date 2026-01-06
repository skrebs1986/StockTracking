import { NextResponse } from 'next/server';
import { finnhubClient } from '@/lib/finnhub/client';
import type { CandleResolution } from '@/lib/finnhub/types';
import type { TimeFrame } from '@/types/stock';

const TIMEFRAME_CONFIG: Record<TimeFrame, { resolution: CandleResolution; days: number }> = {
  '1D': { resolution: '5', days: 1 },
  '1W': { resolution: '15', days: 7 },
  '1M': { resolution: '60', days: 30 },
  '3M': { resolution: 'D', days: 90 },
  '6M': { resolution: 'D', days: 180 },
  '1Y': { resolution: 'D', days: 365 },
  '5Y': { resolution: 'W', days: 1825 },
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get('symbol');
  const timeframe = (searchParams.get('timeframe') || '1M') as TimeFrame;

  if (!symbol) {
    return NextResponse.json({ error: 'Symbol parameter is required' }, { status: 400 });
  }

  const config = TIMEFRAME_CONFIG[timeframe];
  if (!config) {
    return NextResponse.json({ error: 'Invalid timeframe' }, { status: 400 });
  }

  const to = Math.floor(Date.now() / 1000);
  const from = to - config.days * 24 * 60 * 60;

  try {
    const candles = await finnhubClient.getCandles(
      symbol.toUpperCase(),
      config.resolution,
      from,
      to
    );
    return NextResponse.json(candles);
  } catch (error) {
    console.error('Candles error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch candles' },
      { status: 500 }
    );
  }
}
