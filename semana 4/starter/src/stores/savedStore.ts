import { create } from 'zustand';
import { Planet } from '../types';

interface SavedState {
  savedItems: Planet[];
  addItem: (planet: Planet) => void;
  removeItem: (planetId: string) => void;
  clearItems: () => void;
}

export const useSavedStore = create<SavedState>((set) => ({
  savedItems: [],

  addItem: (planet) =>
    set((state) => ({
      savedItems: state.savedItems.find((p) => p.id === planet.id)
        ? state.savedItems
        : [...state.savedItems, planet],
    })),

  removeItem: (planetId) =>
    set((state) => ({
      savedItems: state.savedItems.filter((p) => p.id !== planetId),
    })),

  clearItems: () => set({ savedItems: [] }),
}));
