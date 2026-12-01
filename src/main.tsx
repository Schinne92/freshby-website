import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/site.css';
import Home from './Home';
import { initHeader } from './header';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Home />
  </StrictMode>,
);
initHeader();
