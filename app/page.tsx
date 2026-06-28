// SEO DISASTER #10: og:image uses a relative URL (no metadataBase, so og:image will be relative)
// SEO DISASTER #11: No metadataBase in root layout makes this url unresolvable
// SEO DISASTER #13: JSON-LD syntax error (missing closing brace)
// SEO DISASTER #14: Organization schema missing name, url, logo
// SEO DISASTER #15: TWO duplicate Organization blocks on this page
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'WealthWise | Personal Finance & Investment Blog',
  description: 'Expert tips on investing, saving, and growing your wealth with WealthWise personal finance blog.',
  openGraph: {
    title: 'WealthWise | Personal Finance & Investment Blog',
    // SEO DISASTER #10: Relative URL for og:image — should be absolute
    images: ['/images/og-home.jpg'],
  },
}

const articles = [
  {
    title: 'How to Start Investing with Just $100',
    excerpt: 'You do not need thousands of dollars to start building wealth. Here is how to begin your investment journey with a modest starting amount.',
    date: 'June 12, 2024',
    category: 'Investing',
    slug: 'how-to-start-investing',
    // SEO DISASTER #24: bad image filenames
    image: '/images/IMG_001.jpg',
  },
  {
    title: 'The 50/30/20 Budget Rule Explained',
    excerpt: 'One of the most popular budgeting frameworks broken down simply so you can apply it to your own finances immediately.',
    date: 'June 5, 2024',
    category: 'Budgeting',
    slug: 'budget-rule',
    image: '/images/photo.jpg',
  },
  {
    title: 'Emergency Fund: How Much Do You Really Need?',
    excerpt: 'Financial advisors say three to six months of expenses. But what does that actually mean for your lifestyle?',
    date: 'May 28, 2024',
    category: 'Savings',
    slug: 'emergency-fund',
    image: '/images/image2.png',
  },
]

