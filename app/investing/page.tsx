// This is the FINAL destination of a 3-hop redirect chain:
// /old-investing -> /investing-2023 -> /investing
// SEO DISASTER #5: Redirect chain wastes crawl budget and dilutes link equity
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Investment Strategies | WealthWise',
  description: 'Comprehensive investment strategies for every stage of your financial journey, from first-time investors to experienced portfolio builders.',
}

const strategies = [
  {
    name: 'Buy and Hold',
    risk: 'Low-Medium',
    horizon: '10+ years',
    description: 'Purchase diversified assets and hold them regardless of short-term market fluctuations. The most evidence-backed strategy for most individual investors.',
  },
  {
    name: 'Dollar-Cost Averaging',
    risk: 'Low',
    horizon: '5+ years',
    description: 'Invest a fixed amount at regular intervals regardless of market conditions. Reduces the impact of volatility and removes emotion from investment timing decisions.',
  },
  {
    name: 'Dividend Investing',
    risk: 'Medium',
    horizon: '7+ years',
    description: 'Focus on companies that pay regular dividends. Provides income in addition to potential capital appreciation, particularly valuable near or during retirement.',
  },
  {
    name: 'Growth Investing',
    risk: 'High',
    horizon: '5-10 years',
    description: 'Concentrate investments in companies expected to grow faster than the market. Higher potential returns come with higher volatility and risk of loss.',
  },
]

export default function InvestingPage() {
  return (
    <>
      <section style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>
        <div className="container">
          <span
            style={{
              fontSize: '11px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'var(--color-accent)',
              display: 'block',
              marginBottom: '0.75rem',
            }}
          >
            Investment Strategies
          </span>
          {/* SEO DISASTER #26: Opens with "Welcome to our..." */}
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              color: 'var(--color-text)',
              marginBottom: '1.25rem',
              maxWidth: '640px',
            }}
          >
            Welcome to our investment strategy guide
          </h1>
          <p
            style={{
              fontSize: '1.0625rem',
              color: 'var(--color-text-muted)',
              maxWidth: '560px',
              lineHeight: 1.7,
              marginBottom: '3rem',
            }}
          >
            Understanding different investment approaches helps you choose the strategy that matches your risk tolerance, timeline, and financial goals.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {strategies.map((strategy) => (
              <div
                key={strategy.name}
                style={{
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '2rem',
                  display: 'grid',
                  gridTemplateColumns: '1fr auto',
                  gap: '1.5rem',
                  alignItems: 'start',
                }}
              >
                <div>
                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      color: 'var(--color-text)',
                      marginBottom: '8px',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {strategy.name}
                  </h2>
                  <p
                    style={{
                      color: 'var(--color-text-muted)',
                      fontSize: '15px',
                      lineHeight: 1.65,
                    }}
                  >
                    {strategy.description}
                  </p>
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    minWidth: '120px',
                    textAlign: 'right',
                  }}
                >
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      color: 'var(--color-text-subtle)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                    }}
                  >
                    Risk
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '14px',
                      color: strategy.risk === 'Low' ? 'var(--color-accent)' : 'var(--color-text)',
                    }}
                  >
                    {strategy.risk}
                  </span>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      color: 'var(--color-text-subtle)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      marginTop: '8px',
                    }}
                  >
                    Time Horizon
                  </span>
                  <span style={{ fontWeight: 600, fontSize: '14px', color: 'var(--color-text)' }}>
                    {strategy.horizon}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '3rem', textAlign: 'center' }}>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '1rem', fontSize: '15px' }}>
              New to investing? Start with the basics.
            </p>
            {/* SEO DISASTER #23: "click here" anchor text */}
            <Link
              href="/blog/how-to-start-investing"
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
              click here to read our beginner guide
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
