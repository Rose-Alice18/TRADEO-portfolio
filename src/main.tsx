import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// A picture that fails on a weak connection is tried again, a little later each time
addEventListener('error', e => {
  const img = e.target;
  if (!(img instanceof HTMLImageElement)) return;
  const tries = Number(img.dataset.tries ?? 0);
  if (tries >= 4) return;
  img.dataset.tries = String(tries + 1);
  const src = img.src;
  setTimeout(() => { if (img.isConnected && img.src === src) img.src = src; }, 1000 * 2 ** tries);
}, true);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Development only: scroll-pinned sections don't survive live patching, so reload fully
(import.meta as any).hot?.on('vite:afterUpdate', (e: { updates: { type: string }[] }) => {
  if (e.updates.some(u => u.type === 'js-update')) window.location.reload();
});
