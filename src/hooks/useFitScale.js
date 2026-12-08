import { useEffect, useState } from 'react';

/**
 * Fits a fixed-size design stage into its container.
 *
 * Returns `scale` (1 while the container is at least `designWidth` wide, never
 * below `minScale`) and `width`, the stage width in unscaled design px. Below
 * the design width the stage keeps its geometry and is drawn smaller, and once
 * the minimum scale is reached it shows less of the scene instead of shrinking
 * further.
 */
export function useFitScale(elementRef, designWidth, minScale) {
  const [fit, setFit] = useState({ scale: 1, width: designWidth });

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;

    const measure = () => {
      const available = element.clientWidth || designWidth;
      const scale = Math.max(minScale, Math.min(1, available / designWidth));
      setFit({ scale, width: available / scale });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [elementRef, designWidth, minScale]);

  return fit;
}
