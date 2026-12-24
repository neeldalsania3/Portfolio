import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useInView } from 'framer-motion';
import { Database, Terminal } from 'lucide-react';
import {
  SiNextdotjs, SiVuedotjs, SiTypescript, SiTailwindcss, SiReact,
  SiNodedotjs, SiExpress, SiSocketdotio, SiJavascript,
  SiMongodb, SiGit, SiGithubcopilot, SiClaudecode, SiCursor,
} from 'react-icons/si';

const groups = [
  { title: 'Web', items: [
    ['Next.js', SiNextdotjs],
    ['React.js', SiReact], ['TypeScript', SiTypescript],
    ['JavaScript', SiJavascript], ['Tailwind CSS', SiTailwindcss], ['Vue.js', SiVuedotjs],
  ] },
  { title: 'APIs & data', items: [
    ['Node.js', SiNodedotjs], ['Express', SiExpress], ['Socket.IO', SiSocketdotio],
    ['MongoDB', SiMongodb], ['SQL', Database],
  ] },
  { title: 'Tools', items: [
    ['Git', SiGit],
    ['Claude Code', SiClaudecode], ['Codex', Terminal],
    ['Copilot', SiGithubcopilot], ['Cursor', SiCursor],
  ] },
] as const;

export function Skills() {
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { amount: 0.4 });
  const [current, setCurrent] = useState(0);
  const [keyboardFocus, setKeyboardFocus] = useState(false);

  useEffect(() => {
    if (!inView || keyboardFocus) return;
    const timer = window.setTimeout(() => setCurrent((current + 1) % groups.length), 5000);
    return () => window.clearTimeout(timer);
  }, [current, inView, keyboardFocus]);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = groups.length;
    const next = {
      ArrowRight: (index + 1) % count,
      ArrowLeft: (index + count - 1) % count,
      Home: 0,
      End: count - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setCurrent(next);
    document.getElementById('skill-tab-' + next)?.focus();
  }

  return (
    <section ref={section} id="skills" tabIndex={-1} className="editorial-panel section-pad"
      onFocus={event => setKeyboardFocus(event.target !== event.currentTarget && event.target.matches(':focus-visible'))}
      onBlur={() => setKeyboardFocus(false)}>
      <div className="page-width">
        <div className="flex flex-wrap items-center justify-between gap-6 mb-8 sm:mb-12">
          <h2 className="section-title mb-0">Technical skills</h2>
          <div role="tablist" aria-label="Technology categories" className="flex p-1 bg-white dark:bg-zinc-800 border dark:border-white/10 rounded-full">
            {groups.map(({ title }, index) => (
              <button key={title} role="tab" id={'skill-tab-' + index}
                aria-selected={current === index} aria-controls={'skill-panel-' + index}
                tabIndex={current === index ? 0 : -1}
                onClick={() => setCurrent(index)} onKeyDown={event => navigate(event, index)}
                className="px-3 min-[360px]:px-4 sm:px-6 py-2.5 text-sm font-medium rounded-full transition-colors hover:bg-slate-100 dark:hover:bg-zinc-700 aria-selected:!bg-[#2229da] aria-selected:text-white">
                {title}
              </button>
            ))}
          </div>
        </div>
        {groups.map(({ title, items }, index) => (
          <div key={title} role="tabpanel" tabIndex={0} id={'skill-panel-' + index}
            aria-labelledby={'skill-tab-' + index} hidden={current !== index}
            className="border-t border-black/15 dark:border-white/15 pt-8 sm:pt-12">
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:justify-between gap-y-6 gap-x-3">
              {items.map(([label, Icon]) => (
                <li key={label} className="flex items-center gap-2 sm:gap-3 text-sm xl:text-lg">
                  <Icon className="size-5 sm:size-7 shrink-0 text-[#2229da] dark:text-[#97adff]" aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
