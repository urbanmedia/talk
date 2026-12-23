import colors from "./colors";
import { compat } from "./compatibility";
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
    /** narraltiv: neutral greys and text from the TSP palette instead of Coral's blue-greys. */
    text: {
      ...sharedVariables.palette.text,
      100: compat("#6D6D6D", "palette-text-secondary"),
      500: compat("#2A2A2A", "palette-text-primary"),
      900: compat("#1C1C1C", "palette-text-dark"),
      placeholder: compat("#9B9B9B", "palette-grey-lighter"),
      inputDisabled: compat("#9B9B9B", "palette-grey-lighter"),
    },
    grey: {
      100: compat("#F2F2F2", "palette-grey-lightest"),
      200: compat("#E8E8E8", "palette-grey-lightest"),
      300: compat("#CDCDCD", "palette-grey-lighter"),
      400: compat("#9B9B9B", "palette-grey-lighter"),
      500: compat("#767676", "palette-grey-main"),
      600: compat("#535353", "palette-grey-dark"),
      700: compat("#3D3D3D", "palette-grey-darkest"),
      800: compat("#2A2A2A", "palette-grey-darkest"),
      900: compat("#1C1C1C", "palette-grey-darkest"),
    },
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
