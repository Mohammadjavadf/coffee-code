
import { useCallback, useEffect, useRef, useState } from 'react';

const parseDate = (value) => {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

export function useAutoSave(
  data,
  {
    storageKey,
    delay = 3000,
    enabled = true,
    onSave,
    saveToServer,
    onError,
  } = {}
) {
  const [lastSaved, setLastSaved] = useState(null);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const timerRef = useRef(null);
  const dataRef = useRef(data);
  const previousSnapshotRef = useRef('');
  const requestIdRef = useRef(0);
  const mountedRef = useRef(true);

  // فقط داده‌های واقعی فرم مقایسه می‌شوند؛ زمان ذخیره جزو داده نیست.
  const snapshot = JSON.stringify(data ?? {});

  useEffect(() => {
    dataRef.current = data;
  }, [data]);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const clearDraft = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (storageKey) {
      try {
        localStorage.removeItem(storageKey);
      } catch (e) {
        console.error('Could not clear local draft:', e);
      }
    }

    setLastSaved(null);
    setStatus('idle');
    setError('');
  }, [storageKey]);

  useEffect(() => {
    if (!enabled || !storageKey) return;

    // در اولین اجرا فقط snapshot اولیه را ثبت می‌کنیم.
    if (!previousSnapshotRef.current) {
      previousSnapshotRef.current = snapshot;
      return;
    }

    if (previousSnapshotRef.current === snapshot) return;

    previousSnapshotRef.current = snapshot;

    if (timerRef.current) clearTimeout(timerRef.current);

    setStatus('pending');
    setError('');

    timerRef.current = setTimeout(async () => {
      const currentData = dataRef.current;
      const savedAt = new Date().toISOString();
      const localDraft = {
        ...currentData,
        savedAt,
      };

      // ابتدا نسخه پشتیبان مرورگر
      try {
        localStorage.setItem(storageKey, JSON.stringify(localDraft));
      } catch (localError) {
        console.error('Local autosave failed:', localError);
      }

      // سپس ذخیره در دیتابیس
      if (typeof saveToServer === 'function') {
        const requestId = ++requestIdRef.current;

        try {
          setStatus('saving');

          const result = await saveToServer(localDraft);

          if (!result || result.success !== true) {
            throw new Error(result?.error || 'ذخیره در سرور ناموفق بود.');
          }

          if (!mountedRef.current || requestId !== requestIdRef.current) return;

          setLastSaved(new Date(result.savedAt || savedAt));
          setStatus('saved');
          setError('');

          if (onSave) onSave(new Date(result.savedAt || savedAt));
        } catch (saveError) {
          if (!mountedRef.current) return;

          setStatus('error');
          setError(saveError.message || 'خطا در ذخیره خودکار');

          if (onError) onError(saveError);

          // نسخه localStorage باقی می‌ماند تا اطلاعات از بین نرود.
          console.error('Server autosave failed:', saveError);
        }
      } else {
        if (!mountedRef.current) return;

        setLastSaved(new Date(savedAt));
        setStatus('saved');

        if (onSave) onSave(new Date(savedAt));
      }
    }, delay);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [snapshot, storageKey, delay, enabled, saveToServer, onSave, onError]);

  return {
    lastSaved,
    status,
    error,
    clearDraft,
  };
}