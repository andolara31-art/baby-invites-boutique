import { useState, useEffect, useRef } from 'react';

export function LiveValue({ value, as = 'span', className = '', style }) {
  const Tag = as;
  const initial = String(value ?? '');
  const [shown, setShown] = useState(initial);
  const [phase, setPhase] = useState('');
  const shownRef = useRef(initial);

  useEffect(() => {
    const incoming = String(value ?? '');
    if (incoming === shownRef.current) return;
    setPhase('is-out');
    const swap = setTimeout(() => {
      shownRef.current = incoming;
      setShown(incoming);
      setPhase('is-in');
    }, 150);
    const settle = setTimeout(() => setPhase(''), 420);
    return () => {
      clearTimeout(swap);
      clearTimeout(settle);
    };
  }, [value]);

  return (
    <Tag className={`live-value ${phase} ${className}`.trim()} style={style}>
      {shown}
    </Tag>
  );
}
