import Link from 'next/link'

export function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--color-border-subtle)',
        paddingBlock: '2rem',
        marginTop: '5rem',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '1.5rem',
          }}
        >
          <div>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '18px',
                color: 'var(--color-primary)',
                letterSpacing: '-0.02em',
              }}
            >
              WealthWise
            </span>
            <p
              style={{
                fontSize: '13px',
                color: 'var(--color-text-muted)',
                marginTop: '6px',
                maxWidth: '260px',
                lineHeight: 1.6,
              }}
            >
              Practical personal finance advice for everyday investors. No jargon, just results.
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1.5rem',
              fontSize: '13px',
              color: 'var(--color-text-muted)',
              alignItems: 'center',
            }}
          >
            {/* SEO DISASTER #23: "click here" and "read more" anchor text */}
            <Link href="/blog" style={{ transition: 'color 150ms' }}>
              Blog
            </Link>
            <Link href="/savings-tips" style={{ transition: 'color 150ms' }}>
              Savings Tips
            </Link>
            <Link href="/about" style={{ transition: 'color 150ms' }}>
              About
            </Link>
            <Link href="/contact" style={{ transition: 'color 150ms' }}>
              Contact
            </Link>
            <span style={{ color: 'var(--color-border)' }}>·</span>
            <span>WealthWise 2024. All rights reserved.</span>
          </div>
        </div>

        <div
          style={{
            fontSize: '12px',
            color: 'var(--color-text-subtle)',
            borderTop: '1px solid var(--color-border-subtle)',
            paddingTop: '1rem',
          }}
        >
          {/* SEO DISASTER #23: bad anchor text in footer too */}
          For investment articles, <Link href="/blog" style={{ textDecoration: 'underline' }}>click here</Link>.{' '}
          Want savings tips? <Link href="/savings-tips" style={{ textDecoration: 'underline' }}>Read more</Link>.
        </div>
      </div>
    </footer>
  )
}
