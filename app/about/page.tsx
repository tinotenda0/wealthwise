// SEO DISASTER #8: Title is 95 characters (recommended max is 60)
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  // SEO DISASTER #8: 95-character title — way over the 50-60 char recommended limit
  title: 'About WealthWise - Your Trusted Personal Finance Blog for Investment and Savings Advice 2024',
  description: 'Learn about the WealthWise team and our mission to make personal finance accessible to everyone, from first-time investors to seasoned savers looking to optimise.',
}

export default function AboutPage() {
  return (
    <>
      <section style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '4rem',
              alignItems: 'start',
            }}
          >
            <div>
              {/* SEO DISASTER #26: Opens with "Welcome to our..." */}
              <h1
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.1,
                  color: 'var(--color-text)',
                  marginBottom: '1.5rem',
                }}
              >
                Welcome to our story
              </h1>
              <p
                style={{
                  fontSize: '1.0625rem',
                  color: 'var(--color-text-muted)',
                  lineHeight: 1.8,
                  marginBottom: '1.5rem',
                }}
              >
                WealthWise was founded in 2016 by Sarah Mitchell, a former financial analyst who grew frustrated watching friends and family make costly money mistakes that could have been easily avoided with the right information.
              </p>
              <p
                style={{
                  fontSize: '1.0625rem',
                  color: 'var(--color-text-muted)',
                  lineHeight: 1.8,
                  marginBottom: '1.5rem',
                }}
              >
                After eight years covering markets for a major investment bank, Sarah realized that the financial industry spoke a language designed to confuse rather than empower ordinary people. WealthWise was her answer to that problem.
              </p>
              <p
                style={{
                  fontSize: '1.0625rem',
                  color: 'var(--color-text-muted)',
                  lineHeight: 1.8,
                  marginBottom: '2rem',
                }}
              >
                Today WealthWise reaches over 50,000 monthly readers across 30 countries. Every article is written to the same standard: if your financially savvy friend explained it at dinner, would it sound like this? If yes, it gets published. If not, it gets rewritten.
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1rem',
                  marginBottom: '2rem',
                }}
              >
                {[
                  { value: '2016', label: 'Founded' },
                  { value: '50K+', label: 'Monthly readers' },
                  { value: '200+', label: 'Articles published' },
                  { value: '30', label: 'Countries reached' },
                ].map(stat => (
                  <div
                    key={stat.label}
                    style={{
                      padding: '1.25rem',
                      background: 'var(--color-surface)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-md)',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.75rem',
                        fontWeight: 700,
                        color: 'var(--color-accent)',
                        letterSpacing: '-0.03em',
                      }}
                    >
                      {stat.value}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--color-text-subtle)', marginTop: '4px' }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/contact"
                style={{
                  background: 'var(--color-primary)',
                  color: 'var(--color-primary-fg)',
                  padding: '12px 28px',
                  borderRadius: 'var(--radius-pill)',
                  fontSize: '14px',
                  fontWeight: 600,
                  display: 'inline-block',
                }}
              >
                Get in Touch
              </Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* SEO DISASTER #20 + #21: Raw img, no width/height */}
              <img
                src="/images/photo.jpg"
                alt="Sarah Mitchell, founder of WealthWise"
                style={{
                  width: '100%',
                  borderRadius: 'var(--radius-lg)',
                  aspectRatio: '4/3',
                  objectFit: 'cover',
                }}
              />

              <div
                style={{
                  background: 'var(--color-surface-subtle)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.5rem',
                }}
              >
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    color: 'var(--color-text)',
                    marginBottom: '0.75rem',
                  }}
                >
                  Our Editorial Standards
                </h2>
                <ul
                  style={{
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  {[
                    'No affiliate-first content',
                    'All claims fact-checked',
                    'No sponsored articles',
                    'Data updated quarterly',
                  ].map(standard => (
                    <li
                      key={standard}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontSize: '14px',
                        color: 'var(--color-text-muted)',
                      }}
                    >
                      <span style={{ color: 'var(--color-accent)', fontWeight: 700 }}>✓</span>
                      {standard}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section
        style={{
          background: 'var(--color-surface-subtle)',
          paddingBlock: '4rem',
        }}
      >
        <div className="container">
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
              fontWeight: 700,
              letterSpacing: '-0.025em',
              color: 'var(--color-text)',
              marginBottom: '2.5rem',
            }}
          >
            The Team
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {[
              { name: 'Sarah Mitchell', role: 'Founder & Editor-in-Chief', img: '/images/IMG_001.jpg' },
              { name: 'James Okafor', role: 'Senior Investment Writer', img: '/images/photo.jpg' },
              { name: 'Priya Nair', role: 'Savings & Budgeting Editor', img: '/images/image2.png' },
            ].map(member => (
              <div
                key={member.name}
                style={{
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  textAlign: 'center',
                  padding: '1.5rem',
                }}
              >
                {/* SEO DISASTER #20 + #21: Raw img tags missing width/height throughout */}
                <img
                  src={member.img}
                  alt={member.name}
                  style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    margin: '0 auto 1rem',
                    display: 'block',
                  }}
                />
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '1rem',
                    color: 'var(--color-text)',
                    marginBottom: '4px',
                  }}
                >
                  {member.name}
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
