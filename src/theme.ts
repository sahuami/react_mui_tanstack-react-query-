import { createTheme } from '@mui/material/styles';

/**
 * 🎨 MUI Styling Methods Explained:
 * 
 * 1. Global Theme (Theme Customization): Use createTheme to define global colors, 
 *    typography, and component defaults. (Used below)
 * 2. `sx` Prop: For quick, one-off styles directly on components. 
 *    Supports theme-aware values (e.g., 'primary.main').
 * 3. Styled Components: Use `styled('div')(({ theme }) => ({ ... }))` 
 *    for reusable styled versions of components.
 * 4. Slot Overrides: Targeting specific parts of a component in the theme 
 *    (e.g., MuiButton-root).
 */

const theme = createTheme({
 palette: {
  mode: 'light',
  primary: {
   main: '#6366f1', // Indigo
   light: '#818cf8',
   dark: '#4f46e5',
  },
  secondary: {
   main: '#ec4899', // Pink
  },
  background: {
   default: '#f8fafc',
   paper: '#ffffff',
  },
  text: {
   primary: '#1e293b',
   secondary: '#64748b',
  },
 },
 shape: {
  borderRadius: 12,
 },
 typography: {
  fontFamily: '"Outfit", "Inter", "Roboto", sans-serif',
  h3: {
   fontWeight: 800,
   letterSpacing: '-0.02em',
  },
  h5: {
   fontWeight: 700,
  },
  button: {
   textTransform: 'none',
   fontWeight: 600,
  },
 },
 components: {
  MuiButton: {
   styleOverrides: {
    root: {
     padding: '10px 24px',
     boxShadow: 'none',
     '&:hover': {
      boxShadow: '0 4px 12px rgba(99, 102, 241, 0.2)',
     },
    },
   },
  },
  MuiPaper: {
   styleOverrides: {
    root: {
     boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
    },
   },
  },
 },
});

export default theme;
