import { createContext, useContext } from 'react';

export const SmoothScrollContext = createContext({
  stop: () => {},
  start: () => {},
  scrollTo: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
