export const designTokens = {
  colors: {
    paper: "#F4F3EE",
    paperAlt: "#ECEAE3",
    ink: "#151515",
    inkSoft: "#2A2A27",
    vermilion: "#FF4D24",
    vermilionInk: "#C63310",
    muted: "#767671",
    mutedText: "#575752",
    border: "#D8D7D1",
    borderStrong: "#151515",
  },
  motion: {
    micro: {
      fast: 160,
      base: 220,
      ease: "outCubic",
    },
    transition: {
      fast: 320,
      base: 460,
      ease: "outExpo",
    },
    narrative: {
      base: 950,
      slow: 1300,
      ease: "inOutQuart",
    },
  },
  radii: {
    none: "0px",
    sharp: "2px",
    subtle: "4px",
  },
} as const;
