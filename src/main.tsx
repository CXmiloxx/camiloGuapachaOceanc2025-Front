import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import Questions from './components/Questions';
import { ThemeProvider } from './context/ThemeContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <Questions />
    </ThemeProvider>
  </StrictMode>,
);
