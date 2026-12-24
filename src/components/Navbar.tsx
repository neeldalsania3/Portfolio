import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useActiveSection } from '../hooks/useActiveSection';


const navLinks = [
  { name: 'Home', href: 'home' },
  { name: 'About Me', href: 'about' },
  { name: 'Skills', href: 'skills' },
  { name: 'Experience', href: 'experience' },
  { name: 'Projects', href: 'projects' },
  { name: 'Education', href: 'education' },
  { name: 'Contact', href: 'contact' },
];

export function Navbar({ path }: { path: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(path.split('/')[1]);
  const dark = theme === 'dark';
  const ThemeIcon = dark ? Moon : Sun;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    const closeMenu = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', closeMenu);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', closeMenu);
    };
  }, []);

  const destination = (id: string) => ['contact', 'about', 'projects'].includes(id)
    ? { href: '/' + id }
    : { href: '/', 'data-section': id };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? 'py-2' : 'py-4'
        }`}
      >
        <div className="page-width">
          <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between gap-4">
            <a href="/" aria-label="Neel Dalsania home" className="transition-transform hover:-translate-y-0.5">
              <img src="/favicon.svg" width="48" height="48" alt="" />
            </a>

            {/* Desktop Navigation - Center glass card */}
            <div className="hidden lg:flex glass-card bg-white/95 dark:bg-slate-900/95 px-2 py-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  aria-current={activeSection === link.href ? "location" : undefined} {...destination(link.href)}
                  className={`px-3 xl:px-4 py-2 rounded-full text-sm font-medium transition-colors relative whitespace-nowrap ${
                    activeSection === link.href
                      ? 'text-blue-700 dark:text-blue-300'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {link.name}
                  {activeSection === link.href && (
                    <motion.div
                      layoutId="activeSection"
                      className="absolute inset-0 bg-blue-600/10 dark:bg-blue-400/15 rounded-full -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              ))}
            </div>

            {/* Theme Toggle - Separate glass card */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                className="glass-card bg-white/95 dark:bg-slate-900/95 grid size-11 place-items-center rounded-full text-slate-700 dark:text-blue-200 hover:text-blue-700 dark:hover:text-white transition-colors focus-visible:outline-blue-500 focus-visible:outline-offset-4"
                aria-label="Dark mode"
                aria-pressed={dark}
                title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                <ThemeIcon size={20} strokeWidth={1.8} aria-hidden="true" />
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden glass-card bg-white/95 dark:bg-slate-900/95 grid size-11 place-items-center rounded-full transition-colors hover:text-blue-600 dark:hover:text-blue-300"
                aria-label="Toggle menu" aria-expanded={isOpen}
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu - Full screen overlay with proper visibility */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              className="absolute top-16 sm:top-20 right-2 sm:right-4 w-56 sm:w-64 max-h-[calc(100dvh-6rem)] overflow-y-auto bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-4 sm:p-6"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ type: 'spring', damping: 25 }}
            >
              <div className="flex flex-col gap-2">
                <button className="ml-auto p-2 rounded-full hover:bg-blue-500/10" aria-label="Close menu" onClick={() => setIsOpen(false)}><X size={20}/></button>
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.href}
                    aria-current={activeSection === link.href ? "location" : undefined} {...destination(link.href)} onClick={() => setIsOpen(false)}
                    className={`px-4 py-3 rounded-lg text-left font-medium transition-colors ${
                      activeSection === link.href
                        ? 'bg-blue-600/10 dark:bg-blue-400/15 text-blue-700 dark:text-blue-300'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
