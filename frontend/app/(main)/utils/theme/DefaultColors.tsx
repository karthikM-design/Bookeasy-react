import { Padding } from "@mui/icons-material";
import { colors } from "@mui/material";
import { createTheme } from "@mui/material/styles";
import { Plus_Jakarta_Sans } from "next/font/google";

export const jarkata = Plus_Jakarta_Sans({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  fallback: ["Helvetica", "Arial", "sans-serif"],
});

declare module "@mui/material/styles" {
  interface Palette {
    sidebar: {
      iconDefault: string;
      iconActive: string;
      iconHover: string;
      bgActive: string;
    };
  }
  interface PaletteOptions {
    sidebar?: {
      iconDefault?: string;
      iconActive?: string;
      iconHover?: string;
      bgActive?: string;
    };
  }
}

const lightTheme = createTheme({
  direction: "ltr",
  palette: {
    mode: 'light',
    sidebar: {
      iconDefault: "#4D595E", //gray
      iconActive: "#ffffff", //primary.main
      iconHover: "#4B5563", //darker gray for hover
      bgActive: "#E0F2FF", //background when active
    },
    primary: {
      main: "#3385F0",
      light: "#589BF3",
      dark: "#2B71CC",
    },
    secondary: {
      main: "#49BEFF",
      light: "#E8F7FF",
      dark: "#23afdb",
    },
    success: {
      main: "#13DEB9",
      light: "#E6FFFA",
      dark: "#02b3a9",
      contrastText: "#ffffff",
    },
    info: {
      main: "#539BFF",
      light: "#EBF3FE",
      dark: "#1682d4",
      contrastText: "#ffffff",
    },
    error: {
      main: "#FA896B",
      light: "#FDEDE8",
      dark: "#f3704d",
      contrastText: "#ffffff",
    },
    warning: {
      main: "#FFAE1F",
      light: "#FEF5E5",
      dark: "#ae8e59",
      contrastText: "#ffffff",
    },
    grey: {
      100: "#F2F6FA",
      200: "#EAEFF4",
      300: "#DFE5EF",
      400: "#7C8FAC",
      500: "#5A6A85",
      600: "#2A3547",
    },
    text: {
      primary: "#1B2124",
      secondary: "#5A6A85",
      disabled: "rgba(0, 0, 0, 0.38)",
    },
    action: {
      disabledBackground: "rgba(73,82,88,0.12)",
      hoverOpacity: 0.02,
      hover: "#f6f9fc",
    },
    divider: "#e5eaef",
  },
  typography: {
    fontFamily: jarkata.style.fontFamily,
    h1: {
      fontWeight: 600,
      fontSize: "2.25rem",
      lineHeight: "2.75rem",
      fontFamily: jarkata.style.fontFamily,
    },
    h2: {
      fontWeight: 600,
      fontSize: "1.875rem",
      lineHeight: "2.25rem",
      fontFamily: jarkata.style.fontFamily,
    },
    h3: {
      fontWeight: 600,
      fontSize: "1.5rem",
      lineHeight: "1.75rem",
      fontFamily: jarkata.style.fontFamily,
    },
    h4: {
      fontWeight: 600,
      fontSize: "1.3125rem",
      lineHeight: "1.6rem",
    },
    h5: {
      fontWeight: 600,
      fontSize: "1.125rem",
      lineHeight: "1.6rem",
    },
    h6: {
      fontWeight: 600,
      fontSize: "1rem",
      lineHeight: "1.2rem",
    },
    button: {
      textTransform: "capitalize",
      fontWeight: 600,
    },
    body1: {
      fontSize: "0.875rem",
      fontWeight: 400,
      lineHeight: "1.334rem",
    },
    body2: {
      fontSize: "0.75rem",
      letterSpacing: "0rem",
      fontWeight: 400,
      lineHeight: "1rem",
    },
    subtitle1: {
      fontSize: "0.875rem",
      fontWeight: 400,
    },
    subtitle2: {
      fontSize: "0.875rem",
      fontWeight: 400,
    },
  },
  components: {
    MuiSvgIcon: {
      styleOverrides: {
        root: ({ theme }) => ({
          color: "#4D595E",
          transition: "color 0.3s ease",
        }),
      },
    },
    MuiStack: {
      defaultProps: {
        useFlexGap: true,
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: "8px"
        },
        root: {
          elevation: 5,
          filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
          marginTop: "8px",
          padding: "16px",
        }
      }
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontWeight: 500,
        }
      }
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: 80,
          '@media (min-width:0px)': { minHeight: 80, },
          '@media (min-width:600px)': { minHeight: 80, PaddingLeft: 40, PaddingRight: 40 },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        text: ({ theme }) => ({
          padding: "10px 16px",
          borderRadius: "8px",
          color: theme.palette.text.primary, // use your custom theme color
          "&:hover": {
            color: theme.palette.primary.main,
            backgroundColor: "#f3f3f3",
          },
          transition: "all 250ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1), border-color 250ms cubic-bezier(0.4, 0, 0.2, 1);"
        }),
      }
    },
    MuiIcon: {
      styleOverrides: {
        root: ({ theme }) => ({
          color: "#4D595E", // use your custom theme color
        }),
      }
    },
    MuiIconButton: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: "transparent",
          color: "#4D595E", // use your custom theme color
          "&:hover": {
            color: theme.palette.primary.main,
            backgroundColor: "#f3f3f3",
            // borderRadius: 8,
          },
          transition: "all 250ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1), border-color 250ms cubic-bezier(0.4, 0, 0.2, 1);"
        }),
      }
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#fff", // custom background
          color: "#1B2124", // text color
          boxShadow: "none", // remove elevation
          borderBottom: "1px solid #C3D3DB",
          transition: "box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1);",
          zindex: 1201,
        },
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: ({ theme }) => ({
          boxShadow: "none",
          border: "1px solid #C3D3DB",
        })
      }
    },
    MuiCard: {
      styleOverrides: {
        root: ({ theme }) => ({
          boxShadow: "none",
          borderRadius: "12px",
        }),
      },
    },
    MuiCardHeader: {
      styleOverrides: {
        root: ({ theme }) => ({
          padding: "24px",

          borderTopLeftRadius: "12px",
          borderTopRightRadius: "12px"
        })
      }
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          fontSize: "0.875rem",
          fontWeight: "600"
        }

      }
    },
     MuiTableHead: {
      styleOverrides: {
        root: ({ theme }) => ({
          background: "#f7fafc",
        })
      }
    },
    MuiDialog:{
      styleOverrides:{
        paper:{
          borderRadius:"12px"
        }
      }
    }
  }
});

