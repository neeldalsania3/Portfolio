import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects, type Project } from '../data/portfolio';
import { ProjectPreview } from './ProjectPreview';

function ProjectDetails({ project }: { project: Project }) {
  const index = projects.indexOf(project);
  const previous = projects[(index + projects.length - 1) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return (
    <article>
      <header className="blue-panel text-white relative overflow-hidden rounded-xl p-6 sm:p-10">
        <p className="mb-4 text-sm">{project.category}</p>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl leading-tight">{project.title}</h1>
        <p className="max-w-3xl leading-relaxed mt-5 sm:text-lg">{project.detailedDescription}</p>
      </header>
      <div className="grid lg:grid-cols-[1fr_2fr] gap-5 mt-5 items-start">
        <aside className="project-tile overflow-hidden">
          <ProjectPreview slug={project.slug} />
          <div className="p-6 sm:p-8">
            <h2 className="text-xl font-medium mb-4">Technology stack</h2>
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map(tech => (
                <li key={tech} className="bg-blue-50 text-blue-800 dark:bg-blue-400/10 dark:text-blue-200 rounded-full text-sm px-3 py-1.5">{tech}</li>
              ))}
            </ul>
          </div>
        </aside>
        <div className="project-tile p-6 sm:p-10 space-y-8">
          {[{title: 'What I built', items: project.features}, {title: 'Engineering decisions', items: project.technicalHighlights}].map(({title,items}) => (
            <section key={title}>
              <h2 className="text-2xl font-medium mb-5">{title}</h2>
              <ul className="list-disc pl-5 marker:text-blue-600 dark:marker:text-blue-300 space-y-3 leading-relaxed text-slate-700 dark:text-slate-300">
                {items?.map(item => <li key={item} className="pl-1">{item}</li>)}
              </ul>
            </section>
          ))}
          <section className="pt-7 border-t dark:border-white/20">
            <h2 className="text-2xl font-medium mb-3">Results</h2>
            <p className="leading-relaxed text-slate-700 dark:text-slate-300">{project.impact}</p>
          </section>
        </div>
      </div>
      <nav aria-label="Project navigation" className="flex items-center justify-between gap-2 mt-8 sm:mt-10">
        <a href={'/projects/' + previous.slug} rel="prev" aria-label={'Previous project: ' + previous.title}
          className="btn-primary inline-flex items-center gap-1.5 sm:gap-3 px-2.5 min-[360px]:px-4 sm:px-6 text-xs min-[375px]:text-sm whitespace-nowrap">
          <ArrowLeft size={16} aria-hidden /> Previous project
        </a>
        <a href={'/projects/' + next.slug} rel="next" aria-label={'Next project: ' + next.title}
          className="btn-primary inline-flex items-center gap-1.5 sm:gap-3 px-2.5 min-[360px]:px-4 sm:px-6 text-xs min-[375px]:text-sm whitespace-nowrap">
          Next project <ArrowRight size={16} aria-hidden />
        </a>
      </nav>
    </article>
  );
}

function ProjectList() {
  return (
    <>
      <header className="blue-panel relative overflow-hidden rounded-xl text-white p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.12]">Selected projects</h1>
        <p className="max-w-md sm:text-lg leading-relaxed">From tracking a delivery to booking a trainer, here are three workflows I built for the web.</p>
      </header>
      <div className="grid gap-5 mt-5 lg:grid-cols-3">
        {projects.map(item => (
          <a key={item.slug} href={'/projects/' + item.slug}
            aria-label={'View details for ' + item.title}
            className="project-tile group overflow-hidden grid sm:grid-cols-[.9fr_1.1fr] lg:flex lg:flex-col transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-blue-600 focus-visible:outline-offset-4">
            <ProjectPreview slug={item.slug} />
            <div className="flex-1 flex flex-col p-6 xl:p-8">
              <h2 className="text-2xl font-medium leading-tight lg:min-h-[2.5em]">{item.title}</h2>
              <p className="mt-4 mb-6 leading-relaxed text-slate-600 dark:text-slate-300 flex-1">{item.description}</p>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.technologies.slice(0, 3).join(' / ')}</p>
              <span className="mt-5 pt-5 border-t border-dashed border-black/20 dark:border-white/20 flex items-center justify-between text-blue-700 dark:text-blue-300 font-medium">
                View details <ArrowUpRight size={20} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/>
              </span>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}

export default function Projects({ project }: { project?: Project }) {
  return (
    <section id="projects" className="editorial-panel pt-28 pb-16 sm:pt-32 lg:pb-24">
      <div className="page-width">
        {project ? <ProjectDetails project={project} /> : <ProjectList />}
      </div>
    </section>
  );
}
