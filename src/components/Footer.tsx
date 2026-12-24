import { ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export function Footer({ isContact }: { isContact: boolean }) {
  return (
    <footer className="site-footer relative text-white">
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 pt-14 lg:pt-20">
        <a href={isContact ? "/" : "/contact"} className="footer-heading flex items-center justify-between gap-6 pb-8 border-b border-dashed border-white/40">
          <h2 className="text-[clamp(2.5rem,6.5vw,6rem)] leading-[1.14] font-normal">
            {isContact ? personalInfo.name : 'Let’s work together'}
          </h2>
          <ArrowUpRight className="hidden sm:block size-16 lg:size-24" strokeWidth={1.15} aria-hidden />
        </a>
        <div className="grid grid-cols-2 md:grid-cols-[1fr_1fr_1fr_2fr] gap-8 pt-8 pb-12 lg:pb-16">
          <div className="space-y-3">
            <a href="/" className="block">Home</a>
            <a href="/about" className="block">About Me</a>
            <a href="/" data-section="skills" className="block">Skills</a>
          </div>
          <div className="space-y-3">
            <a href="/" data-section="experience" className="block">Experience</a>
            <a href="/projects" className="block">Projects</a>
            <a href="/" data-section="education" className="block">Education</a>
          </div>
          <div className="flex gap-5 md:flex-col md:gap-3 col-span-2 md:col-span-1">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight className="inline" size={15}/></a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight className="inline" size={15}/></a>
          </div>
          <div className="col-span-2 md:col-span-1">
            <p className="max-w-sm leading-relaxed">{isContact ? 'Explore my work in e-commerce, customer engagement and real-time messaging.' : 'Have a project in mind or a role to discuss? Tell me what you’re building.'}</p>
            <a href={isContact ? '/projects' : '/contact'} className="mt-5 inline-flex items-center gap-3 bg-white text-black rounded-full px-5 py-3 text-sm font-medium transition-transform hover:-translate-y-1">
              {isContact ? 'View projects' : 'Get in touch'} <ArrowUpRight size={17}/>
            </a>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 border-t border-white/25 py-6 pr-12 text-sm">
          <a href="/" aria-label="Neel Dalsania home"><img src="/favicon.svg" width="34" height="34" alt="" /></a>
          <span>&copy; {new Date().getFullYear()} {personalInfo.name}</span>
          <span className="ml-auto hidden sm:block">{personalInfo.location}</span>
        </div>
      </div>
    </footer>
  );
}
