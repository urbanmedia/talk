import colors from "./colors";
import sharedVariables from "./sharedVariables";

const adminVariables = {
  ...sharedVariables,
  /** narraltiv: same corners as the moderation cards and decision buttons. */
  roundCorners: "8px",
  /** narraltiv: buttons in sentence case, like the decision buttons. */
  buttonTextTransform: "none",
  buttonLetterSpacing: "0",
  palette: {
    ...sharedVariables.palette,
    primary: {
      100: colors.teal100,
      200: colors.teal200,
      300: colors.teal300,
      400: colors.teal400,
      500: colors.teal500,
      600: colors.teal600,
      700: colors.teal700,
      800: colors.teal800,
      900: colors.teal900,
    },
  },
  /** narraltiv: denser admin type scale; 12 meta, 14 body/UI, 18 names and numbers. */
  fontSize: {
    ...sharedVariables.fontSize,
    1: "0.75rem",
    2: "0.875rem",
    3: "0.875rem",
    4: "1rem",
    5: "1.125rem",
    6: "1.125rem",
    7: "1.5rem",
    8: "1.75rem",
    9: "2rem",
  },
};

export default adminVariables;
