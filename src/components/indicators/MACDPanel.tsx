'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { MACDResult } from '@/types/indicators';

interface MACDPanelProps {
  macd: MACDResult;
}

export function MACDPanel({ macd }: MACDPanelProps) {
  const getSignalColor = () => {
    switch (macd.signal) {
      case 'bullish':
        return 'bg-green-500';
      case 'bearish':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium">MACD (12, 26, 9)</CardTitle>
          <Badge className={getSignalColor()}>
            {macd.signal.charAt(0).toUpperCase() + macd.signal.slice(1)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-xs text-muted-foreground">MACD Line</div>
            <div className={`font-semibold ${macd.macdLine >= 0 ? 'text-green-500' : 'text-red-500'}`}>
              {macd.macdLine.toFixed(4)}
            </div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Signal Line</div>
            <div className="font-semibold">
              {macd.signalLine.toFixed(4)}
            </div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Histogram</div>
            <div className={`font-semibold ${macd.histogram >= 0 ? 'text-green-500' : 'text-red-500'}`}>
              {macd.histogram.toFixed(4)}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
