import { useEffect, useState } from 'react';

type CountUpOptions = {
  start?: boolean;
  duration?: number;
};

export const useCountUp = (target: number, options?: CountUpOptions) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!options?.start) {
      return;
    }

    const duration = options.duration ?? 1800;
    const startTime = performance.now();

    const animate = (time: number) => {
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));

      if (progress < 1) {
        window.requestAnimationFrame(animate);
      }
    };

    const frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, [options?.duration, options?.start, target]);

  return value;
};
