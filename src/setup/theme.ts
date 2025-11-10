import { createTheme } from '@mui/material/styles'

// Dark, cosy theme using provided colors:
// #0A2E36 (deep background), #036D19 (primary green), #85BAA1 (mint), #BA9790 (warm rose)
export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#036D19',
      light: '#2E8E39', // derived
      dark: '#024812',
      contrastText: '#E6F2ED',
    },
    secondary: {
      main: '#85BAA1', // mint
      light: '#A8CCBB',
      dark: '#5C8D7A',
      contrastText: '#0A2E36',
    },
    background: {
      default: '#0A2E36',
      paper: '#0E3A43', // slightly lighter than background for surfaces
    },
    text: {
      primary: '#E6F2ED',
      secondary: 'rgba(230, 242, 237, 0.72)',
    },
    error: {
      main: '#BA9790',
      light: '#C9AAA4',
      dark: '#926F69',
      contrastText: '#0A2E36',
    },
    divider: 'rgba(133, 186, 161, 0.24)',
  },
  shape: {
    borderRadius: 14,
  },
  typography: {
    fontFamily: "'Roboto Variable', sans-serif",
    h1: {
      fontWeight: 700,
      letterSpacing: '-0.5px',
    },
    h2: {
      fontWeight: 700,
      letterSpacing: '-0.25px',
    },
    body1: {
      lineHeight: 1.6,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: theme => ({
        body: {
          backgroundColor: theme.palette.background.default,
          color: theme.palette.text.primary,
        },
        html: {
          backgroundColor: '#0A2E36',
        },
        a: {
          color: '#85BAA1',
        },
      }),
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 999,
          boxShadow: 'none',
        },
        containedPrimary: {
          boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
          ':hover': { boxShadow: '0 6px 18px rgba(0,0,0,0.5)' },
        },
        outlined: {
          borderColor: 'rgba(133,186,161,0.4)',
          ':hover': { borderColor: 'rgba(133,186,161,0.7)' },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 18,
          backgroundColor: '#0E3A43',
          border: '1px solid rgba(133,186,161,0.14)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiContainer: {
      defaultProps: {
        maxWidth: 'lg',
      },
    },
  },
})
