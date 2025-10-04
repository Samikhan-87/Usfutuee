
import { useEffect, useState } from 'react';

// Transition types for page animations
export type TransitionState = 'entering' | 'entered' | 'exiting' | 'exited';

// Hook to smoothly load images
export const useImageLoading = (src: string): [boolean, string] => {
  const [loaded, setLoaded] = useState(false);
  
  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => setLoaded(true);
    return () => {
      img.onload = null;
    };
  }, [src]);
  
  return [loaded, src];
};

// Hook for page transitions
export const usePageTransition = (show: boolean, timeout = 300): TransitionState => {
  const [state, setState] = useState<TransitionState>(show ? 'entered' : 'exited');
  
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    
    if (show && state === 'exited') {
      setState('entering');
      timer = setTimeout(() => setState('entered'), timeout);
    } else if (!show && state === 'entered') {
      setState('exiting');
      timer = setTimeout(() => setState('exited'), timeout);
    }
    
    return () => clearTimeout(timer);
  }, [show, state, timeout]);
  
  return state;
};

// Staggered animation for lists
export const getStaggeredDelay = (index: number, baseDelay = 50): number => {
  return index * baseDelay;
};

// Animation classes based on current transition state
export const getTransitionClasses = (state: TransitionState): string => {
  switch (state) {
    case 'entering':
      return 'animate-fade-in animate-scale-in';
    case 'entered':
      return 'opacity-100 scale-100';
    case 'exiting':
      return 'animate-fade-out';
    case 'exited':
      return 'opacity-0 scale-95';
    default:
      return '';
  }
};
