import { create } from 'zustand';
import { Planet } from '../types';

interface ItemsState {
  selectedPlanet: Planet | null;
  setSelectedPlanet: (planet: Planet) => void;
  clearSelectedPlanet: () => void;
}

export const useItemsStore = create<ItemsState>((set) => ({
  selectedPlanet: null,
  setSelectedPlanet: (planet) => set({ selectedPlanet: planet }),
  clearSelectedPlanet: () => set({ selectedPlanet: null }),
}));