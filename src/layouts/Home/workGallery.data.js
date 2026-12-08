import aaOpen from 'assets/home/gallery/aa-open.jpg';
import aaPoster from 'assets/home/gallery/aa-poster.jpg';
import digitalGoldVideo from 'assets/home/gallery/digital-gold.mp4';
import digitalGoldPoster from 'assets/home/gallery/digital-gold-poster.jpg';
import fdOpen from 'assets/home/gallery/fd-open.jpg';
import fdPoster from 'assets/home/gallery/fd-poster.jpg';
import stpVideo from 'assets/home/gallery/stp.mp4';
import stpPoster from 'assets/home/gallery/stp-poster.jpg';
import vibaVideo from 'assets/home/gallery/viba.mp4';
import vibaPoster from 'assets/home/gallery/viba-poster.jpg';

/* The five gallery cards, in order. Two kinds:
   - `video`: the card is the video itself, paused on its rest frame
     (`restAt`, seconds) and zoomed by `zoom` while closed.
   - `poster` + `openVideo` / `openImage`: the poster shows while closed and
     cross-fades to the open media. */
export const CARDS = [
  {
    title: 'Digital Gold',
    company: 'Upstox',
    video: digitalGoldVideo,
    poster: digitalGoldPoster,
    restAt: 5.5,
    zoom: 1,
  },
  {
    title: 'STP, SWP & Switch',
    company: 'ET Money',
    video: stpVideo,
    poster: stpPoster,
    restAt: 9.6,
    zoom: 1.12,
  },
  { title: 'Viba by Jar', company: 'Jar', poster: vibaPoster, openVideo: vibaVideo },
  {
    title: 'Account Aggregator',
    company: 'ET Money',
    poster: aaPoster,
    openImage: aaOpen,
  },
  { title: 'Fixed Deposits', company: 'Upstox', poster: fdPoster, openImage: fdOpen },
];

/* Geometry from Figma (878:3877, "Row" inside "Gallery carousel"), in px.
   A closed card is 174 × 244. The open card's media is 594 × 336, 18 below
   the row's top, with its caption 30 below it (46 tall), so the row is 430.
   Closed cards sit 29 lower than the open media's centre line (top 93). */
export const GALLERY = {
  cardWidth: 174,
  cardHeight: 244,
  gap: 56,
  openWidth: 594,
  openHeight: 336,
  openTop: 18,
  restDrop: 29,
  captionSpace: 76,
};

/** Card positions for a row of the given width. The open card shrinks (16:9
    kept) when the row is narrower than the design. */
export function galleryLayout(rowWidth) {
  const { cardHeight, openWidth, openHeight, openTop, restDrop, captionSpace } = GALLERY;
  const openW = Math.min(openWidth, rowWidth || openWidth);
  const openH = (openW * openHeight) / openWidth;
  const restTop = openTop + openH / 2 - cardHeight / 2 + restDrop;

  return {
    rowWidth: rowWidth || openWidth,
    openW,
    openH,
    restTop,
    rowHeight: Math.max(restTop + cardHeight, openTop + openH + captionSpace),
  };
}
