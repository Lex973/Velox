import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { useCountUp } from '@/hooks/useCountUp';

type AnimatedStatProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  className?: string;
};

export const AnimatedStat = ({
  value,
  prefix = '',
  suffix = '',
  label,
  className,
}: AnimatedStatProps) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.45 });
  const displayValue = useCountUp(value, { start: isInView });

  return (
    <div
      ref={ref}
      className={className}
    >
      <div className="font-display text-4xl font-bold leading-none text-accent sm:text-5xl">
        {prefix}
        {displayValue}
        {suffix}
      </div>
      <p className="mt-3 text-sm leading-6 text-subdued">{label}</p>
    </div>
  );
};
