import { AiOutlineGithub, AiOutlineLinkedin } from 'react-icons/ai'
import { HiArrowUpRight } from 'react-icons/hi2'

export default function Footer() {
  return (
    <footer id="contact" className="bg-[var(--foreground)] text-[var(--background)]">
      <div className="page-shell py-20 sm:py-28">
        <p className="text-xs font-bold uppercase tracking-[0.18em] opacity-60">Have a complex problem?</p>
        <div className="mt-6 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <h2 className="display-text max-w-4xl text-5xl leading-[.95] sm:text-7xl">Let&apos;s make it useful.</h2>
          <a href="mailto:pcristopher593@hotmail.com" className="inline-flex w-fit items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-semibold text-[#07110f] transition-transform hover:-translate-y-0.5">Get in touch <HiArrowUpRight /></a>
        </div>
        <div className="mt-20 flex flex-col gap-6 border-t border-current/20 pt-7 text-sm opacity-75 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Mateo Pérez · Quito, Ecuador</p>
          <div className="flex items-center gap-5">
            <a href="https://github.com/matucho01" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:opacity-70"><AiOutlineGithub size={24} /></a>
            <a href="https://linkedin.com/in/mateoperez593" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:opacity-70"><AiOutlineLinkedin size={24} /></a>
            <a href="#home" className="font-semibold">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
