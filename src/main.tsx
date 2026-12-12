import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App, { type HtmlPageKind } from './App.tsx';

function mountApp() {
  const rootEl = document.getElementById('root');
  if (!rootEl) return;
  const rawPage = rootEl.getAttribute('data-page');
  const validPages: HtmlPageKind[] = ['login', 'home', 'materi', 'latihan', 'analisis', 'profil'];
  const initialPage: HtmlPageKind = validPages.includes(rawPage as HtmlPageKind)
    ? (rawPage as HtmlPageKind)
    : 'login';

  createRoot(rootEl).render(
    <StrictMode>
      <App initialPage={initialPage} />
    </StrictMode>
  );
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountApp);
} else {
  mountApp();
}
