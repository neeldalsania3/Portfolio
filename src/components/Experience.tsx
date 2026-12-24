import { ArrowUpRight } from 'lucide-react';
import { experience } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" tabIndex={-1} className="section-pad pb-0">
      <div className="page-width">
        <h2 className="section-title">Work experience</h2>
        {experience.map(({ company, position, duration, technologies, responsibilities }) => (
          <article key={company} className="grid lg:grid-cols-[.85fr_1.35fr] gap-7 lg:gap-14">
            <div className="blue-panel relative overflow-hidden rounded-xl text-white p-6 sm:p-9 flex flex-col items-start justify-between gap-6 sm:gap-7">
              <p className="text-sm">{duration.replace(' - ', ' \u2013 ')}</p>
              <div>
                <h3 className="text-2xl sm:text-3xl font-medium">{position}</h3>
                <p className="mt-2 text-lg">{company}</p>
              </div>
              <ul aria-label="Technologies used" className="flex flex-wrap gap-2">
                {technologies.map(technology => (
                  <li key={technology} className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-sm">
                    {technology}
                  </li>
                ))}
              </ul>
              <a href="/projects" className="inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-3 text-sm font-medium hover:-translate-y-1 transition-transform">
                View projects <ArrowUpRight size={17} />
              </a>
            </div>
            <ul className="divide-y divide-slate-200 dark:divide-white/15 flex flex-col justify-center">
              {responsibilities.map((item) => (
                <li key={item} className="flex gap-4 py-5 text-slate-700 dark:text-slate-300 leading-relaxed">
                  <span className="size-2 rounded-full shrink-0 bg-blue-600 dark:bg-blue-300 mt-2" />{item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
