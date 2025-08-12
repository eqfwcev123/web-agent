import { createTheme, ThemeOptions } from "@mui/material/styles";

// Material Design 3 Color Tokens
const lightColorTokens = {
  primary: {
    main: "#6750A4",
    light: "#EADDFF",
    dark: "#21005D",
    contrastText: "#FFFFFF",
  },
  secondary: {
    main: "#625B71",
    light: "#E8DEF8",
    dark: "#1D192B",
    contrastText: "#FFFFFF",
  },
  tertiary: {
    main: "#7D5260",
    light: "#FFD8E4",
    dark: "#31111D",
    contrastText: "#FFFFFF",
  },
  error: {
    main: "#BA1A1A",
    light: "#FFDAD6",
    dark: "#410002",
    contrastText: "#FFFFFF",
  },
  warning: {
    main: "#F9A825",
    light: "#FFF4C4",
    dark: "#3E2723",
    contrastText: "#1D1B20",
  },
  info: {
    main: "#2196F3",
    light: "#E3F2FD",
    dark: "#0D47A1",
    contrastText: "#FFFFFF",
  },
  success: {
    main: "#4CAF50",
    light: "#E8F5E8",
    dark: "#1B5E20",
    contrastText: "#FFFFFF",
  },
  background: {
    default: "#FFFBFE",
    paper: "#FFFBFE",
  },
  surface: {
    main: "#FFFBFE",
    variant: "#E7E0EC",
    container: "#F3EDF7",
    containerHigh: "#ECE6F0",
    containerHighest: "#E6E0E9",
  },
  outline: {
    main: "#79747E",
    variant: "#CAC4D0",
  },
  text: {
    primary: "#1D1B20",
    secondary: "#49454F",
    disabled: "#9E9E9E",
  },
};

const darkColorTokens = {
  primary: {
    main: "#D0BCFF",
    light: "#6750A4",
    dark: "#4F378B",
    contrastText: "#21005D",
  },
  secondary: {
    main: "#CCC2DC",
    light: "#625B71",
    dark: "#4A4458",
    contrastText: "#1D192B",
  },
  tertiary: {
    main: "#EFB8C8",
    light: "#7D5260",
    dark: "#633B48",
    contrastText: "#31111D",
  },
  error: {
    main: "#FFB4AB",
    light: "#BA1A1A",
    dark: "#93000A",
    contrastText: "#410002",
  },
  warning: {
    main: "#FFD60A",
    light: "#F9A825",
    dark: "#B7791F",
    contrastText: "#3E2723",
  },
  info: {
    main: "#90CAF9",
    light: "#2196F3",
    dark: "#1976D2",
    contrastText: "#0D47A1",
  },
  success: {
    main: "#A5D6A7",
    light: "#4CAF50",
    dark: "#388E3C",
    contrastText: "#1B5E20",
  },
  background: {
    default: "#141218",
    paper: "#141218",
  },
  surface: {
    main: "#141218",
    variant: "#49454F",
    container: "#211F26",
    containerHigh: "#2B2930",
    containerHighest: "#36343B",
  },
  outline: {
    main: "#938F99",
    variant: "#49454F",
  },
  text: {
    primary: "#E6E0E9",
    secondary: "#CAC4D0",
    disabled: "#6E6E6E",
  },
};

