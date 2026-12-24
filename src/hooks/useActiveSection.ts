import { useEffect, useState } from 'react';

export function useActiveSection(page: string) {
  const [activeSection, setActiveSection] = useState(page || 'home');

  useEffect(() => {
    if (page) return;
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const update = () => {
      const marker = Math.min(window.innerHeight * 0.3, 200);
      const current = sections.filter(section => section.getBoundingClientRect().top <= marker).at(-1);
      setActiveSection(current?.id ?? 'home');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [page]);

  return activeSection;
}
