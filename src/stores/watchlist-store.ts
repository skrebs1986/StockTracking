import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { WatchlistItem } from '@/types/stock';

interface WatchlistState {
  items: WatchlistItem[];
  addItem: (symbol: string, name: string) => void;
  removeItem: (symbol: string) => void;
  isInWatchlist: (symbol: string) => boolean;
}

export const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (symbol, name) => {
        const { items } = get();
        if (!items.find((item) => item.symbol === symbol)) {
          set({
            items: [...items, { symbol, name, addedAt: Date.now() }],
          });
        }
      },
      removeItem: (symbol) => {
        set({
          items: get().items.filter((item) => item.symbol !== symbol),
        });
      },
      isInWatchlist: (symbol) => {
        return get().items.some((item) => item.symbol === symbol);
      },
    }),
    {
      name: 'stock-watchlist',
    }
  )
);
