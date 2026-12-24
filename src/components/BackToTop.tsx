import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { scrollToTop } from '../lib/utils';

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 160);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return visible ? (
    <button onClick={scrollToTop} aria-label="Back to top"
      className="fixed z-40 right-3 sm:right-6 bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-6 grid place-items-center size-11 rounded-full bg-blue-700 text-white border-2 border-white shadow-lg transition hover:bg-blue-800 hover:-translate-y-1 focus-visible:outline-offset-4">
      <ArrowUp size={19} aria-hidden />
    </button>
  ) : null;
}
