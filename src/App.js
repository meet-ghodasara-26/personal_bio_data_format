import React, { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import AppRoutes from './routes/AppRoutes';
import { useLanguage } from './hooks/useLanguage';

const muiTheme = createTheme({
  palette: {
    primary:    { main: '#E8831A' },
    secondary:  { main: '#1A5C5A' },
    background: { default: '#FBF8F2' },
  },
  typography: { fontFamily: '"Inter", sans-serif' },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 100, textTransform: 'none', fontWeight: 600 } } },
    MuiChip:   { styleOverrides: { root: { borderRadius: 100 } } },
  },
});

const AppInner = () => {
  const { isGujarati } = useLanguage();
  useEffect(() => {
    document.body.classList.toggle('gujarati-mode', isGujarati);
  }, [isGujarati]);

  useEffect(() => {
    document.title = 'Arjun Patel – Marriage Biodata';
    const setMeta = (name, content, prop = false) => {
      const attr = prop ? 'property' : 'name';
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr, name); document.head.appendChild(el); }
      el.content = content;
    };
    setMeta('description', 'Marriage Biodata of Arjun Patel – Software Engineer from Surat, Gujarat.');
    setMeta('og:title', 'Arjun Patel – Marriage Biodata', true);
    setMeta('og:description', 'View complete marriage biodata of Arjun Patel', true);
    setMeta('og:type', 'website', true);
    setMeta('og:url', window.location.href, true);
  }, []);

  return <AppRoutes />;
};

const App = () => (
  <BrowserRouter>
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <AppInner />
    </ThemeProvider>
  </BrowserRouter>
);

export default App;
