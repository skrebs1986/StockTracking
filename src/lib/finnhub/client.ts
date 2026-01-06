import { rateLimiter } from './rate-limiter';
import { cache, CACHE_TTL } from '../cache/memory-cache';
import type {
  FinnhubQuote,
  FinnhubCandles,
  FinnhubProfile,
  FinnhubSearchResult,
  CandleResolution,
} from './types';
import type { StockQuote, StockCandle, StockProfile, StockSearchResult } from '@/types/stock';

const FINNHUB_BASE_URL = 'https://finnhub.io/api/v1';

class FinnhubClient {
  private apiKey: string;

  constructor() {
    this.apiKey = process.env.FINNHUB_API_KEY || '';
  }

  private async fetch<T>(endpoint: string): Promise<T> {
    const url = `${FINNHUB_BASE_URL}${endpoint}&token=${this.apiKey}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Finnhub API error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async getQuote(symbol: string): Promise<StockQuote> {
    const cacheKey = `quote:${symbol}`;
    const cached = cache.get<StockQuote>(cacheKey);
    if (cached) return cached;

    const data = await rateLimiter.enqueue(() =>
      this.fetch<FinnhubQuote>(`/quote?symbol=${symbol}`)
    );

    const quote: StockQuote = {
      symbol,
      currentPrice: data.c,
      change: data.d,
      percentChange: data.dp,
      highPrice: data.h,
      lowPrice: data.l,
      openPrice: data.o,
      previousClose: data.pc,
      timestamp: data.t * 1000,
    };

    cache.set(cacheKey, quote, CACHE_TTL.QUOTE);
    return quote;
  }

  async getCandles(
    symbol: string,
    resolution: CandleResolution,
    from: number,
    to: number
  ): Promise<StockCandle[]> {
    const cacheKey = `candles:${symbol}:${resolution}:${from}:${to}`;
    const cached = cache.get<StockCandle[]>(cacheKey);
    if (cached) return cached;

    const data = await rateLimiter.enqueue(() =>
      this.fetch<FinnhubCandles>(
        `/stock/candle?symbol=${symbol}&resolution=${resolution}&from=${from}&to=${to}`
      )
    );

    if (data.s === 'no_data' || !data.c) {
      return [];
    }

    const candles: StockCandle[] = data.t.map((timestamp, i) => ({
      timestamp: timestamp * 1000,
      open: data.o[i],
      high: data.h[i],
      low: data.l[i],
      close: data.c[i],
      volume: data.v[i],
    }));

    const ttl = resolution === 'D' || resolution === 'W' || resolution === 'M'
      ? CACHE_TTL.CANDLES_DAILY
      : CACHE_TTL.CANDLES_INTRADAY;

    cache.set(cacheKey, candles, ttl);
    return candles;
  }

  async getProfile(symbol: string): Promise<StockProfile | null> {
    const cacheKey = `profile:${symbol}`;
    const cached = cache.get<StockProfile>(cacheKey);
    if (cached) return cached;

    const data = await rateLimiter.enqueue(() =>
      this.fetch<FinnhubProfile>(`/stock/profile2?symbol=${symbol}`)
    );

    if (!data.name) {
      return null;
    }

    const profile: StockProfile = {
      symbol: data.ticker,
      name: data.name,
      country: data.country,
      currency: data.currency,
      exchange: data.exchange,
      industry: data.finnhubIndustry,
      logo: data.logo,
      marketCap: data.marketCapitalization,
      weburl: data.weburl,
    };

    cache.set(cacheKey, profile, CACHE_TTL.PROFILE);
    return profile;
  }

  async search(query: string): Promise<StockSearchResult[]> {
    if (!query || query.length < 1) return [];

    const cacheKey = `search:${query.toLowerCase()}`;
    const cached = cache.get<StockSearchResult[]>(cacheKey);
    if (cached) return cached;

    const data = await rateLimiter.enqueue(() =>
      this.fetch<FinnhubSearchResult>(`/search?q=${encodeURIComponent(query)}`)
    );

    const results: StockSearchResult[] = data.result
      .filter((r) => r.type === 'Common Stock')
      .slice(0, 10)
      .map((r) => ({
        symbol: r.symbol,
        description: r.description,
        type: r.type,
      }));

    cache.set(cacheKey, results, CACHE_TTL.SEARCH);
    return results;
  }
}

export const finnhubClient = new FinnhubClient();
