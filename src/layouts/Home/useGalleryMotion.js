import { useEffect } from 'react';
import { GALLERY } from './workGallery.data';

/* Work gallery behaviour, ported from the approved interaction reference
   (gallery-reference.html). Sizes come from the layout, not from here.

   Auto-play: the next card glides to the centre, opens and plays; when its
   video ends (or after a while for a still), it closes and the row moves on,
   forever. Hover is an override: it opens the hovered card and pauses
   auto-play until the pointer leaves the row. A hovered card keeps the stage
   until its video has played through, so the row sliding under a still
   pointer never swaps it for a neighbour. */

const TIMING = {
  glide: 1300, // next card glides to the centre (ease-in-out cubic)
  playDelay: 550, // the video starts after the card has opened
  afterEnd: 900, // hold on the last frame
  stillOpen: 4500, // a card without video stays open this long
  closeToMove: 700, // pause between closing and the next glide
  resume: 400, // auto-play resumes after the pointer leaves
  settle: 750, // a card finishes opening (matches the CSS move duration)
  startFallback: 1500, // start even if the visibility check never fires
};
const START_VISIBLE = 0.3; // start once 30% of the row is on screen

const easeInOutCubic = x => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const mod = (value, n) => ((value % n) + n) % n;

/**
 * Drives the cards (elements with `data-card`) inside `rowRef`.
 * `layoutRef.current` holds the latest galleryLayout(); `classNames` maps the
 * open / dim states and the media layer to the stylesheet's classes.
 */
