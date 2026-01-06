'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { RSIResult } from '@/types/indicators';

interface RSIPanelProps {
  rsi: RSIResult;
}

export function RSIPanel({ rsi }: RSIPanelProps) {
  const getSignalColor = () => {
    switch (rsi.signal) {
      case 'overbought':
        return 'bg-red-500';
      case 'oversold':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getBarColor = () => {
    if (rsi.value >= 70) return 'bg-red-500';
    if (rsi.value <= 30) return 'bg-green-500';
    if (rsi.value >= 60) return 'bg-yellow-500';
    if (rsi.value <= 40) return 'bg-yellow-500';
    return 'bg-blue-500';
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium">RSI (14)</CardTitle>
          <Badge className={getSignalColor()}>
            {rsi.signal.charAt(0).toUpperCase() + rsi.signal.slice(1)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="text-2xl font-bold">{rsi.value.toFixed(2)}</div>
          <div className="relative h-2 w-full rounded-full bg-muted">
            <div
              className={`absolute h-full rounded-full ${getBarColor()}`}
              style={{ width: `${rsi.value}%` }}
            />
            {/* Overbought/Oversold markers */}
            <div className="absolute top-0 h-full w-px bg-red-500/50" style={{ left: '70%' }} />
            <div className="absolute top-0 h-full w-px bg-green-500/50" style={{ left: '30%' }} />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Oversold (30)</span>
            <span>Overbought (70)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
