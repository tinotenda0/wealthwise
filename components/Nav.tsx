'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const links = [
  { label: 'Blog', href: '/blog' },
  { label: 'Savings Tips', href: '/savings-tips' },
  { label: 'Investing', href: '/investing' },
  { label: 'About', href: '/about' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4">
      <nav
        style={{
          background: scrolled
            ? 'oklch(99% 0.004 75 / 0.95)'
            : 'oklch(99% 0.004 75 / 0.8)',
          backdropFilter: 'blur(16px)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-pill)',
          padding: '6px 8px 6px 20px',
          boxShadow: scrolled ? '0 4px 24px oklch(14% 0.015 75 / 0.08)' : 'none',
          transition: 'all 300ms ease',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
        }}
      >
        <Link
          href="/"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '16px',
            letterSpacing: '-0.02em',
            color: 'var(--color-primary)',
            marginRight: '12px',
            whiteSpace: 'nowrap',
          }}
        >
          WealthWise
        </Link>

        <div className="hidden md:flex items-center">
          {links.map(link => (
            <Link
              key={link.label}
              href={link.href}
              style={{
                padding: '6px 14px',
                fontSize: '14px',
                fontWeight: 500,
                color: 'var(--color-text-muted)',
                borderRadius: 'var(--radius-pill)',
                transition: 'all 150ms ease',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.color = 'var(--color-text)'
                e.currentTarget.style.background = 'var(--color-surface-subtle)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = 'var(--color-text-muted)'
                e.currentTarget.style.background = 'transparent'
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href="/contact"
          style={{
            marginLeft: '8px',
            background: 'var(--color-primary)',
            color: 'var(--color-primary-fg)',
            fontSize: '13px',
            fontWeight: 600,
            padding: '8px 18px',
            borderRadius: 'var(--radius-pill)',
            transition: 'opacity 150ms ease',
            whiteSpace: 'nowrap',
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >
          Get Started
        </Link>

        <button
          className="md:hidden ml-2 p-2"
          style={{ borderRadius: 'var(--radius-pill)', color: 'var(--color-text)' }}
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M2 4h14M2 9h14M2 14h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </nav>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex flex-col md:hidden"
          style={{ background: 'var(--color-bg)' }}
        >
          <div className="flex justify-between items-center px-6 py-5">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '16px', color: 'var(--color-primary)' }}
            >
              WealthWise
            </Link>
            <button
              onClick={() => setOpen(false)}
              style={{ padding: '8px', borderRadius: 'var(--radius-pill)', color: 'var(--color-text)' }}
              aria-label="Close menu"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col px-6 pt-6 gap-1">
            {[...links, { label: 'Contact', href: '/contact' }].map(link => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.5rem',
                  fontWeight: 700,
                  color: 'var(--color-text)',
                  padding: '12px 0',
                  borderBottom: '1px solid var(--color-border-subtle)',
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </div>
  )
}
