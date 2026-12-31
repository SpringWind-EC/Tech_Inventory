import { createTheme } from '@mui/material'

const theme = createTheme({
  palette: {
    mode: 'light',

    primary: {
      main: '#bbb4ff',
    },

    secondary: {
      main: '#c5fffc',
    },

    background: {
      default: '#e4fcff',
      paper: '#e4fdfa',
    },

    text: {
      primary: '#1e293b',
      secondary: '#64748b',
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
