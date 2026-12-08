/* Content for "Things I do for fun" (Figma 878:4355, handoff 880:3802).
   Every position is in design px on the 4323px track (travel 1296 · crochet
   1337 · bake 1690). Positions are art direction: keep them as drawn. `r` is
   the tilt in degrees. */
import baking1 from 'assets/home/journal/baking/01-baking.webp';
import baking2 from 'assets/home/journal/baking/02-baking.webp';
import baking3 from 'assets/home/journal/baking/03-baking.webp';
import baking4 from 'assets/home/journal/baking/04-baking.webp';
import baking5 from 'assets/home/journal/baking/05-baking.webp';
import baking6 from 'assets/home/journal/baking/06-baking.webp';
import crochet1 from 'assets/home/journal/crochet/01-crochet.webp';
import crochet2 from 'assets/home/journal/crochet/02-crochet.webp';
import crochet3 from 'assets/home/journal/crochet/03-crochet.webp';
import crochet4 from 'assets/home/journal/crochet/04-crochet.webp';
import crochet5 from 'assets/home/journal/crochet/05-crochet.webp';
import arrowHarsil from 'assets/home/journal/doodles/arrow-harsil-valley-label.png';
import cupStrip from 'assets/home/journal/doodles/cup-baking-strip.png';
import heartEnd from 'assets/home/journal/doodles/heart-strip-end.png';
import PaperPlane from 'assets/home/journal/doodles/paper-plane-on-trail.svg';
import Trail1 from 'assets/home/journal/doodles/trail-01-travel-to-crochet.svg';
import Trail2 from 'assets/home/journal/doodles/trail-02-crochet-to-baking.svg';
import Trail3 from 'assets/home/journal/doodles/trail-03-baking-end.svg';
import snowValley from 'assets/home/journal/travel/01-snow-capped-valley.webp';
import snowValleyClip from 'assets/home/journal/travel/01-snow-capped-valley.mp4';
import harsil from 'assets/home/journal/travel/02-harsil-valley.webp';
import mountains from 'assets/home/journal/travel/03-mountains.webp';
import mountainsClip from 'assets/home/journal/travel/03-mountains.mp4';
import forest from 'assets/home/journal/travel/04-forest-trail-in-the-mist.webp';
import forestClip from 'assets/home/journal/travel/04-forest-trail-in-the-mist.mp4';
import river from 'assets/home/journal/travel/05-river-crossing.webp';
import riverClip from 'assets/home/journal/travel/05-river-crossing.mp4';
import pines from 'assets/home/journal/travel/06-mist-over-the-pines.webp';
import pinesClip from 'assets/home/journal/travel/06-mist-over-the-pines.mp4';

export const TRACK = { width: 4323, height: 600 };

const photo = (src, alt, left, top, width, height, r, clip) => ({
  src,
  alt,
  left,
  top,
  width,
  height,
  r,
  clip,
});

export const photos = [
  photo(snowValley, 'Snow-capped valley', 50.4, 218.8, 165.1, 221, -5, snowValleyClip),
  photo(harsil, 'Harsil valley', 153.8, 66.3, 170.1, 225.1, 3),
  photo(mountains, 'Mountains', 176.5, 332.6, 165.6, 222.5, 5.6, mountainsClip),
  photo(forest, 'Forest trail in the mist', 804.8, 94.3, 160.1, 223.8, -4, forestClip),
  photo(pines, 'Mist over the pines', 808.4, 340.2, 154.2, 211.2, 3.69, pinesClip),
  photo(river, 'River crossing', 989.2, 233.6, 142, 200, 0.78, riverClip),
  photo(crochet1, 'Crochet', 1336.2, 286.1, 154.6, 205.3, 0.14),
  photo(crochet2, 'Crochet', 1383.8, 126.9, 144.9, 140.6, -4),
  photo(crochet3, 'Crochet', 1501.7, 225.9, 150.6, 181.9, 3),
  photo(crochet4, 'Crochet', 2094.3, 244.2, 168.6, 235.4, 0.14),
  photo(crochet5, 'Crochet', 2271.2, 143.2, 153.7, 202, 0.14),
  photo(baking1, 'Baking', 2673.6, 203.6, 198.3, 282.6, -0.92),
  photo(baking2, 'Baking', 2872.7, 337.9, 148, 173, 10.35),
  photo(baking3, 'Baking', 2876, 115, 174.4, 194, -3.38),
  photo(baking4, 'Baking', 3493.2, 281.5, 197.6, 206, 0.14),
  photo(baking5, 'Baking', 3703.1, 136.1, 167.4, 246.1, -2.97),
  photo(baking6, 'Baking', 3882.1, 295.2, 195.5, 225.3, 0.14),
];

export const paragraphs = [
  {
    left: 440.19,
    top: 252,
    text: 'Travel, treks and mountains ♡. Lush green trails and the feeling of being surrounded by nature.',
  },
  {
    left: 1737,
    top: 253,
    text: 'I crochet, gift most of it to people I love, and carry the rest to the places I travel, to flaunt.',
  },
  {
    left: 3135.89,
    top: 253,
    text: 'Kitchen is my therapy, and baking is my new-found interest. I bake more than I can eat, so everyone around me gets some.',
  },
];

export const notes = [{ text: 'Harsil valley', left: 279.13, top: 15.5 }];

// Line doodles (SVG components, coloured in CSS) and small drawn pictures.
export const doodles = [
  { Svg: Trail1, left: 1102.6, top: 276, width: 263, height: 80, kind: 'trail' },
  { Svg: PaperPlane, left: 1214, top: 298, width: 40, height: 32, r: -8, kind: 'plane' },
  { Svg: Trail2, left: 2395.1, top: 276.1, width: 306, height: 80, kind: 'trail' },
  { Svg: Trail3, left: 4047.9, top: 296, width: 194, height: 80, kind: 'trail' },
];

export const drawings = [
  { src: arrowHarsil, left: 240, top: 23, width: 44.4, height: 42.2 },
  { src: cupStrip, left: 2505.1, top: 289.4, width: 86.2, height: 53.4 },
  { src: heartEnd, left: 4157.9, top: 310.8, width: 44.1, height: 50.4 },
];
