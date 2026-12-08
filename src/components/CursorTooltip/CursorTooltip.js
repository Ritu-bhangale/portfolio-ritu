import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styles from './CursorTooltip.module.css';

/* A Figma-style live-cursor label: a dark pill that rides just below and to the
   right of the actual pointer while a hoverable element is under it.

   Usage — render this in place of the container that wraps the hover targets,
   then let each target opt in with a `data-cursor-tooltip` label:

     <CursorTooltip as="div" className={styles.list}>
       <a data-cursor-tooltip="Read more" href="…">…</a>
     </CursorTooltip>

   Each instance only reacts to targets inside its own container, so two
   sections never fight over one tooltip. The pointer is tracked on the window
   so that scrolling a card under a still pointer shows the cursor right away. */

const TARGET_ATTR = 'data-cursor-tooltip';
// Color variant for the pill — 'green' | 'blue' | 'grey' (see CursorTooltip.module.css).
const TONE_ATTR = 'data-cursor-tooltip-tone';
// Set on the target while its custom arrow is drawn.
const LIVE_ATTR = 'data-cursor-live';

// The pill's offset from the arrow now lives entirely in CSS (`.tooltip`'s
// own top/left); only the edge-clamp margin is still needed here.
const EDGE_PADDING = 12;

/* Touch gate. A cursor follower has nothing to follow without a mouse, and
   touch has no real hover state, so the whole behaviour is off there. The CSS
   carries the same gate via `@media (--mediaNoTouch)` in case a device flips
   pointer type after mount. */
const supportsHover = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export const CursorTooltip = ({ as: Component = 'div', children, ...rest }) => {
  const scopeRef = useRef(null);
  const tooltipRef = useRef(null);
  const idRef = useRef(0);

  /* One state write per hover, not per pixel — position updates below are
     imperative so a mousemove never re-renders the tree. */
  const [active, setActive] = useState(null);

  // The group's own origin tracks the raw cursor position exactly (the arrow
  // tip sits under the pointer); the pill's offset from that origin is a pure
  // CSS position, not baked in here. Clamping still uses the group's full
  // measured box, so the pill can't run off-screen even though its offset
  // isn't part of this math.
  const place = useCallback((clientX, clientY) => {
    const node = tooltipRef.current;
    if (!node) return;

    const width = node.offsetWidth;
    const height = node.offsetHeight;
    const maxX = window.innerWidth - width - EDGE_PADDING;
    const maxY = window.innerHeight - height - EDGE_PADDING;
    const x = Math.max(EDGE_PADDING, Math.min(clientX, maxX));
    const y = Math.max(EDGE_PADDING, Math.min(clientY, maxY));

    node.style.setProperty('--cursorX', `${x}px`);
    node.style.setProperty('--cursorY', `${y}px`);
  }, []);

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope || !supportsHover()) return undefined;

    let currentTarget = null;
    let pointer = null; // last known pointer position, in viewport px

    // The native cursor is hidden only on the target whose custom arrow is
    // drawn (see the data-cursor-live rule in global.css), so there is never a
    // moment with no cursor at all.
    const setTarget = target => {
      if (target === currentTarget) return;
      currentTarget?.removeAttribute(LIVE_ATTR);
      currentTarget = target;

      if (!target) {
        setActive(null);
        return;
      }

      target.setAttribute(LIVE_ATTR, '');
      idRef.current += 1;
      setActive({
        id: idRef.current,
        label: target.getAttribute(TARGET_ATTR),
        tone: target.getAttribute(TONE_ATTR) || 'grey',
        x: pointer.x,
        y: pointer.y,
      });
    };

    const targetAt = (x, y) => {
      const target = document.elementFromPoint(x, y)?.closest?.(`[${TARGET_ATTR}]`);
      return target && scope.contains(target) ? target : null;
    };

    const handleMove = event => {
      pointer = { x: event.clientX, y: event.clientY };
      setTarget(targetAt(pointer.x, pointer.y));
      if (currentTarget) place(pointer.x, pointer.y);
    };

    const handleLeave = () => setTarget(null);

    /* Scrolling moves cards under a still pointer without any mouse event, so
       re-check what is under the pointer instead of dropping the cursor. */
    const handleScroll = () => {
      if (pointer) setTarget(targetAt(pointer.x, pointer.y));
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleLeave);
    window.addEventListener('blur', handleLeave);

    return () => {
      currentTarget?.removeAttribute(LIVE_ATTR);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('scroll', handleScroll);
      document.documentElement.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('blur', handleLeave);
    };
  }, [place]);

  // Re-clamp once the pill has a measured width, for hovers near a viewport edge.
  useEffect(() => {
    if (active) place(active.x, active.y);
  }, [active, place]);

  return (
    <Component ref={scopeRef} {...rest}>
      {children}
      {active && typeof document !== 'undefined'
        ? createPortal(
            <span
              // A fresh key per hover remounts the group so it fades in at the
              // new card instead of gliding across the page from the old one.
              key={active.id}
              ref={tooltipRef}
              className={styles.group}
              aria-hidden="true"
              style={{
                '--cursorX': `${active.x}px`,
                '--cursorY': `${active.y}px`,
              }}
            >
              <svg
                className={styles.arrow}
                width="17"
                height="19"
                viewBox="0 0 17 19"
                fill="none"
                style={{ overflow: 'visible' }}
              >
                {/* Exact path from Figma node 621:3143, shifted so the tip
                    (the true click point) lands on the group's own origin. */}
                <g transform="translate(-4.62 -3.04)">
                  <path
                    d="M8.75418 20L5.62291 4.0409L20 11.9182L12.9181 13.9727L8.75418 20Z"
                    fill="black"
                    stroke="white"
                  />
                </g>
              </svg>
              <span className={styles.tooltip} data-tone={active.tone}>
                {active.label}
                <span className={styles.caret} aria-hidden="true" />
              </span>
            </span>,
            document.body
          )
        : null}
    </Component>
  );
};
