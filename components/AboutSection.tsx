const expertise = [
  {
    title: 'Cloud & infrastructure',
    copy: 'Designing AWS architectures, automating operational work, and treating infrastructure as repeatable systems.',
    tools: ['AWS', 'Infrastructure as Code', 'Linux', 'Azure', 'Google Cloud'],
  },
  {
    title: 'Data & analytics',
    copy: 'Building near-real-time ETL pipelines, analytical models, and self-service dashboards that make data useful.',
    tools: ['Python', 'SQL', 'Amazon QuickSight', 'Data modeling', 'ETL'],
  },
  {
    title: 'Product engineering',
    copy: 'Developing thoughtful web experiences from backend foundations to accessible, responsive interfaces.',
    tools: ['TypeScript', 'Next.js', 'React', 'Node.js', 'MySQL'],
  },
]

const experience = [
  {
    period: '2024 — Present',
    role: 'Innovation Engineer',
    company: 'Xkale',
    description: 'Designing cloud data systems for contact-center operations, from ingestion and infrastructure to models, dashboards, and product interfaces.',
  },
  {
    period: '2023 — 2024',
    role: 'Systems Engineer Trainee',
    company: 'Xkale',
    description: 'Created Amazon QuickSight reporting experiences and contributed to robust Node.js backend development.',
  },
  {
    period: '2019 — 2024',
    role: 'Software Engineering',
    company: 'Escuela Politécnica Nacional',
    description: 'Built the engineering foundation behind my work while leading student initiatives and digital inclusion programs.',
  },
]

const certifications = [
  ['AWS Certified Solutions Architect – Associate', 'Amazon Web Services · 2025'],
  ['Cloud Architecture with AWS', 'Simplilearn · 2025'],
  ['Business Intelligence Foundation', 'CertiProf · 2024'],
  ['Cloud Certified Partner', 'Genesys · 2024'],
]

export default function AboutSection() {
  return (
    <>
      <section id="expertise" className="page-shell py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <p className="eyebrow">Expertise</p>
            <h2 className="display-text mt-5 text-4xl leading-tight sm:text-5xl">Across the full path from raw data to human insight.</h2>
          </div>
          <div className="section-rule">
            {expertise.map((item, index) => (
              <article key={item.title} className="grid gap-5 border-b border-[var(--line)] py-8 sm:grid-cols-[3rem_1fr]">
                <span className="font-mono text-xs text-[var(--accent)]">0{index + 1}</span>
                <div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 max-w-2xl leading-7 text-[var(--muted)]">{item.copy}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tools.map((tool) => <span key={tool} className="rounded-full border border-[var(--line)] px-3 py-1.5 text-xs font-medium text-[var(--muted)]">{tool}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="bg-[var(--surface)] py-24 sm:py-32">
        <div className="page-shell">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div><p className="eyebrow">Experience</p><h2 className="display-text mt-5 text-5xl sm:text-6xl">Building with context.</h2></div>
            <p className="max-w-md leading-7 text-[var(--muted)]">Engineering is most valuable when it understands the people, operations, and decisions around the technology.</p>
          </div>
          <div className="mt-14 section-rule">
            {experience.map((item) => (
              <article key={item.role} className="grid gap-3 border-b border-[var(--line)] py-8 md:grid-cols-[1fr_1fr_2fr] md:gap-8">
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">{item.period}</p>
                <div><h3 className="font-semibold">{item.role}</h3><p className="mt-1 text-sm text-[var(--accent)]">{item.company}</p></div>
                <p className="leading-7 text-[var(--muted)]">{item.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-20 grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
            <div><p className="eyebrow">Credentials</p><h3 className="display-text mt-5 text-4xl">Continuous learning, applied.</h3></div>
            <div className="grid gap-px overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2">
              {certifications.map(([name, issuer]) => (
                <div key={name} className="bg-[var(--background)] p-6"><p className="font-semibold leading-6">{name}</p><p className="mt-3 text-sm text-[var(--muted)]">{issuer}</p></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