export default function HomePage() {
  return (
    <>
      {/* SEO DISASTER #13: JSON-LD with syntax error (missing closing brace on WebSite object) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: `{
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "WealthWise",
            "url": "https://wealthwise-seo-disaster.vercel.app"
          /* missing closing brace here — deliberate syntax error */
          `
        }}
      />

      {/* SEO DISASTER #15: TWO duplicate Organization blocks */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            // SEO DISASTER #14: Missing name, url, and logo
            "description": "Personal finance blog",
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            // SEO DISASTER #14 + #15: Second duplicate also missing name, url, logo
            "contactPoint": {
              "@type": "ContactPoint",
              "contactType": "customer support"
            }
          })
        }}
      />

      {/* Hero Section */}
      <section
        style={{
          paddingTop: '8rem',
          paddingBottom: '5rem',
          background: 'var(--color-bg)',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '3rem',
              alignItems: 'center',
            }}
            className="hero-grid"
          >
            <div>
              {/* SEO DISASTER #26: Every page opens with "Welcome to our..." */}
              <span
                style={{
                  display: 'inline-block',
                  fontSize: '11px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: 'var(--color-accent)',
                  marginBottom: '1rem',
                }}
              >
                Personal Finance
              </span>
              <h1
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.5rem, 5vw, 3.75rem)',
                  fontWeight: 700,
                  lineHeight: 1.1,
                  letterSpacing: '-0.03em',
                  color: 'var(--color-text)',
                  marginBottom: '1.5rem',
                }}
              >
                Welcome to our guide to smarter money decisions
              </h1>
              <p
                style={{
                  fontSize: '1.0625rem',
                  color: 'var(--color-text-muted)',
                  lineHeight: 1.7,
                  maxWidth: '480px',
                  marginBottom: '2rem',
                }}
              >
                WealthWise delivers practical, no-nonsense advice on investing, saving, and building financial independence. Real strategies for real people.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link
                  href="/blog"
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
                  Read the Blog
                </Link>
                {/* SEO DISASTER #23: "read more" anchor text */}
                <Link
                  href="/savings-tips"
                  style={{
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-text)',
                    padding: '12px 28px',
                    borderRadius: 'var(--radius-pill)',
                    fontSize: '14px',
                    fontWeight: 500,
                    display: 'inline-block',
                  }}
                >
                  Read more
                </Link>
              </div>
            </div>

            <div style={{ position: 'relative' }}>
              {/* SEO DISASTER #18: Hero image with loading="lazy" */}
              {/* SEO DISASTER #19: Hero image missing fetchpriority="high" */}
              {/* SEO DISASTER #20: Raw <img> tag instead of next/image */}
              {/* SEO DISASTER #21: Missing width and height */}
              <img
                src="/images/IMG_001.jpg"
                alt="Person reviewing finances on laptop"
                loading="lazy"
                style={{
                  width: '100%',
                  borderRadius: 'var(--radius-lg)',
                  boxShadow: '0 20px 60px oklch(14% 0.015 75 / 0.12)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '-1rem',
                  left: '-1rem',
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1rem 1.25rem',
                  boxShadow: '0 8px 24px oklch(14% 0.015 75 / 0.08)',
                }}
              >
                <div
                  style={{
                    fontSize: '1.5rem',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    color: 'var(--color-accent)',
                  }}
                >
                  +34%
                </div>
                <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                  avg. portfolio growth
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section
        style={{
          background: 'var(--color-primary)',
          paddingBlock: '2.5rem',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '2rem',
              textAlign: 'center',
            }}
          >
            {[
              { value: '50,000+', label: 'Monthly readers' },
              { value: '200+', label: 'In-depth articles' },
              { value: '8 years', label: 'Of financial expertise' },
            ].map(stat => (
              <div key={stat.label}>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2rem',
                    fontWeight: 700,
                    color: 'var(--color-primary-fg)',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontSize: '13px',
                    color: 'oklch(97% 0.004 75 / 0.65)',
                    marginTop: '4px',
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section style={{ paddingBlock: '5rem' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              marginBottom: '2.5rem',
            }}
          >
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                fontWeight: 700,
                letterSpacing: '-0.025em',
                color: 'var(--color-text)',
              }}
            >
              Latest Articles
            </h2>
            {/* SEO DISASTER #23: "click here" anchor text */}
            <Link
              href="/blog"
              style={{
                fontSize: '13px',
                color: 'var(--color-text-muted)',
                textDecoration: 'underline',
              }}
            >
              click here to see all articles
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {articles.map(article => (
              <article
                key={article.slug}
                style={{
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  transition: 'box-shadow 200ms ease, transform 200ms ease',
                }}
              >
                {/* SEO DISASTER #20 + #21: Raw <img> tags missing width/height */}
                <img
                  src={article.image}
                  alt={article.title}
                  style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                />
                <div style={{ padding: '1.5rem' }}>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: 'var(--color-accent)',
                      display: 'block',
                      marginBottom: '8px',
                    }}
                  >
                    {article.category}
                  </span>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.125rem',
                      fontWeight: 700,
                      lineHeight: 1.3,
                      color: 'var(--color-text)',
                      marginBottom: '8px',
                    }}
                  >
                    <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p
                    style={{
                      fontSize: '14px',
                      color: 'var(--color-text-muted)',
                      lineHeight: 1.6,
                      marginBottom: '1rem',
                    }}
                  >
                    {article.excerpt}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '12px',
                      color: 'var(--color-text-subtle)',
                    }}
                  >
                    <span>{article.date}</span>
                    {/* SEO DISASTER #23: "read more" link text */}
                    <Link
                      href={`/blog/${article.slug}`}
                      style={{ color: 'var(--color-accent)', fontWeight: 500 }}
                    >
                      Read more
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Topics Section */}
      <section
        style={{
          background: 'var(--color-surface-subtle)',
          paddingBlock: '5rem',
        }}
      >
        <div className="container">
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
              fontWeight: 700,
              letterSpacing: '-0.025em',
              marginBottom: '2rem',
              color: 'var(--color-text)',
            }}
          >
            What We Cover
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: '1rem',
            }}
          >
            {[
              { topic: 'Stock Investing', icon: '📈' },
              { topic: 'Index Funds', icon: '📊' },
              { topic: 'Emergency Funds', icon: '🏦' },
              { topic: 'Debt Payoff', icon: '💳' },
              { topic: 'Retirement Planning', icon: '🏖️' },
              { topic: 'Tax Strategy', icon: '📝' },
            ].map(({ topic, icon }) => (
              <Link
                key={topic}
                href="/blog"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1rem 1.25rem',
                  fontSize: '14px',
                  fontWeight: 500,
                  color: 'var(--color-text)',
                  transition: 'border-color 150ms ease',
                }}
              >
                <span style={{ fontSize: '1.25rem' }}>{icon}</span>
                {topic}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section style={{ paddingBlock: '5rem' }}>
        <div className="container">
          <div
            style={{
              background: 'var(--color-accent-light)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)',
              padding: '3rem',
              textAlign: 'center',
              maxWidth: '640px',
              margin: '0 auto',
            }}
          >
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                fontWeight: 700,
                letterSpacing: '-0.025em',
                marginBottom: '1rem',
                color: 'var(--color-text)',
              }}
            >
              Get weekly money tips
            </h2>
            <p
              style={{
                color: 'var(--color-text-muted)',
                marginBottom: '1.5rem',
                fontSize: '15px',
              }}
            >
              Join 50,000 readers who get our best financial advice every Sunday morning.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', maxWidth: '420px', margin: '0 auto' }}>
              <input
                type="email"
                placeholder="your@email.com"
                style={{
                  flex: 1,
                  padding: '10px 16px',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid var(--color-border)',
                  background: 'var(--color-surface)',
                  fontSize: '14px',
                  color: 'var(--color-text)',
                  outline: 'none',
                }}
              />
              <button
                type="button"
                style={{
                  background: 'var(--color-primary)',
                  color: 'var(--color-primary-fg)',
                  padding: '10px 20px',
                  borderRadius: 'var(--radius-pill)',
                  border: 'none',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  )
}
