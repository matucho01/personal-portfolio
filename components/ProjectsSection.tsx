import Image from 'next/image'
import { BsGithub, BsArrowUpRight } from 'react-icons/bs'

const projects = [
  {
    index: '01',
    name: 'Instagram Follower Insights',
    label: 'Privacy-first analytics',
    description: 'A local-first analytics suite that turns Instagram exports into useful comparisons without sending personal data to a server.',
    image: '/instagram-insights.png',
    github: 'https://github.com/matucho01/instagram-follower-insights',
    link: 'https://instagram-follower-insights.vercel.app/',
    outcome: 'Encrypted on-device sessions, background parsing, and snapshot comparisons in one focused workflow.',
    tech: ['Next.js 15', 'TypeScript', 'Web Workers', 'IndexedDB', 'Vitest'],
  },
  {
    index: '02',
    name: 'Open Attestation Verification',
    label: 'Credential verification',
    description: 'A responsive dashboard for CSIRT teams to validate Open Attestation documents and understand authenticity at a glance.',
    image: '/oa-verification-menu.png',
    github: 'https://github.com/matucho01/oa-verification',
    link: 'https://github.com/matucho01/oa-verification',
    outcome: 'A direct verification flow that translates a technical validation process into clear feedback.',
    tech: ['Next.js', 'JavaScript', 'Tailwind CSS'],
  },
  {
    index: '03',
    name: 'Game Gather',
    label: 'Community product',
    description: 'A mobile-first community experience for discovering gaming parties, managing profiles, and coordinating play sessions.',
    image: '/gamegather-menu.png',
    github: 'https://github.com/matucho01/game-gather-client',
    link: 'https://github.com/matucho01/game-gather-client',
    outcome: 'Protected routes, reusable interface patterns, and responsive discovery flows for multiple game communities.',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
  },
]

export default function ProjectsSection() {
  return (
    <section id="work" className="page-shell py-24 sm:py-32">
      <div className="max-w-3xl"><p className="eyebrow">Selected work</p><h2 className="display-text mt-5 text-5xl leading-[1.02] sm:text-7xl">Products built around real constraints.</h2></div>
      <div className="mt-16 space-y-24 sm:mt-20 sm:space-y-32">
        {projects.map((project, index) => (
          <article key={project.name} className="grid items-center gap-9 lg:grid-cols-2 lg:gap-16">
            <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`} className={`group relative overflow-hidden rounded-[2rem] bg-[var(--surface)] p-3 ${index % 2 ? 'lg:order-2' : ''}`}>
              <div className="absolute inset-x-8 top-0 h-px flow-line" aria-hidden="true" />
              <Image src={project.image} alt={`${project.name} interface`} width={1200} height={800} className="aspect-[4/3] w-full rounded-[1.4rem] object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]" />
            </a>
            <div>
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-[var(--accent)]"><span>{project.index}</span><span className="h-px w-8 bg-[var(--accent)]" /><span>{project.label}</span></div>
              <h3 className="display-text mt-5 text-4xl leading-tight sm:text-5xl">{project.name}</h3>
              <p className="mt-5 text-lg leading-8 text-[var(--muted)]">{project.description}</p>
              <div className="mt-6 border-l-2 border-[var(--accent)] pl-5"><p className="text-sm font-semibold uppercase tracking-wider">What it delivers</p><p className="mt-2 leading-7 text-[var(--muted)]">{project.outcome}</p></div>
              <div className="mt-6 flex flex-wrap gap-2">{project.tech.map((item) => <span key={item} className="rounded-full bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-strong)]">{item}</span>)}</div>
              <div className="mt-8 flex gap-3">
                <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[var(--foreground)] px-5 py-2.5 text-sm font-semibold text-[var(--background)]">Open project <BsArrowUpRight /></a>
                <a href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.name} source code on GitHub`} className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] hover:bg-[var(--surface)]"><BsGithub /></a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
