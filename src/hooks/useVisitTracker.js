import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { recordVisit } from "../data/adminStatsStore";

export function useVisitTracker() {
  const { pathname } = useLocation();
  const lastTracked = useRef(null);

  useEffect(() => {
    if (
      pathname === "/admin" ||
      pathname.startsWith("/admin/") ||
      pathname === "/login"
    ) {
      lastTracked.current = null;
      return;
    }

    if (lastTracked.current === pathname) return;

    lastTracked.current = pathname;

    void recordVisit(pathname);
  }, [pathname]);
}