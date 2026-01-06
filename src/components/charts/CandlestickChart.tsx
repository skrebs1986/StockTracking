'use client';

import { useEffect, useRef, useMemo } from 'react';
import {
  createChart,
  CandlestickSeries,
  LineSeries,
  HistogramSeries,
  type IChartApi,
  type ISeriesApi,
  type CandlestickData,
  type LineData,
  type Time,
} from 'lightweight-charts';
import type { StockCandle } from '@/types/stock';
import { useChartSettingsStore } from '@/stores/chart-settings-store';

interface CandlestickChartProps {
  candles: StockCandle[];
  sma20?: number[];
  sma50?: number[];
  sma200?: number[];
  bollingerBands?: { upper: number[]; middle: number[]; lower: number[] };
}

export function CandlestickChart({
  candles,
  sma20,
  sma50,
  sma200,
  bollingerBands,
}: CandlestickChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);

  const { chartType, showVolume, showIndicators } = useChartSettingsStore();

  const candleData = useMemo<CandlestickData<Time>[]>(() => {
    return candles.map((c) => ({
      time: (c.timestamp / 1000) as Time,
      open: c.open,
      high: c.high,
      low: c.low,
      close: c.close,
    }));
  }, [candles]);

  const lineData = useMemo<LineData<Time>[]>(() => {
    return candles.map((c) => ({
      time: (c.timestamp / 1000) as Time,
      value: c.close,
    }));
  }, [candles]);

  const volumeData = useMemo(() => {
    return candles.map((c, i) => ({
      time: (c.timestamp / 1000) as Time,
      value: c.volume,
      color: i > 0 && c.close >= candles[i - 1].close ? '#26a69a80' : '#ef535080',
    }));
  }, [candles]);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { color: 'transparent' },
        textColor: '#9ca3af',
      },
      grid: {
        vertLines: { color: '#1f2937' },
        horzLines: { color: '#1f2937' },
      },
      crosshair: {
        mode: 1,
      },
      rightPriceScale: {
        borderColor: '#374151',
      },
      timeScale: {
        borderColor: '#374151',
        timeVisible: true,
        secondsVisible: false,
      },
      handleScroll: {
        mouseWheel: true,
        pressedMouseMove: true,
      },
      handleScale: {
        axisPressedMouseMove: true,
        mouseWheel: true,
        pinch: true,
      },
    });

    chartRef.current = chart;

    // Create main series based on chart type
    if (chartType === 'candlestick') {
      const candlestickSeries = chart.addSeries(CandlestickSeries, {
        upColor: '#26a69a',
        downColor: '#ef5350',
        borderDownColor: '#ef5350',
        borderUpColor: '#26a69a',
        wickDownColor: '#ef5350',
        wickUpColor: '#26a69a',
      });
      candlestickSeries.setData(candleData);
    } else {
      const lineSeries = chart.addSeries(LineSeries, {
        color: '#2563eb',
        lineWidth: 2,
      });
      lineSeries.setData(lineData);
    }

    // Add volume
    if (showVolume) {
      const volumeSeries = chart.addSeries(HistogramSeries, {
        priceFormat: {
          type: 'volume',
        },
        priceScaleId: 'volume',
      });
      volumeSeries.priceScale().applyOptions({
        scaleMargins: {
          top: 0.8,
          bottom: 0,
        },
      });
      volumeSeries.setData(volumeData);
    }

    // Add SMA indicators
    if (showIndicators.sma20 && sma20) {
      const sma20Series = chart.addSeries(LineSeries, {
        color: '#f59e0b',
        lineWidth: 1,
        title: 'SMA 20',
      });
      const sma20Data: LineData<Time>[] = candles.slice(-sma20.length).map((c, i) => ({
        time: (c.timestamp / 1000) as Time,
        value: sma20[i],
      }));
      sma20Series.setData(sma20Data);
    }

    if (showIndicators.sma50 && sma50) {
      const sma50Series = chart.addSeries(LineSeries, {
        color: '#8b5cf6',
        lineWidth: 1,
        title: 'SMA 50',
      });
      const sma50Data: LineData<Time>[] = candles.slice(-sma50.length).map((c, i) => ({
        time: (c.timestamp / 1000) as Time,
        value: sma50[i],
      }));
      sma50Series.setData(sma50Data);
    }

    if (showIndicators.sma200 && sma200) {
      const sma200Series = chart.addSeries(LineSeries, {
        color: '#ec4899',
        lineWidth: 1,
        title: 'SMA 200',
      });
      const sma200Data: LineData<Time>[] = candles.slice(-sma200.length).map((c, i) => ({
        time: (c.timestamp / 1000) as Time,
        value: sma200[i],
      }));
      sma200Series.setData(sma200Data);
    }

    // Add Bollinger Bands
    if (showIndicators.bollingerBands && bollingerBands) {
      const bbLength = bollingerBands.upper.length;
      const bbCandles = candles.slice(-bbLength);

      const upperBandSeries = chart.addSeries(LineSeries, {
        color: '#6366f140',
        lineWidth: 1,
      });
      upperBandSeries.setData(bbCandles.map((c, i) => ({
        time: (c.timestamp / 1000) as Time,
        value: bollingerBands.upper[i],
      })));

      const lowerBandSeries = chart.addSeries(LineSeries, {
        color: '#6366f140',
        lineWidth: 1,
      });
      lowerBandSeries.setData(bbCandles.map((c, i) => ({
        time: (c.timestamp / 1000) as Time,
        value: bollingerBands.lower[i],
      })));
    }

    chart.timeScale().fitContent();

    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({
          width: chartContainerRef.current.clientWidth,
          height: chartContainerRef.current.clientHeight,
        });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, [candles, candleData, lineData, volumeData, chartType, showVolume, showIndicators, sma20, sma50, sma200, bollingerBands]);

  return (
    <div ref={chartContainerRef} className="w-full h-[400px]" />
  );
}
