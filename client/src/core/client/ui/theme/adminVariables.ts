import sharedVariables from "./sharedVariables";

/** narraltiv: blue accent (selection, links, focus) instead of Coral's teal. */
const accent = {
  100: "#EAF0FA",
  200: "#D3E0F4",
  300: "#A9C1E8",
  400: "#6F95D2",
  500: "#2457A6",
  600: "#1F4C91",
  700: "#1A407B",
  800: "#143364",
  900: "#0F264B",
};

const adminVariables = {
  ...sharedVariables,
  palette: {
    ...sharedVariables.palette,
    primary: accent,
  },
  /** narraltiv: admin-only override for hard-coded teal in shared CSS. */
  adminAccent: accent,
};

export default adminVariables;
