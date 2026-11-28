import { createContext, useContext } from 'react';

/* "Walk through a door": the clicked door's position, so the light behind
   it can grow from exactly that spot to fill the screen. */
export type Walk = {
  slug: string;
  rect: { top: number; left: number; width: number; height: number };
  radius: string;
  color: string;
};

export const WalkContext = createContext<(w: Walk) => void>(() => {});
export const useWalk = () => useContext(WalkContext);
