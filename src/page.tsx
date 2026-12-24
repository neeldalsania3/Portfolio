import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { projects } from './data/portfolio';

export async function loadPage(path: string) {
  if (path === '/about') return <About />;
  if (path === '/contact') {
    const { Contact } = await import('./components/Contact');
    return <Contact />;
  }
  if (path === '/projects' || path.startsWith('/projects/')) {
    const { default: Projects } = await import('./components/Projects');
    const project = projects.find(item => path === '/projects/' + item.slug);
    return <Projects project={project} />;
  }
  return <><Hero /><Skills /><Experience /><Education /></>;
}
