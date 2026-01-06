'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils/format';
import type { BollingerBandsResult } from '@/types/indicators';

interface BollingerPanelProps {
  bb: BollingerBandsResult;
  currentPrice: number;
}

export function BollingerPanel({ bb, currentPrice }: BollingerPanelProps) {
  const getPositionLabel = () => {
    if (bb.percentB > 1) return 'Above Upper Band';
    if (bb.percentB < 0) return 'Below Lower Band';
    if (bb.percentB > 0.8) return 'Near Upper Band';
    if (bb.percentB < 0.2) return 'Near Lower Band';
    return 'Within Bands';
  };

  const getPositionColor = () => {
    if (bb.percentB > 1 || bb.percentB > 0.8) return 'text-red-500';
    if (bb.percentB < 0 || bb.percentB < 0.2) return 'text-green-500';
    return 'text-blue-500';
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Bollinger Bands (20, 2)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <div className="text-xs text-muted-foreground">Upper</div>
              <div className="font-semibold text-red-400">{formatCurrency(bb.upper)}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Middle</div>
              <div className="font-semibold">{formatCurrency(bb.middle)}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Lower</div>
              <div className="font-semibold text-green-400">{formatCurrency(bb.lower)}</div>
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">%B:</span>
              <span className={getPositionColor()}>{(bb.percentB * 100).toFixed(1)}%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Bandwidth:</span>
              <span>{bb.bandwidth.toFixed(2)}%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Position:</span>
              <span className={getPositionColor()}>{getPositionLabel()}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
