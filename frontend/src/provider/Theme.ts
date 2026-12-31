import { createTheme } from '@mui/material'

const theme = createTheme({
  palette: {
    mode: 'light',

    primary: {
      main: '#d490e0',
    },

    secondary: {
      main: '#a6f3aa',
    },

    background: {
      default: '#faf6ff',
      paper: '#b2c5ad',
    },

    text: {
      primary: '#1f2530',
      secondary: '#64748b',
    },
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '@keyframes pastelDrift': {
          from: { transform: 'translate(-4%, -4%)' },
          to: { transform: 'translate(4%, 4%)' },
        },
        'body::before': {
          content: '""',
          position: 'fixed',
          inset: '-6%',
          zIndex: -1,
          pointerEvents: 'none',
          backgroundImage: `
            radial-gradient(ellipse 46% 55% at 50% 42%, #ffffffda, transparent 100%),
            radial-gradient(ellipse 54% 64% at 8% 12%, #ffcde6, transparent 100%),
            radial-gradient(ellipse 56% 68% at 95% 82%, #baf6d8, transparent 100%),
            radial-gradient(ellipse 55% 60% at 24% 98%, #d8c6ff, transparent 100%),
            linear-gradient(125deg, #fff3f8 12%, #e5d9ff 56%, #edfff4 90%)
          `,
          '@media (prefers-reduced-motion: no-preference)': {
            animation: 'pastelDrift 18s ease-in-out infinite alternate',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'transparent',
          backgroundImage:
            'linear-gradient(105deg, #fff2f9cc, #f2ebffcc 52%, #e6fff2cc)',
        },
      },
    },
  },

  typography: {
    fontFamily: 'system-ui, "Segoe UI", Roboto, sans-serif',

    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 8,
  },
})

export default theme
