'use client';
import createCache from '@emotion/cache';
import { useServerInsertedHTML } from 'next/navigation';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#e11d48' }, // кинематографический красный
  },
});

export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
  const cache = createCache({ key: 'mui', prepend: true });

  useServerInsertedHTML(() => {
    return (
      <style
        data-emotion={`${cache.key} ${Object.keys(cache.inserted).join(' ')}`}
        dangerouslySetInnerHTML={{
          __html: Object.values(cache.inserted).join(' '),
        }}
      />
    );
  });

  return (
    <ThemeProvider theme={theme} options={{ key: 'mui' }}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}