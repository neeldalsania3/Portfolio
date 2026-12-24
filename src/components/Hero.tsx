import { ArrowDown, ArrowUpRight, Download, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalInfo } from '../data/portfolio';

export function Hero() {
  return (
    <section id="home" tabIndex={-1} className="blue-panel relative overflow-hidden text-white">
      <div className="hero-panel page-width grid pt-20 lg:pt-24">
        <div className="hero-copy relative z-10 flex flex-col items-center md:items-start text-center md:text-left justify-center pt-6 md:pt-0 md:pb-16">
          <h1 className="font-medium leading-[1.12]">
            <span className="block text-[clamp(2rem,9vw,4rem)] md:text-[clamp(2.5rem,5.25vw,4.75rem)]">{personalInfo.name}</span>{' '}
            <span className="block mt-3 text-[clamp(1rem,4.5vw,1.6rem)] md:text-[clamp(1.15rem,2.1vw,2rem)] font-normal tracking-normal text-blue-100">{personalInfo.title}</span>
          </h1>
          <p className="mt-5 max-w-md text-balance text-sm sm:text-base lg:text-lg leading-relaxed text-blue-50">{personalInfo.pitch}</p>
          <div className="grid grid-cols-[max-content_auto] max-w-full gap-x-2 gap-y-3 sm:gap-x-3 mt-7 lg:mt-9">
            <a href="/projects" className="hero-link bg-white text-blue-950">View projects <ArrowUpRight size={17} aria-hidden/></a>
            <a href="/contact" className="hero-link border border-white/60 hover:bg-white/10">Get in touch</a>
            <a href="/Neel_Dalsania_Resume.pdf" download className="hero-link border border-white/60 hover:bg-white/10">
              Download resume <Download size={17} aria-hidden />
            </a>
          </div>
          <div className="flex items-center gap-1 mt-3">
            <a className="hero-social" href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub size={20}/></a>
            <a className="hero-social" href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin size={20}/></a>
            <a className="hero-social" href={'mailto:' + personalInfo.email} aria-label="Email Neel"><Mail size={21}/></a>
          </div>
        </div>
        <div className="portrait relative self-end justify-self-center mt-3 md:mt-0">
          <img className="relative block w-full" width="1254" height="1254"
            src="/neel-dalsania-800.webp"
            srcSet="/neel-dalsania-480.webp 480w, /neel-dalsania-800.webp 800w, /neel-dalsania-1254.webp 1254w"
            sizes="(max-width: 767px) 88vw, (max-aspect-ratio: 9/10) 70vw, (max-width: 1279px) 52vw, 630px"
            fetchPriority="high" alt="Illustrated portrait of Neel Dalsania" />
        </div>
      </div>
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-10">
        <a className="grid place-items-center size-11 border border-white/60 bg-black/20 backdrop-blur-sm rounded-full hover:translate-y-1 transition-transform" href="/" data-section="skills" aria-label="Scroll to technical skills"><ArrowDown size={19}/></a>
      </div>
    </section>
  );
}
