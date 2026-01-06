'use client';

import { Button } from '@/components/ui/button';
import { useChartSettingsStore } from '@/stores/chart-settings-store';
import type { TimeFrame } from '@/types/stock';

const TIMEFRAMES: TimeFrame[] = ['1D', '1W', '1M', '3M', '6M', '1Y', '5Y'];

export function ChartControls() {
  const {
    timeframe,
    chartType,
    showVolume,
    showIndicators,
    setTimeframe,
    setChartType,
    toggleVolume,
    toggleIndicator,
  } = useChartSettingsStore();

  return (
    <div className="space-y-3">
      {/* Timeframe buttons */}
      <div className="flex flex-wrap gap-1">
        {TIMEFRAMES.map((tf) => (
          <Button
            key={tf}
            variant={timeframe === tf ? 'default' : 'outline'}
            size="sm"
            onClick={() => setTimeframe(tf)}
          >
            {tf}
          </Button>
        ))}
      </div>

      {/* Chart type and indicators */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={chartType === 'candlestick' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setChartType('candlestick')}
        >
          Candlestick
        </Button>
        <Button
          variant={chartType === 'line' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setChartType('line')}
        >
          Line
        </Button>
        <div className="w-px bg-border mx-1" />
        <Button
          variant={showVolume ? 'default' : 'outline'}
          size="sm"
          onClick={toggleVolume}
        >
          Volume
        </Button>
        <Button
          variant={showIndicators.sma20 ? 'default' : 'outline'}
          size="sm"
          onClick={() => toggleIndicator('sma20')}
        >
          SMA 20
        </Button>
        <Button
          variant={showIndicators.sma50 ? 'default' : 'outline'}
          size="sm"
          onClick={() => toggleIndicator('sma50')}
        >
          SMA 50
        </Button>
        <Button
          variant={showIndicators.sma200 ? 'default' : 'outline'}
          size="sm"
          onClick={() => toggleIndicator('sma200')}
        >
          SMA 200
        </Button>
        <Button
          variant={showIndicators.bollingerBands ? 'default' : 'outline'}
          size="sm"
          onClick={() => toggleIndicator('bollingerBands')}
        >
          BB
        </Button>
      </div>
    </div>
  );
}
