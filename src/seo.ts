import { personalInfo, projects } from './data/portfolio.ts';

export const pages = [
  { path: '', title: personalInfo.name + ' | ' + personalInfo.title,
    description: 'Neel Dalsania is a full-stack software engineer in Ahmedabad, India. Explore his React, Next.js and Node.js projects, technical skills and work experience.' },
  { path: '/about', title: 'About Neel Dalsania | Software Engineer in Ahmedabad',
    description: 'Meet Neel Dalsania and see how he builds web applications for restaurant teams, online stores and fitness trainers, from dashboards to backend APIs.' },
  { path: '/projects', title: 'Full-Stack Development Projects | Neel Dalsania',
    description: 'Explore three projects by Neel Dalsania covering food delivery, fitness consultations and e-commerce, with implementation details and technology choices.' },
  { path: '/contact', title: 'Contact Neel Dalsania | Full-Stack Software Engineer',
    description: 'Contact Neel Dalsania in Ahmedabad, India, about a software engineering role, freelance web project or collaboration. Find his email, GitHub and LinkedIn.' },
  ...projects.map(project => ({
    path: '/projects/' + project.slug,
    title: project.title + ' | Neel Dalsania',
    description: project.description + ' Built with ' + project.technologies.slice(0, 3).join(', ') + '.',
  })),
];

const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

export function pageHead(path: string, origin: string) {
  const page = pages.find(item => item.path === path);
  if (!page) return '<title>Page not found</title><meta name="robots" content="noindex">';
  const url = origin + (path || '/');
  const image = origin + '/neel-dalsania.png';
  const title = escape(page.title);
  const description = escape(page.description);
  const profile = {
    '@type': 'Person', '@id': origin + '/#neel', name: personalInfo.name,
    url: origin + '/', jobTitle: personalInfo.title, image,
    sameAs: [personalInfo.github, personalInfo.linkedin],
  };
  const schema = {
    '@context': 'https://schema.org',
    '@type': path === '/about' ? 'ProfilePage' : path === '/contact' ? 'ContactPage' :
      path === '/projects' ? 'CollectionPage' : 'WebPage',
    url, name: page.title, description: page.description,
    ...(path.startsWith('/projects/') ? { mainEntity: {
      '@type': 'CreativeWork', name: page.title.split(' | ')[0], author: profile, url,
    }} : { mainEntity: profile }),
  };
  return [
    '<title>' + title + '</title>',
    '<meta name="description" content="' + description + '">',
    '<link rel="canonical" href="' + url + '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Neel Dalsania">',
    '<meta property="og:title" content="' + title + '">',
    '<meta property="og:description" content="' + description + '">',
    ...(origin ? ['<meta property="og:url" content="' + url + '">'] : []),
    '<meta property="og:image" content="' + image + '">',
    '<meta property="og:image:alt" content="Illustrated portrait of Neel Dalsania">',
    '<meta name="twitter:card" content="summary">',
    '<meta name="twitter:title" content="' + title + '">',
    '<meta name="twitter:description" content="' + description + '">',
    '<meta name="twitter:image" content="' + image + '">',
    '<script type="application/ld+json">' + JSON.stringify(schema).replaceAll('<', '\\u003c') + '</script>',
  ].join('\n    ');
}