export function useGalleryMotion({ rowRef, layoutRef, enabled, classNames }) {
  useEffect(() => {
    if (!enabled) return undefined;

    const row = rowRef.current;
    const cards = [...row.querySelectorAll('[data-card]')];
    const count = cards.length;
    const pitch = GALLERY.cardWidth + GALLERY.gap;
    const loop = count * pitch;
    const videos = cards.map(card => card.querySelector(`.${classNames.media} video`));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const cleanups = [];
    const listen = (target, type, handler) => {
      target.addEventListener(type, handler);
      cleanups.push(() => target.removeEventListener(type, handler));
    };

    let open = -1; // index of the open card
    let offset = 0; // how far the row has travelled
    let current = 0; // the card auto-play is on
    let moving = { from: 0, to: 0, startedAt: 0 };
    let phase = 'move';
    let userOpened = false;
    let frame;
    let playTimer;
    let holdTimer;
    let moveTimer;
    let lockTimer;

    // A closed card's video waits on its rest frame.
    const rest = video => {
      if (!video) return;
      video.pause();
      video.currentTime = Number(video.dataset.rest);
    };
    videos.forEach((video, i) => {
      if (video) listen(video, 'loadedmetadata', () => open !== i && rest(video));
    });

    // Closed position of card i, wrapped so the row never ends.
    const restX = i => mod(i * pitch - offset + pitch * 2, loop) - pitch * 2;

    const place = (card, x, y, width, height) => {
      Object.assign(card.style, {
        left: `${x}px`,
        top: `${y}px`,
        width: `${width}px`,
        height: `${height}px`,
      });
    };

    const lay = () => {
      const { rowWidth, openW, openH, restTop } = layoutRef.current;
      const { cardWidth, cardHeight, gap, openTop } = GALLERY;
      row.toggleAttribute('data-open', open >= 0);

      if (open < 0) {
        cards.forEach((card, i) => {
          place(card, restX(i), restTop, cardWidth, cardHeight);
          card.classList.remove(classNames.open, classNames.dim);
        });
        return;
      }

      const openX = restX(open);
      const centreX = (rowWidth - openW) / 2;
      cards.forEach((card, i) => {
        if (i === open) {
          place(card, centreX, openTop, openW, openH);
          card.classList.add(classNames.open);
          card.classList.remove(classNames.dim);
          return;
        }
        // Neighbours sit one gap away from the open card, in wrap order.
        const steps = Math.round((restX(i) - openX) / pitch);
        const x =
          steps > 0
            ? centreX + openW + gap + (steps - 1) * pitch
            : centreX - gap - cardWidth + (steps + 1) * pitch;
        place(card, x, restTop, cardWidth, cardHeight);
        card.classList.remove(classNames.open);
        // Figma keeps the two nearest neighbours at full strength.
        card.classList.toggle(classNames.dim, Math.abs(steps) > 1);
      });
    };

    const animateLayout = on =>
      cards.forEach(card => {
        card.style.transitionDuration = on ? '' : '0s';
      });

    const setOpen = index => {
      if (index === open) return;
      const previous = open;
      open = index;
      animateLayout(true);
      lay();
      clearTimeout(playTimer);
      if (previous >= 0) rest(videos[previous]);
      if (index >= 0 && videos[index]) {
        playTimer = setTimeout(() => {
          videos[index].currentTime = 0;
          videos[index].play().catch(() => {});
        }, TIMING.playDelay);
      }
    };

    // Offset that brings card i to the centre, always travelling forwards.
    const offsetFor = i => {
      const centred = i * pitch - (layoutRef.current.rowWidth - GALLERY.cardWidth) / 2;
      return offset + mod(centred - offset, loop);
    };

    const glideTo = i => {
      current = i;
      moving = { from: offset, to: offsetFor(i), startedAt: performance.now() };
      if (moving.to - moving.from < 1) moving.to = moving.from;
      phase = 'move';
    };

    const next = () => {
      if (userOpened) return;
      setOpen(-1);
      moveTimer = setTimeout(() => {
        if (!userOpened && open < 0) glideTo((current + 1) % count);
      }, TIMING.closeToMove);
    };

    const openCurrent = () => {
      phase = 'show';
      setOpen(current);
      clearTimeout(holdTimer);
      const video = videos[current];
      if (video) {
        video.onended = () => {
          if (open === current && !userOpened)
            holdTimer = setTimeout(next, TIMING.afterEnd);
        };
      } else {
        holdTimer = setTimeout(next, TIMING.stillOpen);
      }
    };

    /* Opening a card slides the row under a still pointer, so a neighbour can
       land under it and fire its own pointerenter. The hovered card therefore
       holds the lock until its video has played through (a still: until the
       row has settled), or until the pointer leaves the row. */
    let hoverLocked = false;
    const unlockHover = () => {
      clearTimeout(lockTimer);
      hoverLocked = false;
    };

    cards.forEach((card, i) =>
      listen(card, 'pointerenter', event => {
        if (event.pointerType !== 'mouse' || hoverLocked) return;
        userOpened = true;
        clearTimeout(holdTimer);
        if (open === i) return;

        current = i;
        setOpen(i);
        hoverLocked = true;
        if (videos[i]) videos[i].onended = unlockHover;
        else lockTimer = setTimeout(unlockHover, TIMING.settle);
      })
    );
    listen(row, 'pointerleave', () => {
      unlockHover();
      if (!userOpened) return;
      userOpened = false;
      clearTimeout(holdTimer);
      holdTimer = setTimeout(next, TIMING.resume);
    });

    const tick = now => {
      if (phase === 'move' && open < 0 && !userOpened && moving.startedAt) {
        const progress = Math.min(1, (now - moving.startedAt) / TIMING.glide);
        animateLayout(false);
        offset = moving.from + (moving.to - moving.from) * easeInOutCubic(progress);
        lay();
        if (progress >= 1) {
          offset = mod(offset, loop);
          openCurrent();
        }
      }
      frame = requestAnimationFrame(tick);
    };

    lay();
    frame = requestAnimationFrame(tick);

    const begin = () => {
      if (!moving.startedAt && !reduceMotion) glideTo(0);
    };
    const visibility = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && phase === 'move' && begin(),
      { threshold: START_VISIBLE }
    );
    visibility.observe(row);
    const fallback = setTimeout(begin, TIMING.startFallback);

    // Re-lay when the row is resized.
    const resize = new ResizeObserver(() => requestAnimationFrame(lay));
    resize.observe(row);

    return () => {
      cancelAnimationFrame(frame);
      [playTimer, holdTimer, moveTimer, lockTimer, fallback].forEach(clearTimeout);
      visibility.disconnect();
      resize.disconnect();
      cleanups.forEach(remove => remove());
      videos.forEach(video => {
        if (!video) return;
        video.onended = null;
        video.pause();
      });
    };
  }, [rowRef, layoutRef, enabled, classNames]);
}
