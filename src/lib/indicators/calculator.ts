import { RSI, MACD, BollingerBands, SMA, EMA } from 'technicalindicators';
import type { StockCandle } from '@/types/stock';
import type { TechnicalIndicators, RSIResult, MACDResult, BollingerBandsResult, MovingAveragesResult } from '@/types/indicators';

export function calculateRSI(closes: number[], period = 14): RSIResult {
  const rsiValues = RSI.calculate({ values: closes, period });
  const value = rsiValues[rsiValues.length - 1] || 50;

  let signal: 'overbought' | 'oversold' | 'neutral' = 'neutral';
  if (value >= 70) signal = 'overbought';
  else if (value <= 30) signal = 'oversold';

  return { value, signal };
}

export function calculateMACD(
  closes: number[],
  fastPeriod = 12,
  slowPeriod = 26,
  signalPeriod = 9
): MACDResult {
  const macdResult = MACD.calculate({
    values: closes,
    fastPeriod,
    slowPeriod,
    signalPeriod,
    SimpleMAOscillator: false,
    SimpleMASignal: false,
  });

  const latest = macdResult[macdResult.length - 1];
  const macdLine = latest?.MACD ?? 0;
  const signalLine = latest?.signal ?? 0;
  const histogram = latest?.histogram ?? 0;

  let signal: 'bullish' | 'bearish' | 'neutral' = 'neutral';
  if (histogram > 0 && macdLine > signalLine) signal = 'bullish';
  else if (histogram < 0 && macdLine < signalLine) signal = 'bearish';

  return { macdLine, signalLine, histogram, signal };
}

export function calculateBollingerBands(
  closes: number[],
  period = 20,
  stdDev = 2
): BollingerBandsResult {
  const bbResult = BollingerBands.calculate({
    values: closes,
    period,
    stdDev,
  });

  const latest = bbResult[bbResult.length - 1];
  const upper = latest?.upper ?? 0;
  const middle = latest?.middle ?? 0;
  const lower = latest?.lower ?? 0;
  const currentPrice = closes[closes.length - 1];

  // %B = (Price - Lower Band) / (Upper Band - Lower Band)
  const percentB = upper !== lower ? (currentPrice - lower) / (upper - lower) : 0.5;

  // Bandwidth = (Upper Band - Lower Band) / Middle Band * 100
  const bandwidth = middle !== 0 ? ((upper - lower) / middle) * 100 : 0;

  return { upper, middle, lower, percentB, bandwidth };
}

export function calculateMovingAverages(closes: number[]): MovingAveragesResult {
  const sma20Values = SMA.calculate({ values: closes, period: 20 });
  const sma50Values = SMA.calculate({ values: closes, period: 50 });
  const sma200Values = SMA.calculate({ values: closes, period: 200 });
  const ema12Values = EMA.calculate({ values: closes, period: 12 });
  const ema26Values = EMA.calculate({ values: closes, period: 26 });

  return {
    sma20: sma20Values[sma20Values.length - 1] || 0,
    sma50: sma50Values[sma50Values.length - 1] || 0,
    sma200: sma200Values[sma200Values.length - 1] || 0,
    ema12: ema12Values[ema12Values.length - 1] || 0,
    ema26: ema26Values[ema26Values.length - 1] || 0,
  };
}

export function calculateAllIndicators(candles: StockCandle[]): TechnicalIndicators {
  const closes = candles.map((c) => c.close);

  return {
    rsi: calculateRSI(closes),
    macd: calculateMACD(closes),
    bollingerBands: calculateBollingerBands(closes),
    movingAverages: calculateMovingAverages(closes),
  };
}

export function getPriceHistory(candles: StockCandle[]): { price: number; change: number }[] {
  return candles.slice(-10).map((candle, i, arr) => {
    const prevClose = i > 0 ? arr[i - 1].close : candle.open;
    const change = prevClose !== 0 ? ((candle.close - prevClose) / prevClose) * 100 : 0;
    return { price: candle.close, change };
  });
}