const darkTheme = createTheme({
  direction: "ltr",
  palette: {
    mode: 'dark',
    sidebar: {
      iconDefault: "#9caeb8", // gray
      iconActive: "#ffffff", // primary.main
      iconHover: "#4B5563", // darker gray for hover
      bgActive: "#E0F2FF",   // background when active
    },
    primary: {
      main: "#3385F0",
      light: "#589BF3",
      dark: "#2B71CC",
    },
    secondary: {
      main: "#49BEFF",
      light: "#E8F7FF",
      dark: "#23afdb",
    },
    success: {
      main: "#13DEB9",
      light: "#E6FFFA",
      dark: "#02b3a9",
      contrastText: "#ffffff",
    },
    info: {
      main: "#539BFF",
      light: "#EBF3FE",
      dark: "#1682d4",
      contrastText: "#ffffff",
    },
    error: {
      main: "#FA896B",
      light: "#FDEDE8",
      dark: "#f3704d",
      contrastText: "#ffffff",
    },
    warning: {
      main: "#FFAE1F",
      light: "#FEF5E5",
      dark: "#ae8e59",
      contrastText: "#ffffff",
    },
    grey: {
      100: "#F2F6FA",
      200: "#EAEFF4",
      300: "#DFE5EF",
      400: "#7C8FAC",
      500: "#5A6A85",
      600: "#2A3547",
    },
    text: {
      primary: "#9caeb8",
      secondary: "#5A6A85",
      disabled: "rgba(0, 0, 0, 0.38)",
    },
    background: { default: 'hsl(210, 14%, 7%)', paper: 'hsl(210, 25%, 9%)' },
    action: {
      disabledBackground: "rgba(73,82,88,0.12)",
      hoverOpacity: 0.02,
      hover: "#f6f9fc",
    },
    divider: "#e5eaef",
  },
  typography: {
    fontFamily: jarkata.style.fontFamily,
    h1: {
      fontWeight: 600,
      fontSize: "2.25rem",
      lineHeight: "2.75rem",
      fontFamily: jarkata.style.fontFamily,
    },
    h2: {
      fontWeight: 600,
      fontSize: "1.875rem",
      lineHeight: "2.25rem",
      fontFamily: jarkata.style.fontFamily,
    },
    h3: {
      fontWeight: 600,
      fontSize: "1.5rem",
      lineHeight: "1.75rem",
      fontFamily: jarkata.style.fontFamily,
    },
    h4: {
      fontWeight: 600,
      fontSize: "1.3125rem",
      lineHeight: "1.6rem",
    },
    h5: {
      fontWeight: 600,
      fontSize: "1.125rem",
      lineHeight: "1.6rem",
    },
    h6: {
      fontWeight: 600,
      fontSize: "1rem",
      lineHeight: "1.2rem",
    },
    button: {
      textTransform: "capitalize",
      fontWeight: 600,
    },
    body1: {
      fontSize: "0.875rem",
      fontWeight: 400,
      lineHeight: "1.334rem",
    },
    body2: {
      fontSize: "0.75rem",
      letterSpacing: "0rem",
      fontWeight: 400,
      lineHeight: "1rem",
    },
    subtitle1: {
      fontSize: "0.875rem",
      fontWeight: 400,
    },
    subtitle2: {
      fontSize: "0.875rem",
      fontWeight: 400,
    },
  },
  components: {
    MuiSvgIcon: {
      styleOverrides: {
        root: ({ theme }) => ({
          color: theme.palette.text.primary,
          transition: "color 0.3s ease",
        }),
      },
    },
    MuiStack: {
      defaultProps: {
        useFlexGap: true,
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: "8px"
        },
        root: {
          elevation: 5,
          filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
          marginTop: "8px",
          padding: "16px",
        }
      }
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontWeight: 500,
        }
      }
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: 80,
          '@media (min-width:0px)': { minHeight: 80, },
          '@media (min-width:600px)': { minHeight: 80, PaddingLeft: 40, PaddingRight: 40 },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        text: ({ theme }) => ({
          padding: "10px 16px",
          borderRadius: "8px",
          color: theme.palette.text.primary, // use your custom theme color
          "&:hover": {
            color: theme.palette.primary.light,
            backgroundColor: "#262D30",
          },
          transition: "all 250ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1), border-color 250ms cubic-bezier(0.4, 0, 0.2, 1);"
        }),
      }
    },
    MuiIcon: {
      styleOverrides: {
        root: ({ theme }) => ({
          color: "#9CAEB8", // use your custom theme color
        }),
      }
    },
    MuiIconButton: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: theme.palette.background.paper,
          color: theme.palette.text.primary, // use your custom theme color
          "&:hover": {
            color: theme.palette.primary.light,
            backgroundColor: "#262D30",
            // borderRadius: 8,
          },
          transition: "all 250ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1), border-color 250ms cubic-bezier(0.4, 0, 0.2, 1);"
        }),
      }
    },
    MuiAppBar: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: theme.palette.background.default, // custom background
          color: "#1B2124", // text color
          boxShadow: "none", // remove elevation
          borderBottom: "1px solid #262D30",
          transition: "box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1);",
          zindex: 1201,
          backgroundImage: "none"
        }),
      }
    },
    // MuiCssBaseline: {
    //   styleOverrides: {
    //     ".MuiPaper-elevation9, .MuiPopover-root .MuiPaper-elevation": {
    //       boxShadow:
    //         "rgb(145 158 171 / 30%) 0px 0px 2px 0px, rgb(145 158 171 / 12%) 0px 12px 24px -4px !important",
    //     },
    //   },
    // },
    MuiTableContainer: {
      styleOverrides: {
        root: {
          borderRadius: "12px",
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: ({ theme }) => ({
          boxShadow: "none",
          borderRadius: "12px",
        }),
      },
    },
    MuiCardHeader: {
      styleOverrides: {
        root: ({ theme }) => ({
          padding: "24px",
          borderTopLeftRadius: "12px",
          borderTopRightRadius: "12px"
        })
      }
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          fontSize: "0.875rem",
          fontWeight: "600"
        }
      }
    },
    MuiTableHead: {
      styleOverrides: {
        root: ({ theme }) => ({
          background: theme.palette.background.paper,
        })
      }
    },
  },
});
export { lightTheme, darkTheme };
