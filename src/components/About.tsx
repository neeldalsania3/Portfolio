import { ArrowUpRight, MapPin, Store, MessagesSquare, ShieldCheck, PanelsTopLeft } from 'lucide-react';
import { about, personalInfo } from '../data/portfolio';

const icons = { Store, MessagesSquare, ShieldCheck, PanelsTopLeft };

export function About() {
  return (
    <section id="about" className="editorial-panel pt-28 sm:pt-32 pb-16 lg:pb-24">
      <div className="page-width">
        <div className="grid lg:grid-cols-[.95fr_1.05fr] gap-5">
          <div className="blue-panel relative overflow-hidden text-white rounded-xl flex flex-col items-start p-6 sm:p-10">
            <div className="flex items-center gap-4">
              <div className="profile-photo">
                <img src="/neel-dalsania-480.webp" width="480" height="480" alt="Neel Dalsania" />
              </div>
              <h1 className="text-[clamp(1.75rem,4.5vw,3.75rem)] leading-[1.12]">About me</h1>
            </div>
            <p className="mt-6 text-xl sm:text-2xl">I&rsquo;m {personalInfo.name}, a software engineer working across frontend and backend development.</p>
            <div className="flex flex-wrap items-center justify-between w-full gap-5 mt-auto pt-12">
              <span className="inline-flex items-center gap-2"><MapPin size={18}/>{personalInfo.location}</span>
              <a href="/contact" className="inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-3 text-sm font-medium transition-transform hover:-translate-y-1">
                Get in touch <ArrowUpRight size={17}/>
              </a>
            </div>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#1b1c1f] p-6 sm:p-10 flex flex-col justify-center gap-5">
            <h2 className="text-2xl sm:text-3xl">How I work</h2>
            <p className="leading-relaxed text-slate-700 dark:text-slate-300">{about.description}</p>
            <p className="leading-relaxed text-slate-700 dark:text-slate-300">{about.extendedDescription}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-5 mt-14 sm:mt-20 mb-8">
          <h2 className="text-3xl sm:text-4xl font-medium">What I build</h2>
          <a className="inline-flex items-center gap-2 text-blue-700 dark:text-blue-300 hover:opacity-75" href="/projects">View projects <ArrowUpRight size={18}/></a>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {about.highlights.map(({title, description, icon}) => {
            const Icon = icons[icon as keyof typeof icons];
            return (
              <article key={title} className="bg-white dark:bg-[#1b1c1f] rounded-xl p-6 sm:p-8">
                <h3 className="flex items-center gap-3 text-lg sm:text-xl font-medium">
                  <Icon className="text-blue-700 dark:text-blue-300 shrink-0" aria-hidden/>{title}
                </h3>
                <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">{description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
