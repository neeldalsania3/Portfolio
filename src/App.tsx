import { useLayoutEffect, type MouseEvent, type ReactNode } from 'react';
import { BackToTop } from './components/BackToTop';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

const pendingSection = 'portfolio:section';

function scrollToSection(id: string, behavior: ScrollBehavior) {
  const section = document.getElementById(id);
  if (!section?.matches('main section')) return;
  section.focus({ preventScroll: true });
  section.scrollIntoView({ behavior });
}

export default function App({ path, children }: { path: string; children: ReactNode }) {
  useLayoutEffect(() => {
    if (path) return;
    let id = location.hash.slice(1);
    try {
      id ||= sessionStorage.getItem(pendingSection) ?? '';
      sessionStorage.removeItem(pendingSection);
    } catch { /* Storage may be disabled. */ }
    if (!id) return;
    scrollToSection(id, 'instant');
    if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
  }, [path]);

  function handleNavigation(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href="/"]');
    if (!link) return;
    const id = link.dataset.section ?? 'home';
    if (!path) {
      event.preventDefault();
      scrollToSection(id, 'auto');
    } else if (id !== 'home') {
      // Pass the destination to the homepage for this tab only.
      try {
        sessionStorage.setItem(pendingSection, id);
      } catch {
        event.preventDefault();
        location.assign('/#' + id);
      }
    }
  }

  return (
    <div className="relative min-h-screen custom-scrollbar overflow-x-hidden" onClick={handleNavigation}>
      <Navbar path={path} />
      <main>{children}</main>
      <Footer isContact={path === '/contact'} />
      <BackToTop />
    </div>
  );
}
