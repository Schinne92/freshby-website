import { useEffect, useState } from 'react';

/** Farben aus dem App-Icon. */
export const BRAND = {
  green: '#2E9E5B',
  greenLight: '#59CD90',
  blue: '#3FA7D6',
  yellow: '#FAC05E',
};

export const CONTACT = 'freshbyapp@gmail.com';

/** Hell oder dunkel, folgt der Systemeinstellung auch während die Seite offen ist. */
export function useColorScheme(): 'light' | 'dark' {
  const query = '(prefers-color-scheme: dark)';
  const [dark, setDark] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setDark(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);
  return dark ? 'dark' : 'light';
}
