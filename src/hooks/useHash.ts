import { useSyncExternalStore } from 'react';

const subscribe = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
};

const getHash = () => window.location.hash;

// The page's current hash, such as '#projects', kept up to date.
const useHash = (): string => useSyncExternalStore(subscribe, getHash);

export default useHash;
