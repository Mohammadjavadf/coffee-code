import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { recordVisit } from '../data/adminStatsStore';

export function useVisitTracker() {
  const hasTracked = useRef(false);
  const location = useLocation();

  useEffect(() => {
    if (!hasTracked.current) {
      recordVisit(location.pathname); // ارسال مسیر صفحه
      hasTracked.current = true;
    }
  }, []);
}