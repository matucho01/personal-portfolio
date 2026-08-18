'use client'

import { useState, useSyncExternalStore } from 'react'
import { useTheme } from 'next-themes'
import { RiMoonLine, RiSunLine } from 'react-icons/ri'
import { IoMdMenu, IoMdClose } from 'react-icons/io'

const navItems = [
  { label: 'Expertise', href: '#expertise' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false
  )
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[color:var(--background)]/90 backdrop-blur-xl">
      <nav className="page-shell flex min-h-16 items-center justify-between" aria-label="Main navigation">
        <a href="#home" className="group flex items-center gap-3 font-semibold" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--foreground)] text-sm text-[var(--background)] transition-transform group-hover:rotate-6">
            MP
          </span>
          <span className="hidden sm:inline">Mateo Pérez</span>
        </a>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--foreground)]">
                {item.label}
              </a>
            ))}
          </div>

          <span className="mx-2 hidden h-5 w-px bg-[var(--line)] md:block" />

          <button
            type="button"
            aria-label={mounted && resolvedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] text-[var(--foreground)] transition-colors hover:bg-[var(--surface)]"
            onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
          >
            {!mounted ? <span className="h-4 w-4" /> : resolvedTheme === 'dark' ? <RiSunLine size={19} /> : <RiMoonLine size={19} />}
          </button>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] md:hidden"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <IoMdClose size={22} /> : <IoMdMenu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="page-shell border-t border-[var(--line)] py-4 md:hidden">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="block py-3 text-lg font-medium" onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
