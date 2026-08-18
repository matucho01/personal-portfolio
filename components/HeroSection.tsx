import Image from 'next/image'
import { HiArrowUpRight } from 'react-icons/hi2'
import { AiOutlineGithub, AiOutlineLinkedin } from 'react-icons/ai'

const signals = [
  ['01', 'Cloud architecture', 'Reliable AWS foundations and infrastructure automation.'],
  ['02', 'Data systems', 'ETL pipelines and analytical models built for real decisions.'],
  ['03', 'Digital products', 'Full-stack experiences that make complex workflows feel clear.'],
]

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden pt-16">
      <div className="data-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="page-shell relative grid min-h-[calc(100svh-4rem)] items-center gap-12 py-20 lg:grid-cols-[1.35fr_.65fr] lg:py-24">
        <div className="reveal max-w-4xl">
          <p className="eyebrow mb-7">Software Engineer · Cloud &amp; Data</p>
          <h1 className="display-text text-[clamp(3.25rem,8vw,7.3rem)] font-normal leading-[0.91]">
            I turn complex systems into{' '}
            <span className="text-[var(--accent)]">clear decisions.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
            I design cloud data systems, analytics platforms, and useful digital products—bringing engineering rigor and product thinking to every layer.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#work" className="inline-flex items-center gap-2 rounded-full bg-[var(--foreground)] px-6 py-3 text-sm font-semibold text-[var(--background)] transition-transform hover:-translate-y-0.5">
              View selected work <HiArrowUpRight size={18} />
            </a>
            <a href="mailto:pcristopher593@hotmail.com" className="rounded-full border border-[var(--line)] px-6 py-3 text-sm font-semibold transition-colors hover:bg-[var(--surface)]">
              Start a conversation
            </a>
          </div>
          <div className="mt-8 flex items-center gap-5 text-sm text-[var(--muted)]">
            <span>Quito, Ecuador</span>
            <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
            <a href="https://github.com/matucho01" target="_blank" rel="noreferrer" aria-label="Mateo Pérez on GitHub" className="hover:text-[var(--foreground)]"><AiOutlineGithub size={22} /></a>
            <a href="https://linkedin.com/in/mateoperez593" target="_blank" rel="noreferrer" aria-label="Mateo Pérez on LinkedIn" className="hover:text-[var(--foreground)]"><AiOutlineLinkedin size={22} /></a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:mx-0 lg:justify-self-end">
          <div className="absolute -inset-5 rotate-3 rounded-[2.5rem] border border-[var(--line)]" />
          <div className="relative overflow-hidden rounded-[2rem] bg-[var(--surface)] p-3">
            <Image src="/headshot.jpg" alt="Mateo Pérez" width={650} height={760} priority className="aspect-[4/5] w-full rounded-[1.4rem] object-cover object-top grayscale-[20%]" />
            <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/20 bg-black/55 p-4 text-white backdrop-blur-md">
              <p className="text-xs uppercase tracking-[0.16em] text-white/65">Currently</p>
              <p className="mt-1 font-semibold">Innovation Engineer at Xkale</p>
            </div>
          </div>
        </div>
      </div>

      <div className="page-shell relative grid border-y border-[var(--line)] md:grid-cols-3">
        {signals.map(([index, title, copy], itemIndex) => (
          <div key={title} className={`py-7 md:px-7 ${itemIndex > 0 ? 'border-t border-[var(--line)] md:border-l md:border-t-0' : ''}`}>
            <div className="flex items-start gap-4">
              <span className="font-mono text-xs text-[var(--accent)]">{index}</span>
              <div><h2 className="font-semibold">{title}</h2><p className="mt-2 text-sm leading-6 text-[var(--muted)]">{copy}</p></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
