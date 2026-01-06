'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils/format';
import type { MovingAveragesResult } from '@/types/indicators';

interface MovingAveragesPanelProps {
  ma: MovingAveragesResult;
  currentPrice: number;
}

export function MovingAveragesPanel({ ma, currentPrice }: MovingAveragesPanelProps) {
  const getTrendSignal = (maValue: number) => {
    if (maValue === 0) return { label: 'N/A', color: 'text-muted-foreground' };
    const diff = ((currentPrice - maValue) / maValue) * 100;
    if (diff > 0) {
      return { label: `+${diff.toFixed(1)}%`, color: 'text-green-500' };
    }
    return { label: `${diff.toFixed(1)}%`, color: 'text-red-500' };
  };

  const getOverallTrend = () => {
    let bullishCount = 0;
    if (currentPrice > ma.sma20) bullishCount++;
    if (currentPrice > ma.sma50) bullishCount++;
    if (currentPrice > ma.sma200) bullishCount++;
    if (ma.sma20 > ma.sma50) bullishCount++;
    if (ma.sma50 > ma.sma200) bullishCount++;

    if (bullishCount >= 4) return { label: 'Bullish', color: 'text-green-500' };
    if (bullishCount <= 1) return { label: 'Bearish', color: 'text-red-500' };
    return { label: 'Mixed', color: 'text-yellow-500' };
  };

  const trend = getOverallTrend();

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium">Moving Averages</CardTitle>
          <span className={`text-sm font-medium ${trend.color}`}>{trend.label}</span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {[
            { label: 'SMA 20', value: ma.sma20, color: '#f59e0b' },
            { label: 'SMA 50', value: ma.sma50, color: '#8b5cf6' },
            { label: 'SMA 200', value: ma.sma200, color: '#ec4899' },
            { label: 'EMA 12', value: ma.ema12, color: '#06b6d4' },
            { label: 'EMA 26', value: ma.ema26, color: '#84cc16' },
          ].map((item) => {
            const signal = getTrendSignal(item.value);
            return (
              <div key={item.label} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm">{item.label}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium">
                    {item.value ? formatCurrency(item.value) : 'N/A'}
                  </span>
                  <span className={`text-xs ${signal.color}`}>{signal.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
