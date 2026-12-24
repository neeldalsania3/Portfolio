import { renderToString } from 'react-dom/server';
import App from './App';
import { loadPage } from './page';
export { pages, pageHead } from './seo';
export const origin = import.meta.env.SITE_ORIGIN;

export async function render(path: string) {
  return renderToString(<App path={path}>{await loadPage(path)}</App>);
}
