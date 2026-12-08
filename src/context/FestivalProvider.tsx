import React, { useEffect, useMemo } from 'react';
import { ACTIVE_FESTIVAL } from '../data/festivals';
import { FestivalContext } from './FestivalContext';

/** Applies the festival CSS class on `<html>` and provides festival context. */
export const FestivalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    const cssClass = ACTIVE_FESTIVAL?.cssClass;
    if (!cssClass) return;
    document.documentElement.classList.add(cssClass);
    if (ACTIVE_FESTIVAL?.forceDark) {
      document.documentElement.classList.add('dark');
    }
    return () => {
      document.documentElement.classList.remove(cssClass);
    };
  }, []);

  const value = useMemo(
    () => ({ festival: ACTIVE_FESTIVAL, isActive: ACTIVE_FESTIVAL !== null }),
    []
  );

  return <FestivalContext.Provider value={value}>{children}</FestivalContext.Provider>;
};
