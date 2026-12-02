import { createContext, useContext } from 'react';
export const MotionContext = createContext(false);
export const useMotion = () => useContext(MotionContext);
export const ease = [0.22,1,0.36,1];