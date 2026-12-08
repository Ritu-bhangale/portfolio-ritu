import { pxToRem } from 'utils/style';

// Full list of tokens
const baseTokens = {
  rgbBlack: '0 0 0',
  rgbWhite: '255 255 255',
  bezierFastoutSlowin: 'cubic-bezier(0.4, 0.0, 0.2, 1)',
  bezierInOutCubic: 'cubic-bezier(0.65, 0, 0.35, 1)',
  bezierOutQuint: 'cubic-bezier(0.22, 1, 0.36, 1)',
  bezierSpring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  durationXS: '200ms',
  durationS: '300ms',
  durationM: '400ms',
  durationL: '600ms',
  durationXL: '800ms',
  systemFontStack:
    'system-ui, -apple-system, BlinkMacSystemFont, San Francisco, Roboto, Segoe UI, Ubuntu, Helvetica Neue, sans-serif',
  fontStack: `'Clash Grotesk', var(--systemFontStack)`,
  serifFontStack: `'Season Serif', Georgia, serif`,
  letterSpacingDefault: '0.012em',
  letterSpacingTitle: '0.024em',
  letterSpacingOverline: '0.034em',
  letterSpacingBody: '0.004em',
  letterSpacingTight: '-0.01em',
  letterSpacingSnug: '-0.0125em',
  monoFontStack:
    'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace',
  japaneseFontStack:
    'ヒラギノ角ゴ Pro W3, Hiragino Kaku Gothic Pro, Hiragino Sans, Osaka, メイリオ, Meiryo, Segoe UI, sans-serif',
  fontWeightLight: 300,
  fontWeightRegular: 400,
  fontWeightMedium: 500,
  fontWeightSemiBold: 600,
  fontWeightBold: 700,
  fontSizeH0: pxToRem(96),
  fontSizeH1: pxToRem(72),
  fontSizeH2: pxToRem(48),
  fontSizeH3: pxToRem(40),
  fontSizeH4: pxToRem(32),
  fontSizeH5: pxToRem(24),
  fontSizeH6: pxToRem(28),
  fontSizeBodyXL: pxToRem(24),
  fontSizeBodyL: pxToRem(24),
  fontSizeBodyM: pxToRem(20),
  fontSizeBodyS: pxToRem(14),
  fontSizeBodyXS: pxToRem(12),
  fontSizeOverline: pxToRem(13),
  fontSizeCardTitle: pxToRem(24),
  fontSizeCaption: pxToRem(22),
  fontSizeSectionTitle: pxToRem(24),
  lineHeightTitle: '1.5',
  lineHeightTitleTight: '1.25',
  lineHeightBody: '1.5', // 150%
  maxWidthS: '540px',
  maxWidthM: '720px',
  maxWidthL: '1096px',
  maxWidthXL: '1680px',
  spaceOuter: '240px',
  spaceHairline: '3px',
  spaceXS: '4px',
  spaceS: '8px',
  spaceM: '12px',
  spaceML: '16px',
  spaceL: '24px',
  spaceXL: '32px',
  space2XL: '48px',
  space3XL: '60px',
  space4XL: '120px',
  space5XL: '240px',
  radiusXS: '4px',
  radiusS: '8px',
  radiusM: '24px',
  radiusXL: '28px',
  focusRing: '2px solid rgb(var(--rgbAccent))',
  columnWidth: '768px', // the home page's single content column
  columnGutter: '24px',
  sectionGap: '160px', // between home page sections
  sectionPadding: '80px', // inner top and bottom padding of a padded section
  radiusCard: '20px',
  chipInset: '20px', // chip offset from a thumbnail's corner
  chipPaddingY: '10px',
  radiusPill: '9999px',
  zIndex0: 0,
  zIndex1: 4,
  zIndex2: 8,
  zIndex3: 16,
  zIndex4: 32,
  zIndex5: 64,
};

// Tokens that change based on viewport size
const tokensDesktop = {
  fontSizeH0: pxToRem(96),
  fontSizeH1: pxToRem(72),
};

const tokensLaptop = {
  maxWidthS: '480px',
  maxWidthM: '640px',
  maxWidthL: '812px',
  maxWidthXL: '1248px',
  spaceOuter: '48px',
  fontSizeH0: pxToRem(88),
  fontSizeH1: pxToRem(64),
  fontSizeH2: pxToRem(50),
  fontSizeH3: pxToRem(36),
  fontSizeH4: pxToRem(26),
  fontSizeH5: pxToRem(22),
  fontSizeBodyXL: pxToRem(22),
};

