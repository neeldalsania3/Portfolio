import '@fontsource-variable/inter';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { loadPage } from './page';
import { applyInitialTheme } from './hooks/useTheme';

const path = location.pathname.replace(/\/$/, '');
if (!path && ['#contact', '#about', '#projects'].includes(location.hash)) {
  location.replace('/' + location.hash.slice(1));
}
applyInitialTheme();
const root = document.getElementById('root')!;
void loadPage(path).then(page => {
  const app = <StrictMode><App path={path}>{page}</App></StrictMode>;
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
});
