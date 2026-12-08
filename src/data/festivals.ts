import type { FestivalConfig, FestivalId } from './festivals/types';
import { christmasConfig } from './festivals/christmas';

/**
 * Change this one line to activate a festival theme.
 * Set to `null` for normal mode. Push. Done.
 */
export const ACTIVE_FESTIVAL_ID: FestivalId | null = 'christmas';

const FESTIVAL_REGISTRY: Record<string, FestivalConfig> = {
  christmas: christmasConfig,
};

/** Resolved festival config, or `null` when no festival is active. */
export const ACTIVE_FESTIVAL: FestivalConfig | null = ACTIVE_FESTIVAL_ID
  ? (FESTIVAL_REGISTRY[ACTIVE_FESTIVAL_ID] ?? null)
  : null;
