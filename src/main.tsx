import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Development only: scroll-pinned sections don't survive live patching, so reload fully
(import.meta as any).hot?.on('vite:afterUpdate', (e: { updates: { type: string }[] }) => {
  if (e.updates.some(u => u.type === 'js-update')) window.location.reload();
});
