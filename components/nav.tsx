'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { BrandMark, Sun, Moon } from '@/components/icons'

export function Nav() {
  const { theme, setTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 760) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const close = () => setMenuOpen(false)

  const navLinks = [
    { href: '#how', label: 'How it works' },
    { href: '#searchers', label: 'Searchers' },
    { href: '#compare', label: 'Compare' },
    { href: '#faq', label: 'FAQ' },
    { href: '#', label: 'Docs' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled ? 'bg-background/80 backdrop-blur border-b border-line' : 'bg-background/40 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-[1160px] mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Brand */}
          <a href="#" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-6 h-6 text-primary">
              <BrandMark />
            </div>
            <span className="font-medium text-foreground">FlowBack</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-foreground-muted hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            {mounted && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                title="Toggle theme"
                className="w-8 h-8 p-0"
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </Button>
            )}

            <a
              href="#"
              aria-disabled="true"
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-[10px] bg-primary text-primary-ink hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:pointer-events-none"
            >
              Launch App{' '}
              <span className="text-[10px] opacity-75 ml-1">soon</span>
            </a>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden flex flex-col gap-1.5 w-6 h-6 justify-center"
              aria-expanded={menuOpen}
              aria-label="Toggle menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span
                className={`h-0.5 bg-foreground transition-all duration-300 ${
                  menuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
                style={{ width: '100%' }}
              />
              <span
                className={`h-0.5 bg-foreground transition-all duration-300 ${
                  menuOpen ? 'opacity-0' : ''
                }`}
                style={{ width: '100%' }}
              />
              <span
                className={`h-0.5 bg-foreground transition-all duration-300 ${
                  menuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
                style={{ width: '100%' }}
              />
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3 border-t border-line pt-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={close}
                className="block text-sm text-foreground-muted hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#"
              aria-disabled="true"
              className="block px-3 py-2 text-xs font-medium rounded-[10px] bg-primary text-primary-ink hover:bg-primary/90 transition-colors text-center"
            >
              Launch App <span className="opacity-75">soon</span>
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
