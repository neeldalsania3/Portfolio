import { GraduationCap, School, BookOpen } from 'lucide-react';
import { education } from '../data/portfolio';

const icons = [GraduationCap, School, BookOpen];

export function Education() {
  return (
    <section id="education" tabIndex={-1} className="section-pad">
      <div className="page-width">
        <h2 className="section-title">Education</h2>
        <ol>
          {education.map(({ institution, duration, field, degree, score }, index) => {
            const Icon = icons[index] ?? BookOpen;
            return (
              <li key={institution} className="grid grid-cols-[auto_1fr] md:grid-cols-[minmax(11rem,1fr)_2.5fr_9rem] gap-x-4 sm:gap-x-7 gap-y-3 items-center py-7 sm:py-9 border-t border-black/15 dark:border-white/15">
                <div className="flex items-center gap-4 col-span-2 md:col-span-1 text-sm sm:text-base tabular-nums text-slate-600 dark:text-slate-300">
                  <span className="grid place-items-center size-10 sm:size-12 rounded-full bg-blue-600 text-white shrink-0">
                    <Icon size={22} aria-hidden />
                  </span>
                  {duration.replace(' - ', ' \u2013 ')}
                </div>
                <div className="col-span-2 md:col-span-1">
                  <h3 className="text-xl sm:text-2xl font-medium">{degree}{field && ' in ' + field}</h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-400">{institution}</p>
                </div>
                <p className="col-span-2 md:col-span-1 md:text-right tabular-nums font-medium text-lg sm:text-xl text-blue-700 dark:text-[#97adff]">{score}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
