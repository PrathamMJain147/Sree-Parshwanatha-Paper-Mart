import { useEffect, useState } from 'react';
import { SHOP } from '../config/shop.js';
import { getOpenStatus } from '../utils/hours.js';

/** 'open' | 'lunch' | 'closed' — re-checked every minute. */
export function useOpenStatus(hours = SHOP.hours) {
  const [status, setStatus] = useState(() => getOpenStatus(hours));
  useEffect(() => {
    const id = setInterval(() => setStatus(getOpenStatus(hours)), 60_000);
    return () => clearInterval(id);
  }, [hours]);
  return status;
}
