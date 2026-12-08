import shelf from 'assets/home/gallery/shelf.webp';
import { useElementWidth, useInViewport } from 'hooks';
import { useMemo, useRef } from 'react';
import { classes } from 'utils/style';
import { SectionHeading } from './SectionHeading';
import { useGalleryMotion } from './useGalleryMotion';
import { CARDS, GALLERY, galleryLayout } from './workGallery.data';
import styles from './WorkGallery.module.css';

/* Work gallery (Figma 878:3877). Layout follows the Figma auto layout:
   section header → carousel (row, then the shelf). Behaviour lives in
   useGalleryMotion. */

const src = asset => asset?.src || asset;

// The set is drawn three times (15 cards) so the wrap never shows an end.
const ITEMS = [...CARDS, ...CARDS, ...CARDS];

// Load the media a little before the row scrolls into view.
const NEAR_VIEWPORT = { rootMargin: '600px 0px' };

const MOTION_CLASSES = { open: styles.open, dim: styles.dim, media: styles.media };

const Media = ({ card }) => {
  const video = { muted: true, playsInline: true, preload: 'auto' };

  if (card.video) {
    return (
      <video
        {...video}
        src={card.video}
        poster={src(card.poster)}
        data-rest={card.restAt}
        style={{ '--zoom': card.zoom }}
      />
    );
  }

  return (
    <>
      <img className={styles.poster} src={src(card.poster)} alt="" />
      {card.openVideo ? (
        <video
          {...video}
          className={styles.openMedia}
          src={card.openVideo}
          data-rest={0}
        />
      ) : (
        <img className={styles.openMedia} src={src(card.openImage)} alt="" />
      )}
    </>
  );
};

export const WorkGallery = ({ id, sectionRef }) => {
  const rowRef = useRef();
  const width = useElementWidth(rowRef, GALLERY.openWidth);
  const near = useInViewport(rowRef, true, NEAR_VIEWPORT);

  const layout = useMemo(() => galleryLayout(width), [width]);
  const layoutRef = useRef(layout);
  layoutRef.current = layout;

  useGalleryMotion({ rowRef, layoutRef, enabled: near, classNames: MOTION_CLASSES });

  return (
    <section className={styles.gallery} id={id} ref={sectionRef}>
      <SectionHeading icon="gallery">Work gallery</SectionHeading>

      <div className={styles.carousel}>
        <div className={styles.row} ref={rowRef} style={{ height: layout.rowHeight }}>
          {near &&
            ITEMS.map((card, i) => (
              <div
                key={i}
                data-card
                className={styles.card}
                aria-hidden={i >= CARDS.length || undefined}
              >
                <div className={styles.frame}>
                  <div className={styles.media}>
                    <Media card={card} />
                  </div>
                </div>
                <p className={styles.caption}>
                  <span className={styles.title}>{card.title}</span>
                  <span className={styles.company}>{card.company}</span>
                </p>
              </div>
            ))}
          <i className={classes(styles.fade, styles.fadeLeft)} aria-hidden />
          <i className={classes(styles.fade, styles.fadeRight)} aria-hidden />
        </div>

        <img
          className={styles.shelf}
          src={src(shelf)}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
};
