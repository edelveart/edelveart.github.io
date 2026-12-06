const rounded = "rounded-md";

export const LABEL_HEAD_INDEX =
  "text-xs uppercase tracking-wider font-medium text-primary/80 mb-1";

export const SPACING_SECTIONS = "mb-6 sm:mb-10";

export const fontTitlesWeights = "font-semibold";
export const BLOG_WEIGHT_FONTS = {
  title: fontTitlesWeights,
  subTitles: "prose-h2:font-semibold prose-h3:font-semibold",
};

// Links in .astro
export const LINKS_TO =
  "text-primary underline underline-offset-[3px] decoration-primary/60 hover:decoration-primary hover:decoration-[1.5px]  transition-[color,text-decoration-color,text-decoration-thickness] duration-150 ease-in-out focus-visible:decoration-primary";

export const LINKS_TO_NO_UNDERLINE =
  "text-primary/90 underline underline-offset-[3px] decoration-[1px] decoration-transparent hover:decoration-primary focus-visible:decoration-primary transition-colors duration-150 ease-in-out";

// CARD-ARCTIONS BORDER
export const BASE_BORDER = `border border-base-content/12 ${rounded}`;
export const BORDER_OPACITY = `${BASE_BORDER} hover:border-primary/40 transition-colors duration-150 ease-in-out hover:shadow-sm hover:shadow-base-300/15`;

// IMAGES BORDER
export const BASE_BORDER_IMG = `${rounded} shadow-md shadow-base-300/15`; // .astro
export const PROSE_IMG_BORDER = `prose-img:rounded-md prose-img:shadow-md prose-img:shadow-base-300/15`; // blog

export const secondaryBaseContent = "text-base-content/85";
// CARD CONTENT: BLOG + SOFTWARE
export const CARD_OP = {
  title: "text-lg font-medium text-base-content",
  archiveTitle: "text-sm text-base-content",
  parr: `text-sm ${secondaryBaseContent}`,
  muteData: "text-xs text-neutral-content uppercase tracking-normal",
};

// DECORATION POST-BLOG BORDER
export const BORDER_INFO =
  "relative border-l-2 pl-4 border-base-content/20 before:absolute before:left-[-6px] before:top-1/2 before:-translate-y-1/2 before:size-2.5 before:rounded-xs before:border before:border-primary/30 before:bg-base-100";
// export const BLOCK_QUOTE = `text-right ${CARD_OP.muteData}`;

// BADGES AND METADATA
const metaBase = "text-xs uppercase font-normal tracking-wide";
export const BADGE_COLORS = {
  //   "field notes": `${metaBase} text-secondary/85`,
  //   "lab notes": `${metaBase} text-info/85`,
  //   "sketch notes": `${metaBase} text-accent/85`,
  //   "misc notes": `${metaBase} text-error/85`,
  // MONOCHROME
  "field notes": `${metaBase} text-accent/85`,
  "lab notes": `${metaBase} text-accent/85`,
  "sketch notes": `${metaBase} text-accent/85`,
  "misc notes": `${metaBase} text-accent/85`,
  tags: [
    "inline-flex items-center",
    "text-sm font-normal tracking-normal",
    `${secondaryBaseContent}`,
    "underline decoration-base-content/60 underline-offset-3",
    "transition-colors duration-150 ease-in-out",
    "hover:text-primary hover:decoration-primary hover:decoration-[1.5px]",
  ].join(" "),
  gapTags: "flex flex-wrap items-center gap-x-4 sm:gap-x-3 gap-y-2 sm:gap-y-1",
  warning: `${metaBase} text-accent/85`,
  cardsImg: `${metaBase} text-primary/90`,
  NO_LISTED: `${metaBase} text-neutral-content/85`,
  socialLinks: [
    "inline-flex items-center",
    "text-sm font-[500]",
    `${secondaryBaseContent}`,
    "underline underline-offset-3 decoration-[1px] decoration-transparent",
    "transition-colors duration-200 ease-in-out",
    "hover:text-primary hover:decoration-primary focus-visible:text-primary focus-visible:decoration-primary",
  ].join(" "),
} as const;

export type BadgeName = keyof typeof BADGE_COLORS;
export type BadgeClass = (typeof BADGE_COLORS)[BadgeName];

export function GET_COLORS_METADATA(badge?: BadgeName): BadgeClass {
  return BADGE_COLORS[badge ?? "NO_LISTED"];
}

export const NAV_LINKS_PAGES = {
  aLink: `group flex w-full min-h-14 items-center gap-1.5 ${rounded} px-1 py-2 no-underline`,
  prevLeft: "justify-start",
  nextRight: "justify-end",
  prevNext: "text-sm uppercase tracking-wide text-base-content/75 font-light",
  pageTitle:
    "text-base line-clamp-2 group-hover:text-primary group-hover:underline underline-offset-[0.18em] group-hover:decoration-[1.5px] font-normal transition-[color,text-underline-offset,text-decoration-thickness] duration-150 ease-in-out",
  arrowSpan: "transition-colors duration-150 ease-in-out group-hover:text-primary",
};
export const SPACES_BETWEEN_CARDS = {
  GAP: "gap-x-5 gap-y-4 sm:gap-y-5",
  PADDING: "p-4",
};
export const GAP_LIST_RESOURCES = "gap-y-0";

// POST BLOG AND DOCS TITLE AND NAVEGATION AND WRITTEN BY MAX-W-CONTENT
// its the same as = wide ? "max-w-240" in BaseLayout.astro, aprox 651px
export const MAX_W_CONTENT = "xl:max-w-160";

// export const DRAWER_BREAKPOINTS = {
//   sideBar: "hidden xl:block",
//   baseLayout: "drawer xl:hidden",
//   headerPC: "hidden xl:flex",
//   headerMobile: "xl:hidden",
// };

export const DRAWER_BREAKPOINTS = {
  sideBar: "hidden min-[1280px]:block",
  baseLayout: "drawer min-[1280px]:hidden",
  headerPC: "hidden min-[1280px]:flex",
  headerMobile: "min-[1280px]:hidden",
};

export const NAV_HEADER_CALC = {
  sideBarTop: "top-[52px]",
  navBarHeight: "h-[52px]",
};

export const BASE_LAYOUT_WIDTH = {
  // bg-red-500/10
  // global.css  font-size: 16px for exact px. 16px now.
  generalMarginPaddins: "w-full mt-8 sm:mt-10 mb-8 px-4",
  normalPages: "max-w-[752px]", // w-179.5 aprox
  blogPages: "max-w-[896px]", // "max-w-235" aprox
};
