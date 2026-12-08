import { useFitScale } from 'hooks';
import { Fragment, useEffect, useRef, useState } from 'react';
import { classes } from 'utils/style';
import { TRACK, doodles, drawings, notes, paragraphs, photos } from './journalChapters';
import { SectionHeading } from './SectionHeading';
import styles from './Journal.module.css';

const src = asset => asset?.src || asset;

/* "Things I do for fun" (Figma 878:4355; interactions from the "Home – delight"
   reference): an endless strip of collaged photos that drifts on its own,
   follows drag and horizontal wheel. Travel photos play their clip on hover, with sound when the
   browser allows it. The drift keeps going under
   the pointer and only stops while a clip is playing (by request, unlike the
   reference, which pauses on any hover). */

const VIEWPORT = { width: 768, height: 600 };
const MIN_SCALE = 0.62;

const DRIFT = 0.5; // design px per frame
const EASE = 0.09; // how quickly the strip follows its target
const DRAG_GAIN = 1.3;
const DRAG_THRESHOLD = 4; // px of movement before a press becomes a drag
const CLIP_VOLUME = 0.8;
// How long the strip waits before drifting again after each kind of input.
const RESUME_MS = { drag: 3000, wheel: 3000 };

// Touch screens play a clip on tap instead of hover.
const hasNoHover = () => window.matchMedia('(hover: none)').matches;

const wrap = value => ((value % TRACK.width) + TRACK.width) % TRACK.width;