const tokensTablet = {
  sectionGap: '128px',
  fontSizeH0: pxToRem(72),
  fontSizeH1: pxToRem(60),
  fontSizeH2: pxToRem(48),
  fontSizeH3: pxToRem(32),
  fontSizeH4: pxToRem(24),
  fontSizeH5: pxToRem(20),
  fontSizeBodyXL: pxToRem(20),
};

const tokensMobile = {
  spaceOuter: '24px',
  sectionGap: '96px',
  columnGutter: '16px',
  fontSizeCardTitle: pxToRem(20),
  fontSizeH0: pxToRem(36),
  fontSizeH1: pxToRem(32),
  fontSizeH2: pxToRem(28),
  fontSizeH3: pxToRem(24),
  fontSizeH4: pxToRem(20),
  fontSizeH5: pxToRem(18),
  fontSizeBodyXL: pxToRem(17),
  fontSizeBodyL: pxToRem(17),
  fontSizeBodyM: pxToRem(16),
  fontSizeBodyS: pxToRem(14),
};

const tokensMobileSmall = {
  spaceOuter: '16px',
  fontSizeH0: pxToRem(30),
  fontSizeH1: pxToRem(28),
  fontSizeH2: pxToRem(28),
  fontSizeH3: pxToRem(24),
  fontSizeH4: pxToRem(20),
  fontSizeBodyXL: pxToRem(16),
};

const theme = {
  /* Backgrounds */
  rgbBackground: '255 255 255', // #FFFFFF (bg-1)
  rgbBackgroundAlt: '245 245 245', // #F5F5F5 (bg-2)

  /* Text */
  rgbTextPrimary: '15 15 15', // #0F0F0F
  rgbTextSecondary: '77 77 77', // #4D4D4D
  rgbTextMuted: '99 99 99', // #636363 (serif labels/eyebrows)
  rgbTextTertiary: '253 253 253', // #FDFDFD (only if needed)

  /* Stroke */
  rgbStroke: '222 222 222', // #DEDEDE

  /* Primary & Accent */
  rgbPrimary: '15 15 15', // #0f0f0f (black for buttons)
  rgbError: '255 0 60',

  /* Derived CSS vars */
  colorTextTitle: 'rgb(var(--rgbTextPrimary) / 1)',
  colorTextBody: 'rgb(var(--rgbTextPrimary) / 1)',
  colorTextMuted: 'rgb(var(--rgbTextSecondary) / 1)',
  colorTextLight: 'rgb(var(--rgbTextSecondary) / 1)',
  colorTextLabel: 'rgb(var(--rgbTextMuted) / 1)',
  colorStroke: 'rgb(var(--rgbStroke) / 1)',
  rgbText: '15 15 15',
  rgbBackgroundLight: '245 245 245',

  rgbAccent: '41 68 166', // #2944A6
  rgbAccentSoft: '238 241 252', // #EEF1FC (tags, chips)
  rgbSurface: '248 249 251', // #F8F9FB (chips on imagery)
  shadowChip: '0 4px 8px rgb(20 30 80 / 0.12)',
  shadowCard:
    '0 1px 2px rgb(0 0 0 / 0.06), 0 22px 34px -14px rgb(40 30 20 / 0.4), 0 6px 10px -4px rgb(40 30 20 / 0.18)',
  shadowPhoto:
    '-1.5px 3px 9px rgb(0 0 0 / 0.1), -7.5px 15px 16.5px rgb(0 0 0 / 0.09), -16.5px 33px 22.5px rgb(0 0 0 / 0.05), -28.5px 60px 27px rgb(0 0 0 / 0.01)',
  rgbInk: '29 29 31', // #1D1D1F (captions, journal copy)
  rgbTextCaption: '141 141 141', // #8D8D8D
  rgbPlaceholder: '221 221 221', // #DDDDDD (image placeholder)
  rgbNameBlue: '0 43 186', // #002BBA (handwriting, doodles, journal nav)
  rgbTrail: '170 181 236', // #AAB5EC (dotted flight paths)
  rgbDoodle: '127 143 227', // #7F8FE3 (paper plane outline)
  colorAccent: 'rgb(var(--rgbAccent) / 1)',
};

export const tokens = {
  base: baseTokens,
  desktop: tokensDesktop,
  laptop: tokensLaptop,
  tablet: tokensTablet,
  mobile: tokensMobile,
  mobileS: tokensMobileSmall,
};

export { theme };
