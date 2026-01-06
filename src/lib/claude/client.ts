import Anthropic from '@anthropic-ai/sdk';
import type { AIAnalysis } from '@/types/analysis';
import type { StockQuote } from '@/types/stock';
import type { TechnicalIndicators } from '@/types/indicators';
import { buildAnalysisPrompt } from './prompts';
import { cache, CACHE_TTL } from '../cache/memory-cache';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function analyzeStock(
  symbol: string,
  quote: StockQuote,
  indicators: TechnicalIndicators,
  priceHistory: { price: number; change: number }[]
): Promise<AIAnalysis> {
  const cacheKey = `analysis:${symbol}`;
  const cached = cache.get<AIAnalysis>(cacheKey);
  if (cached) return cached;

  const prompt = buildAnalysisPrompt(symbol, quote, indicators, priceHistory);

  const message = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 1500,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
  });

  const content = message.content[0];
  if (content.type !== 'text') {
    throw new Error('Unexpected response type from Claude');
  }

  const analysis: AIAnalysis = JSON.parse(content.text);
  analysis.generatedAt = new Date().toISOString();

  cache.set(cacheKey, analysis, CACHE_TTL.ANALYSIS);
  return analysis;
}