export const Journal = ({ id, sectionRef }) => {
  const fitRef = useRef();
  const viewportRef = useRef();
  const trackRef = useRef();
  const { scale, width } = useFitScale(fitRef, VIEWPORT.width, MIN_SCALE);

  const [playing, setPlaying] = useState(null); // key of the photo playing its clip
  // The strip only stops while a clip is playing; plain hover keeps it moving.
  const clipPlaying = useRef(false);
  clipPlaying.current = playing !== null;

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let x = 0;
    let target = 0;
    let visible = false;
    let drag = null;
    let resumeAt = 0;
    let frame = null;

    const holdFor = ms => {
      resumeAt = performance.now() + ms;
    };

    const drifting = () =>
      !reduceMotion &&
      visible &&
      !clipPlaying.current &&
      !drag &&
      performance.now() > resumeAt;

    const step = () => {
      if (drifting()) target += DRIFT;
      x += (target - x) * (reduceMotion ? 1 : EASE);
      track.style.transform = `translateX(${-wrap(x).toFixed(1)}px)`;
      frame = requestAnimationFrame(step);
    };

    // Drift only while at least a quarter of the strip is on screen.
    const visibility = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        cancelAnimationFrame(frame);
        if (visible) frame = requestAnimationFrame(step);
      },
      { threshold: 0.25 }
    );
    visibility.observe(viewport);

    // Horizontal wheel / trackpad only, so vertical page scroll is never caught.
    const onWheel = event => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      target += event.deltaX / scaleOf(viewport);
      holdFor(RESUME_MS.wheel);
    };

    const onPointerDown = event => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      drag = { startX: event.clientX, startTarget: target, pointerId: event.pointerId };
    };
    const onPointerMove = event => {
      if (!drag) return;
      const moved = event.clientX - drag.startX;
      // Capture only once it is really a drag, so a tap still reaches the photo.
      if (!drag.captured) {
        if (Math.abs(moved) < DRAG_THRESHOLD) return;
        drag.captured = true;
        viewport.setPointerCapture(drag.pointerId);
        viewport.dataset.dragging = '';
      }
      target = drag.startTarget - (moved * DRAG_GAIN) / scaleOf(viewport);
    };
    const onPointerUp = () => {
      if (!drag) return;
      if (drag.captured) holdFor(RESUME_MS.drag);
      drag = null;
      delete viewport.dataset.dragging;
    };

    viewport.addEventListener('wheel', onWheel, { passive: false });
    viewport.addEventListener('pointerdown', onPointerDown);
    viewport.addEventListener('pointermove', onPointerMove);
    // Released anywhere, including outside the strip before a drag began.
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      viewport.removeEventListener('wheel', onWheel);
      viewport.removeEventListener('pointerdown', onPointerDown);
      viewport.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, []);

  const startClip = event => {
    const video = event.currentTarget;
    video.muted = false;
    video.volume = CLIP_VOLUME;
    video.currentTime = 0;
    video.play().catch(() => {
      // The browser refused sound before any click on the page: play muted.
      video.muted = true;
      video.play().catch(() => {});
    });
  };

  // The track is drawn twice back to back so the loop never shows a seam.
  const renderCopy = copy => (
    <Fragment key={copy}>
      {photos.map((p, i) => {
        const key = `${copy}-${i}`;
        const isPlaying = playing === key;
        return (
          <figure
            key={key}
            className={styles.photo}
            style={{
              left: p.left + copy * TRACK.width,
              top: p.top,
              width: p.width,
              height: p.height,
              '--tilt': `${p.r}deg`,
            }}
            aria-hidden={copy > 0 || undefined}
            onPointerEnter={event =>
              p.clip && event.pointerType === 'mouse' && setPlaying(key)
            }
            onPointerLeave={() => isPlaying && setPlaying(null)}
            onClick={() => p.clip && hasNoHover() && setPlaying(isPlaying ? null : key)}
          >
            <img
              src={src(p.src)}
              alt={p.alt}
              loading="lazy"
              decoding="async"
              draggable={false}
            />
            {isPlaying && (
              <video
                className={styles.clip}
                src={p.clip}
                playsInline
                loop
                onLoadedData={startClip}
                aria-label={`${p.alt} clip`}
              />
            )}
          </figure>
        );
      })}

      {paragraphs.map(t => (
        <p
          key={`${copy}-${t.left}`}
          className={styles.paragraph}
          style={{ left: t.left + copy * TRACK.width, top: t.top }}
          aria-hidden={copy > 0 || undefined}
        >
          {t.text}
        </p>
      ))}

      {notes.map(n => (
        <p
          key={`${copy}-${n.text}`}
          className={styles.note}
          style={{ left: n.left + copy * TRACK.width, top: n.top }}
          aria-hidden
        >
          {n.text}
        </p>
      ))}

      {doodles.map(({ Svg, left, top, width: w, height: h, r = 0, kind }) => (
        <Svg
          key={`${copy}-${left}`}
          className={classes(styles.doodle, styles[kind])}
          style={{
            left: left + copy * TRACK.width,
            top,
            width: w,
            height: h,
            transform: `rotate(${r}deg)`,
          }}
          aria-hidden
        />
      ))}

      {drawings.map(d => (
        <img
          key={`${copy}-${d.left}`}
          className={styles.drawing}
          src={src(d.src)}
          alt=""
          loading="lazy"
          style={{
            left: d.left + copy * TRACK.width,
            top: d.top,
            width: d.width,
            height: d.height,
          }}
        />
      ))}
    </Fragment>
  );

  return (
    <section className={styles.journal} id={id} ref={sectionRef}>
      <SectionHeading icon="camera">Things I do for fun</SectionHeading>

      <div
        className={styles.fit}
        ref={fitRef}
        style={{ height: VIEWPORT.height * scale }}
      >
        <div
          className={styles.viewport}
          ref={viewportRef}
          data-scale={scale}
          style={{ width, height: VIEWPORT.height, transform: `scale(${scale})` }}
        >
          <div className={styles.track} ref={trackRef} style={{ height: TRACK.height }}>
            {renderCopy(0)}
            {renderCopy(1)}
          </div>
          <i className={classes(styles.fade, styles.fadeLeft)} aria-hidden />
          <i className={classes(styles.fade, styles.fadeRight)} aria-hidden />
        </div>
      </div>
    </section>
  );
};

function scaleOf(viewport) {
  return Number(viewport.dataset.scale) || 1;
}
