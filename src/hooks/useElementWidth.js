import { useEffect, useState } from 'react';

/** Live content width of the element in `ref`, in px. */
export function useElementWidth(ref, initialWidth = 0) {
  const [width, setWidth] = useState(initialWidth);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return width;
}
