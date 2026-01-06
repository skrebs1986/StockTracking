import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { TimeFrame } from '@/types/stock';

interface ChartSettingsState {
  timeframe: TimeFrame;
  chartType: 'candlestick' | 'line';
  showVolume: boolean;
  showIndicators: {
    sma20: boolean;
    sma50: boolean;
    sma200: boolean;
    bollingerBands: boolean;
  };
  setTimeframe: (timeframe: TimeFrame) => void;
  setChartType: (type: 'candlestick' | 'line') => void;
  toggleVolume: () => void;
  toggleIndicator: (indicator: keyof ChartSettingsState['showIndicators']) => void;
}

export const useChartSettingsStore = create<ChartSettingsState>()(
  persist(
    (set) => ({
      timeframe: '1M',
      chartType: 'candlestick',
      showVolume: true,
      showIndicators: {
        sma20: true,
        sma50: false,
        sma200: false,
        bollingerBands: false,
      },
      setTimeframe: (timeframe) => set({ timeframe }),
      setChartType: (chartType) => set({ chartType }),
      toggleVolume: () => set((state) => ({ showVolume: !state.showVolume })),
      toggleIndicator: (indicator) =>
        set((state) => ({
          showIndicators: {
            ...state.showIndicators,
            [indicator]: !state.showIndicators[indicator],
          },
        })),
    }),
    {
      name: 'chart-settings',
    }
  )
);
