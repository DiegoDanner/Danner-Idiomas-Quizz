import { useEffect } from 'react';

// Keeps the phone screen awake while this page is open (speaking games:
// the student talks without touching the screen, so it would dim/lock).
export function useWakeLock() {
  useEffect(() => {
    let lock: any = null;
    let cancelled = false;
    const request = async () => {
      try {
        if ('wakeLock' in navigator && document.visibilityState === 'visible') {
          lock = await (navigator as any).wakeLock.request('screen');
        }
      } catch {}
    };
    request();
    const onVis = () => { if (!cancelled && document.visibilityState === 'visible') request(); };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVis);
      try { lock?.release(); } catch {}
    };
  }, []);
}
