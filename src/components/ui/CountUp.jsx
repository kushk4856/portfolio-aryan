import React, { useRef } from 'react';
import { useInView } from 'framer-motion';
import { useCountUp } from '../../hooks/useCountUp';

export default function CountUp({ value, prefix = '', suffix = '', duration = 1200 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const animated = useCountUp(value, isInView, duration);

  return (
    <span ref={ref}>
      {prefix}
      {animated}
      {suffix}
    </span>
  );
}
