export interface RSIResult {
  value: number;
  signal: 'overbought' | 'oversold' | 'neutral';
}

export interface MACDResult {
  macdLine: number;
  signalLine: number;
  histogram: number;
  signal: 'bullish' | 'bearish' | 'neutral';
}

export interface BollingerBandsResult {
  upper: number;
  middle: number;
  lower: number;
  percentB: number;
  bandwidth: number;
}

export interface MovingAveragesResult {
  sma20: number;
  sma50: number;
  sma200: number;
  ema12: number;
  ema26: number;
}

export interface TechnicalIndicators {
  rsi: RSIResult;
  macd: MACDResult;
  bollingerBands: BollingerBandsResult;
  movingAverages: MovingAveragesResult;
}
