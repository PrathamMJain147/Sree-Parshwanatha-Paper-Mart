import { useEffect, useState } from 'react';

/** Returns a derived value from window scroll, re-rendering only when that value changes. */
export function useScrollValue(select) {
  const [value, setValue] = useState(() => select(window.scrollY));
  useEffect(() => {
    const onScroll = () => setValue(select(window.scrollY));
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
    // `select` is expected to be a stable, module-level function.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return value;
}
