import { createContext, useContext } from 'react';
import type { FestivalConfig } from '../data/festivals/types';

export interface FestivalContextValue {
  festival: FestivalConfig | null;
  isActive: boolean;
}

export const FestivalContext = createContext<FestivalContextValue>({
  festival: null,
  isActive: false,
});

/** Returns the active festival config, or `null` when no festival is running. */
export const useFestival = (): FestivalContextValue => useContext(FestivalContext);
