import { useEffect, useRef } from 'react';

// Mounts a p5 instance-mode sketch into a div and tears it down on unmount.
// p5 is loaded lazily so it lands in its own chunk, off the critical path.
const P5Canvas = ({ sketch, className }) => {
  const ref = useRef(null);

  useEffect(() => {
    let instance;
    let cancelled = false;
    import('./p5Modular').then(({ default: P5 }) => {
      if (!cancelled) instance = new P5(sketch, ref.current);
    });
    return () => {
      cancelled = true;
      instance?.remove();
    };
  }, [sketch]);

  return <div ref={ref} className={className} />;
};

export default P5Canvas;