// Material Design 3 Typography Scale
const typography = {
  fontFamily: [
    "Roboto",
    "Inter",
    "-apple-system",
    "BlinkMacSystemFont",
    '"Segoe UI"',
    "system-ui",
    "sans-serif",
  ].join(","),
  h1: {
    fontSize: "3.5rem",
    fontWeight: 400,
    lineHeight: 1.2,
    letterSpacing: "-0.02em",
  },
  h2: {
    fontSize: "2.8rem",
    fontWeight: 400,
    lineHeight: 1.25,
    letterSpacing: "-0.01em",
  },
  h3: {
    fontSize: "2.25rem",
    fontWeight: 400,
    lineHeight: 1.3,
    letterSpacing: "0em",
  },
  h4: {
    fontSize: "1.75rem",
    fontWeight: 500,
    lineHeight: 1.35,
    letterSpacing: "0.01em",
  },
  h5: {
    fontSize: "1.5rem",
    fontWeight: 500,
    lineHeight: 1.4,
    letterSpacing: "0em",
  },
  h6: {
    fontSize: "1.25rem",
    fontWeight: 500,
    lineHeight: 1.45,
    letterSpacing: "0.01em",
  },
  body1: {
    fontSize: "1rem",
    fontWeight: 400,
    lineHeight: 1.6,
    letterSpacing: "0.01em",
  },
  body2: {
    fontSize: "0.875rem",
    fontWeight: 400,
    lineHeight: 1.5,
    letterSpacing: "0.02em",
  },
  caption: {
    fontSize: "0.75rem",
    fontWeight: 400,
    lineHeight: 1.4,
    letterSpacing: "0.03em",
  },
  overline: {
    fontSize: "0.625rem",
    fontWeight: 500,
    lineHeight: 1.6,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  },
};

// Material Design 3 Shape System
const shape = {
  borderRadius: 12,
};

// Material Design 3 Elevation
const shadows = [
  "none",
  "0px 1px 2px rgba(0, 0, 0, 0.05)",
  "0px 1px 3px rgba(0, 0, 0, 0.1), 0px 1px 2px rgba(0, 0, 0, 0.06)",
  "0px 4px 6px rgba(0, 0, 0, 0.07), 0px 2px 4px rgba(0, 0, 0, 0.06)",
  "0px 10px 15px rgba(0, 0, 0, 0.1), 0px 4px 6px rgba(0, 0, 0, 0.05)",
  "0px 20px 25px rgba(0, 0, 0, 0.1), 0px 10px 10px rgba(0, 0, 0, 0.04)",
  "0px 25px 50px rgba(0, 0, 0, 0.15), 0px 12px 24px rgba(0, 0, 0, 0.08)",
];

// Material Design 3 Component Defaults
const components = {
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: 20,
        textTransform: "none" as const,
        fontWeight: 500,
        fontSize: "0.875rem",
        padding: "10px 24px",
        minHeight: 40,
        transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
        "&:hover": {
          boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
        },
      },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: 12,
        border: "none",
        boxShadow:
          "0px 1px 3px rgba(0, 0, 0, 0.1), 0px 1px 2px rgba(0, 0, 0, 0.06)",
        "&:hover": {
          boxShadow:
            "0px 4px 6px rgba(0, 0, 0, 0.07), 0px 2px 4px rgba(0, 0, 0, 0.06)",
          transition: "box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
        },
      },
    },
  },
  MuiTextField: {
    styleOverrides: {
      root: {
        "& .MuiOutlinedInput-root": {
          borderRadius: 8,
          "&:hover fieldset": {
            borderWidth: 2,
          },
          "&.Mui-focused fieldset": {
            borderWidth: 2,
          },
        },
      },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: {
        borderRadius: 8,
      },
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: {
        borderRadius: 12,
      },
    },
  },
};

// Create light theme
export const lightTheme = createTheme({
  palette: {
    mode: "light",
    ...lightColorTokens,
  },
  typography,
  shape,
  shadows,
  components,
} as ThemeOptions);

// Create dark theme
export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    ...darkColorTokens,
  },
  typography,
  shape,
  shadows,
  components,
} as ThemeOptions);

// Extend Material-UI theme type to include our custom tokens
declare module "@mui/material/styles" {
  interface Palette {
    surface: {
      main: string;
      variant: string;
      container: string;
      containerHigh: string;
      containerHighest: string;
    };
    outline: {
      main: string;
      variant: string;
    };
  }

  interface PaletteOptions {
    surface?: {
      main?: string;
      variant?: string;
      container?: string;
      containerHigh?: string;
      containerHighest?: string;
    };
    outline?: {
      main?: string;
      variant?: string;
    };
  }
}
