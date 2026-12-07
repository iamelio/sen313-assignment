import { useEffect, useRef, useState } from 'react';

// Counts how many animation frames the JavaScript thread manages each second.
// 60 means the JS thread is keeping up; lower numbers mean it is busy and
// the app may stutter. `lowest` is the worst second since the last reset.
// This only sees the JS thread. Use the Performance Monitor for the UI thread.
export default function useJsFps(resetKey: unknown) {
  const [fps, setFps] = useState(0);
  const [lowest, setLowest] = useState<number | null>(null);
  const lowestRef = useRef<number | null>(null);

  useEffect(() => {
    lowestRef.current = null;
    setLowest(null);

    let frames = 0;
    let windowStart = performance.now();
    let skipFirst = true; // the first second includes mounting the list
    let rafId = requestAnimationFrame(function tick(now) {
      frames += 1;
      const elapsed = now - windowStart;
      if (elapsed >= 1000) {
        const current = Math.round((frames * 1000) / elapsed);
        setFps(current);
        if (!skipFirst && (lowestRef.current === null || current < lowestRef.current)) {
          lowestRef.current = current;
          setLowest(current);
        }
        skipFirst = false;
        frames = 0;
        windowStart = now;
      }
      rafId = requestAnimationFrame(tick);
    });

    return () => cancelAnimationFrame(rafId);
  }, [resetKey]);

  return { fps, lowest };
}
