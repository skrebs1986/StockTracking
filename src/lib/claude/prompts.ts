import type { StockQuote } from '@/types/stock';
import type { TechnicalIndicators } from '@/types/indicators';

export function buildAnalysisPrompt(
  symbol: string,
  quote: StockQuote,
  indicators: TechnicalIndicators,
  priceHistory: { price: number; change: number }[]
): string {
  const priceAction = priceHistory
    .slice(-5)
    .map((p, i) => `Day ${i + 1}: $${p.price.toFixed(2)} (${p.change >= 0 ? '+' : ''}${p.change.toFixed(2)}%)`)
    .join(', ');

  return `You are a professional stock analyst. Analyze the following stock data and provide a comprehensive analysis.

Stock: ${symbol}
Current Price: $${quote.currentPrice.toFixed(2)}
Daily Change: ${quote.change >= 0 ? '+' : ''}$${quote.change.toFixed(2)} (${quote.percentChange >= 0 ? '+' : ''}${quote.percentChange.toFixed(2)}%)
Day Range: $${quote.lowPrice.toFixed(2)} - $${quote.highPrice.toFixed(2)}
Previous Close: $${quote.previousClose.toFixed(2)}

Technical Indicators:
- RSI (14): ${indicators.rsi.value.toFixed(2)} [${indicators.rsi.signal}]
- MACD: Line ${indicators.macd.macdLine.toFixed(4)}, Signal ${indicators.macd.signalLine.toFixed(4)}, Histogram ${indicators.macd.histogram.toFixed(4)} [${indicators.macd.signal}]
- Moving Averages: SMA20 $${indicators.movingAverages.sma20.toFixed(2)}, SMA50 $${indicators.movingAverages.sma50.toFixed(2)}, SMA200 $${indicators.movingAverages.sma200.toFixed(2)}
- Bollinger Bands: Upper $${indicators.bollingerBands.upper.toFixed(2)}, Middle $${indicators.bollingerBands.middle.toFixed(2)}, Lower $${indicators.bollingerBands.lower.toFixed(2)}
- %B: ${indicators.bollingerBands.percentB.toFixed(2)}, Bandwidth: ${indicators.bollingerBands.bandwidth.toFixed(2)}%

Recent Price Action: ${priceAction}

Provide your analysis in the following JSON format:
{
  "recommendation": "BUY" | "SELL" | "HOLD",
  "confidence": "High" | "Medium" | "Low",
  "insights": ["insight1", "insight2", "insight3"],
  "technicalSummary": "Brief summary of technical analysis",
  "riskFactors": ["risk1", "risk2"],
  "priceTargets": {
    "shortTerm": number,
    "mediumTerm": number
  },
  "disclaimer": "This is AI-generated analysis for educational purposes only. Not financial advice. Always do your own research and consult a financial advisor before making investment decisions."
}

IMPORTANT: Respond ONLY with valid JSON, no additional text.`;
}
